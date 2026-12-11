
using FluentValidation;
using JobTrack.Application.Models;
using JobTrack.Domain.Entities;
using JobTrack.Infrastructure.Persistence;
using JobTrack.TestUtilities;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.SqlServer.Server;
using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace JobTrack.Api.IntegrationTests
{
    public class ApplicationsApiTests : IClassFixture<TestingWebApplicationFactory>, IAsyncLifetime
    {
        private readonly TestingWebApplicationFactory _testingWebApplicationFactory;
        private readonly HttpClient _httpClient;
        private readonly CancellationToken _cancellationToken;
        private readonly JsonSerializerOptions _jsonOptions = new JsonSerializerOptions(JsonSerializerDefaults.Web)
        {
            Converters = { new JsonStringEnumConverter() }
        };

        public ApplicationsApiTests(TestingWebApplicationFactory testingWebApplicationFactory)
        {
            _testingWebApplicationFactory = testingWebApplicationFactory;
            _httpClient = _testingWebApplicationFactory.CreateClient();
            _cancellationToken = TestContext.Current.CancellationToken;
        }

        public ValueTask DisposeAsync()
        {
            return ValueTask.CompletedTask;
        }

        public async ValueTask InitializeAsync()
        {
            await using var scope = _testingWebApplicationFactory.Services.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<JobTrackDbContext>();
            await context.Database.MigrateAsync();
            await context.JobApplications.ExecuteDeleteAsync();
        }


        [Fact]
        public async Task Create_ShouldReturnCreatedApplication()
        {
            var createApplicationRequest = new CreateJobApplicationRequest
            {
                Company = "Microsoft",
                Position = "Software Developer",
                Salary = 120000,
                Status = Domain.Enums.ApplicationStatus.Applied,
                Notes = "Some Notes"
            };
 
            var response = await _httpClient.PostAsJsonAsync("/api/applications", createApplicationRequest, _cancellationToken);
            Assert.Equal(HttpStatusCode.Created, response.StatusCode);

            var actualDto = await response.Content.ReadFromJsonAsync<JobApplicationDto>(_jsonOptions, _cancellationToken);
            Assert.NotNull(actualDto);
            Assert.True(actualDto.Id > 0);
            JobApplicationAssertions.AssertEqual(createApplicationRequest, actualDto);

            var getResponse = await _httpClient.GetAsync($"/api/applications/{actualDto.Id}", _cancellationToken);
            Assert.Equal(HttpStatusCode.OK, getResponse.StatusCode);

            var savedApplication = await getResponse.Content.ReadFromJsonAsync<JobApplicationDto>(_jsonOptions, _cancellationToken);
            Assert.NotNull(savedApplication);

            JobApplicationAssertions.AssertEqual(actualDto, savedApplication);           
        }

        [Fact]
        public async Task GetById_ShouldReturnNotFoundWhenApplicationDoesNotExist()
        {
            var nonExistentId = 999999999;
            var getResponse = await _httpClient.GetAsync($"/api/applications/{nonExistentId}", _cancellationToken);
            Assert.Equal(HttpStatusCode.NotFound, getResponse.StatusCode);

        }

        [Fact]
        public async Task GetAll_ShouldReturnAllApplications()
        {
            await using var scope = _testingWebApplicationFactory.Services.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<JobTrackDbContext>();
            var applications = new List<JobApplication>
            {
                new JobApplication
                {
                    Company = "John Deer",
                    Position = "Software Engnineer",
                    Salary = 115000,
                    Status = Domain.Enums.ApplicationStatus.Applied,
                    DateApplied = new DateOnly(2026, 11, 12)
                },
                 new JobApplication
                {
                    Company = "Six Flags",
                    Position = "Ride Operator",
                    Salary = 29000,
                    Status = Domain.Enums.ApplicationStatus.Applied,
                    DateApplied = new DateOnly(2026, 03, 28)
                }
            };

            await context.JobApplications.AddRangeAsync(applications, _cancellationToken);
            await context.SaveChangesAsync(_cancellationToken);

            var response = await _httpClient.GetAsync("/api/applications", _cancellationToken);
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            var actualDtos = await response.Content.ReadFromJsonAsync<IReadOnlyList<JobApplicationDto>>(_jsonOptions, _cancellationToken);
            Assert.NotNull(actualDtos);

            var expectedCount = 2;
            Assert.Equal(expectedCount, actualDtos.Count);

            var johnDeerDto = actualDtos.Single(x => x.Id == applications[0].Id);
            var sixFlagsDto = actualDtos.Single(x => x.Id == applications[1].Id);

            JobApplicationAssertions.AssertEqual(applications[0], johnDeerDto);
            JobApplicationAssertions.AssertEqual(applications[1], sixFlagsDto);
        }

        [Fact]
        public async Task GetAll_ShouldReturnEmptyListWhenNoApplicationsExist()
        {
            var response = await _httpClient.GetAsync("/api/applications", _cancellationToken);
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            var actualDtos = await response.Content.ReadFromJsonAsync<IReadOnlyList<JobApplicationDto>>(_jsonOptions, _cancellationToken);

            Assert.NotNull(actualDtos);
            Assert.Empty(actualDtos);
        }

        [Fact]
        public async Task Update_ShouldReturnOkWithUpdatedApplicationWhenApplicationExists()
        {
            await using var scope = _testingWebApplicationFactory.Services.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<JobTrackDbContext>();
            var application = new JobApplication
            {
                Company = "John Deer",
                Position = "Software Engnineer",
                Salary = 115000,
                Status = Domain.Enums.ApplicationStatus.Applied,
                DateApplied = new DateOnly(2026, 11, 12)
            };

            var entry = await context.JobApplications.AddAsync(application, _cancellationToken);
            await context.SaveChangesAsync(_cancellationToken);

            var originalApplication = entry.Entity;

            var updateApplicationRequest = new UpdateJobApplicationRequest
            {
                Company = "John Deer II",
                Position = "Software Engnineer",
                Salary = 115000,
                Status = Domain.Enums.ApplicationStatus.Applied,
                DateApplied = new DateOnly(2026, 11, 12)
            };

            var response = await _httpClient.PutAsJsonAsync($"/api/applications/{originalApplication.Id}", updateApplicationRequest, _cancellationToken);

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            var actualDto = await response.Content.ReadFromJsonAsync<JobApplicationDto>(_jsonOptions, _cancellationToken);

            Assert.NotNull(actualDto);
            JobApplicationAssertions.AssertEqual(updateApplicationRequest, actualDto);

            await using var verifyScope = _testingWebApplicationFactory.Services.CreateAsyncScope();

            var verifyContext = verifyScope.ServiceProvider
                .GetRequiredService<JobTrackDbContext>();

            var savedApplication = await verifyContext.JobApplications
                .AsNoTracking()
                .SingleAsync(x => x.Id == originalApplication.Id, _cancellationToken);

            JobApplicationAssertions.AssertEqual(updateApplicationRequest, savedApplication);
        }

        [Fact]
        public async Task Update_ShouldReturnNotFoundWhenApplicationDoesNotExists()
        {

            var updateApplicationRequest = new UpdateJobApplicationRequest
            {
                Company = "John Deer II",
                Position = "Software Engnineer",
                Salary = 115000,
                Status = Domain.Enums.ApplicationStatus.Applied,
                DateApplied = new DateOnly(2026, 11, 12)
            };

            var response = await _httpClient.PutAsJsonAsync($"/api/applications/{9999}", updateApplicationRequest, _cancellationToken);

            Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        }

        [Fact]
        public async Task Delete_ShouldReturnNoContentWhenApplicationExists()
        {
            int applicationId;

            await using (var scope = _testingWebApplicationFactory.Services.CreateAsyncScope())
            {
                var context = scope.ServiceProvider.GetRequiredService<JobTrackDbContext>();
                var application = new JobApplication
                {
                    Company = "John Deer",
                    Position = "Software Engnineer",
                    Salary = 115000,
                    Status = Domain.Enums.ApplicationStatus.Applied,
                    DateApplied = new DateOnly(2026, 11, 12)
                };

                await context.JobApplications.AddAsync(application, _cancellationToken);
                await context.SaveChangesAsync(_cancellationToken);

                applicationId = application.Id;
            }
            

            var response = await _httpClient.DeleteAsync($"/api/applications/{applicationId}", _cancellationToken);

            Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);

            await using var verifyScope = _testingWebApplicationFactory.Services.CreateAsyncScope();
            var verifyContext = verifyScope.ServiceProvider.GetRequiredService<JobTrackDbContext>();

            var deletedApplication = await verifyContext.JobApplications.SingleOrDefaultAsync(x => x.Id == applicationId, _cancellationToken);
            Assert.Null(deletedApplication);
        }

        [Fact]
        public async Task Delete_ShouldReturnNotFoundWhenApplicationDoesNotExist()
        {
            var response = await _httpClient.DeleteAsync($"/api/applications/{9999}", _cancellationToken);

            Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);

        }

        [Fact]
        public async Task Create_ShouldReturnBadRequestWhenRequestIsInvalid()
        {
            var application = new CreateJobApplicationRequest
            {
                Company = "",
                Salary = 20000
            };

            var response = await _httpClient.PostAsJsonAsync("/api/applications", application, _cancellationToken);

            var problemDetail = await response.Content.ReadFromJsonAsync<HttpValidationProblemDetails>(_cancellationToken);

            Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
            Assert.NotNull(problemDetail);
            Assert.True(problemDetail.Errors.ContainsKey("Company"));
            Assert.True(problemDetail.Errors.ContainsKey("Position"));

            await using var scope = _testingWebApplicationFactory.Services.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<JobTrackDbContext>();
            Assert.False(await context.JobApplications.AnyAsync(_cancellationToken));
        }

        [Fact]
        public async Task Update_ShouldReturnBadRequestWhenRequestIsInvalid()
        {
            int applicationId;
            JobApplication application;

            await using (var scope = _testingWebApplicationFactory.Services.CreateAsyncScope())
            {
                var context = scope.ServiceProvider.GetRequiredService<JobTrackDbContext>();

                application = new JobApplication
                {
                    Company = "Micosoft",
                    Position = "Software Engineer",
                    Salary = 145000,
                    Status = Domain.Enums.ApplicationStatus.Applied,
                    DateApplied = null
                };

                await context.AddAsync(application, CancellationToken.None);
                await context.SaveChangesAsync(CancellationToken.None);

                applicationId = application.Id;
            }
            

            var updateJobApplicationRequest = new UpdateJobApplicationRequest
            {
                Company = "",
                Salary = 20000
            };

            var response = await _httpClient.PutAsJsonAsync($"/api/applications/{applicationId}", updateJobApplicationRequest, _cancellationToken);

            var problemDetail = await response.Content.ReadFromJsonAsync<HttpValidationProblemDetails>(_cancellationToken);

            Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
            Assert.NotNull(problemDetail);
            Assert.Contains("Company", problemDetail.Errors.Keys);
            Assert.Contains("Position", problemDetail.Errors.Keys);

            await using var verifyScope = _testingWebApplicationFactory.Services.CreateAsyncScope();
            var verifyContext = verifyScope.ServiceProvider.GetRequiredService<JobTrackDbContext>();

            var actualApplication = await verifyContext.JobApplications.SingleOrDefaultAsync(app => app.Id == applicationId, _cancellationToken);
            Assert.NotNull(actualApplication);
            JobApplicationAssertions.AssertEqual(application, actualApplication);
        }
    }
}

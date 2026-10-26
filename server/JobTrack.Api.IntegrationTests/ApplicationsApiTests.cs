
using JobTrack.Application.Models;
using JobTrack.Infrastructure.Persistence;
using JobTrack.TestUtilities;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using System.Net;
using System.Net.Http.Json;

namespace JobTrack.Api.IntegrationTests
{
    public class ApplicationsApiTests : IClassFixture<TestingWebApplicationFactory>, IAsyncLifetime
    {
        private readonly TestingWebApplicationFactory _testingWebApplicationFactory;
        private readonly HttpClient _httpClient;

        public ApplicationsApiTests(TestingWebApplicationFactory testingWebApplicationFactory)
        {
            _testingWebApplicationFactory = testingWebApplicationFactory;
            _httpClient = _testingWebApplicationFactory.CreateClient();
        }

        public Task DisposeAsync()
        {
            return Task.CompletedTask;
        }

        public async Task InitializeAsync()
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
 
            var response = await _httpClient.PostAsJsonAsync("/api/applications", createApplicationRequest);
            Assert.Equal(HttpStatusCode.Created, response.StatusCode);

            var actualDto = await response.Content.ReadFromJsonAsync<JobApplicationDto>();
            Assert.NotNull(actualDto);
            Assert.True(actualDto.Id > 0);
            JobApplicationAssertions.AssertEqual(createApplicationRequest, actualDto);

            var getResponse = await _httpClient.GetAsync($"/api/applications/{actualDto.Id}");
            Assert.Equal(HttpStatusCode.OK, getResponse.StatusCode);

            var savedApplication = await getResponse.Content.ReadFromJsonAsync<JobApplicationDto>();
            Assert.NotNull(savedApplication);

            JobApplicationAssertions.AssertEqual(actualDto, savedApplication);           
        }

        [Fact]
        public async Task GetById_ShouldReturnNotFoundForNonExistentApplication()
        {
            var nonExistentId = 999999999;
            var getResponse = await _httpClient.GetAsync($"/api/applications/{nonExistentId}");
            Assert.Equal(HttpStatusCode.NotFound, getResponse.StatusCode);

        }
    }
}

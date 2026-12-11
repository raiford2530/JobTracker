using FluentValidation;
using FluentValidation.Results;
using JobTrack.Application.Interfaces;
using JobTrack.Application.Models;
using JobTrack.Application.Services;
using JobTrack.Domain.Entities;
using JobTrack.Domain.Enums;
using JobTrack.TestUtilities;
using Moq;

namespace JobTrack.Application.Tests
{
    public class JobApplicationServiceTests
    {
        private readonly Mock<IJobApplicationRepository> _repositoryMock;
        private readonly Mock<IValidator<CreateJobApplicationRequest>> _createJobApplicationValidatorMock;
        private readonly Mock<IValidator<UpdateJobApplicationRequest>> _updateJobApplicationValidatorMock;
        private readonly JobApplicationService _service;
        private readonly CancellationToken _cancellationToken;

        public JobApplicationServiceTests()
        {
            _repositoryMock = new Mock<IJobApplicationRepository>();
            _createJobApplicationValidatorMock = new Mock<IValidator<CreateJobApplicationRequest>>();
            _updateJobApplicationValidatorMock = new Mock<IValidator<UpdateJobApplicationRequest>>();
            _service = new JobApplicationService(_repositoryMock.Object, 
                _createJobApplicationValidatorMock.Object, _updateJobApplicationValidatorMock.Object);
            _cancellationToken = TestContext.Current.CancellationToken;
   
            _createJobApplicationValidatorMock.Setup(x => x.ValidateAsync(It.IsAny<CreateJobApplicationRequest>(), It.IsAny<CancellationToken>())).ReturnsAsync(new ValidationResult());
            _updateJobApplicationValidatorMock.Setup(x => x.ValidateAsync(It.IsAny<UpdateJobApplicationRequest>(), It.IsAny<CancellationToken>())).ReturnsAsync(new ValidationResult());
        }

        [Fact]
        public async Task CreateAsync_ShouldReturnCreatedApplication()
        {
            var request = new CreateJobApplicationRequest
            {
                Company = "Microsoft",
                Position = "Software Engineer",
                Salary = 120000,
                Status = ApplicationStatus.Applied
            };

            _repositoryMock
                .Setup(repo => repo.AddAsync(
                    It.IsAny<JobApplication>(),
                    It.IsAny<CancellationToken>()))
                .ReturnsAsync((JobApplication application, CancellationToken _) =>
                {
                    application.Id = 10;
                    return application;
                });

            var result = await _service.CreateAsync(request, _cancellationToken);

            Assert.Equal(10, result.Id);
            Assert.Equal("Microsoft", result.Company);
            Assert.Equal("Software Engineer", result.Position);
            Assert.Equal(120000, result.Salary);
            Assert.Equal(ApplicationStatus.Applied, result.Status);
        }

        [Fact]
        public async Task CreateAsync_ShouldCallRepositoryWithCorrectApplication()
        {
            var request = new CreateJobApplicationRequest
            {
                Company = "Microsoft",
                Position = "Software Engineer",
                Salary = 120000,
                Status = ApplicationStatus.Applied
            };

            _repositoryMock
                .Setup(repo => repo.AddAsync(
                    It.IsAny<JobApplication>(),
                    It.IsAny<CancellationToken>()))
                .ReturnsAsync((JobApplication application, CancellationToken _) =>
                {
                    application.Id = 10;
                    return application;
                });

            await _service.CreateAsync(request, _cancellationToken);

            _repositoryMock.Verify(x => x.AddAsync(
                It.Is<JobApplication>(app =>
                    app.Company == "Microsoft" &&
                    app.Position == "Software Engineer" &&
                    app.Salary == 120000 &&
                    app.Status == ApplicationStatus.Applied),
                It.IsAny<CancellationToken>()),
                Times.Once);


        }

        [Fact]
        public async Task CreateAsync_ShouldSetCreatedAndUpdatedTimeStamps()
        {
            var request = new CreateJobApplicationRequest
            {
                Company = "Microsoft",
                Position = "Software Engineer",
                Salary = 120000,
                Status = ApplicationStatus.Applied
            };

            _repositoryMock
                .Setup(repo => repo.AddAsync(
                    It.IsAny<JobApplication>(),
                    It.IsAny<CancellationToken>()))
                .ReturnsAsync((JobApplication application, CancellationToken _) =>
                {
                    application.Id = 10;
                    return application;
                });

            var startDateTime = DateTimeOffset.UtcNow;

            var result = await _service.CreateAsync(request, _cancellationToken);

            var endDateTime = DateTimeOffset.UtcNow;

            Assert.InRange(result.CreatedAt, startDateTime, endDateTime);
            Assert.InRange(result.UpdatedAt, startDateTime, endDateTime);
            Assert.Equal(result.CreatedAt, result.UpdatedAt);

        }

        [Fact]
        public async Task GetByIdAsync_ShouldReturnApplicationWhenApplicationExists()
        {

            var id = 5;
            var now = DateTimeOffset.UtcNow;

            var jobApplication = new JobApplication
            {
                Id = id,
                Company = "Amazon",
                Position = "Software Engineer III",
                Salary = 180000,
                Status = ApplicationStatus.Saved,
                DateApplied = null,
                Notes = string.Empty,
                JobUrl = string.Empty,
                CreatedAt = now,
                UpdatedAt = now

            };

            _repositoryMock.Setup(repo => repo.GetByIdAsync(
            id, It.IsAny<CancellationToken>())).ReturnsAsync(jobApplication);

            var result = await _service.GetByIdAsync(id, _cancellationToken);

            Assert.NotNull(result);
            Assert.Equal(jobApplication.Id, result.Id);
            Assert.Equal(jobApplication.Company, result.Company);
            Assert.Equal(jobApplication.Position, result.Position);
            Assert.Equal(jobApplication.Salary, result.Salary);
            Assert.Equal(jobApplication.Status, result.Status);
            Assert.Equal(jobApplication.DateApplied, result.DateApplied);
            Assert.Equal(jobApplication.JobUrl, result.JobUrl);
            Assert.Equal(jobApplication.Notes, result.Notes);
            Assert.Equal(jobApplication.CreatedAt, result.CreatedAt);
            Assert.Equal(jobApplication.UpdatedAt, result.UpdatedAt);
        }

        [Fact]
        public async Task GetByIdAsync_ShouldReturnNullWhenApplicationDoesNotExist()
        {
            var id = 10;

            _repositoryMock.Setup(repo => repo.GetByIdAsync(
            id, It.IsAny<CancellationToken>())).ReturnsAsync((JobApplication?)null);

            var result = await _service.GetByIdAsync(id, _cancellationToken);

            Assert.Null(result);
        }

        [Fact]
        public async Task GetAllAsync_ShouldReturnMappedApplicationsWhenApplicationsExist()
        {
            IReadOnlyList<JobApplication> applications = new List<JobApplication>
            {
                new JobApplication
                {
                    Id = 1,
                    Company = "Microsoft",
                    Position = "Software Developer I",
                    Salary = 2000000,
                    Status = ApplicationStatus.Applied,
                    Notes = "Notes 1",
                    DateApplied = new DateOnly(2026, 01, 05)
                },
                new JobApplication
                {
                    Id = 2,
                    Company = "Amazon",
                    Position = "Software Developer II",
                    Salary = 250000,
                    Status = ApplicationStatus.Saved,
                    Notes = "Notes 2",
                    DateApplied = new DateOnly(2026, 05, 12)
                },
                new JobApplication
                {
                    Id = 3,
                    Company = "Meta",
                    Position = "Software Developer IV",
                    Salary = 350000,
                    Status = ApplicationStatus.Rejected,
                    Notes = "Notes 3",
                    DateApplied = new DateOnly(2026, 11, 02)
                }
            };

            var expectedCount = 3;

            _repositoryMock.Setup(repo => repo.GetAllAsync(It.IsAny<CancellationToken>())).ReturnsAsync(applications);

            var result = await _service.GetAllAsync(_cancellationToken);

            Assert.NotNull(result);
            Assert.Equal(expectedCount, result.Count);
            JobApplicationAssertions.AssertEqual(applications[0], result[0]);
            JobApplicationAssertions.AssertEqual(applications[1], result[1]);
            JobApplicationAssertions.AssertEqual(applications[2], result[2]);
        }

        [Fact]
        public async Task GetAllAsync_ShouldReturnEmptyListWhenNoApplicationsExist()
        {
            var emptyList = new List<JobApplication>();

            _repositoryMock.Setup(repo => repo.GetAllAsync(It.IsAny<CancellationToken>())).ReturnsAsync(emptyList);

            var result = await _service.GetAllAsync(_cancellationToken);

            Assert.Empty(result);
        }

        [Fact]
        public async Task UpdateAsync_ShouldReturnUpdatedApplicationWhenApplicationExists()
        {
            var updateRequest = new UpdateJobApplicationRequest
            {
                Company = "Lazy Boy II",
                Position = "Retailer II",
                Salary = 35000,
                Status = ApplicationStatus.Applied,
                DateApplied = DateOnly.FromDateTime(new DateTime(2026, 10, 08))
            };

            var existingApplication = new JobApplication
            {
                Id = 1,
                Company = "Lazy Boy",
                Position = "Retailer",
                Salary = 35000,
                Status = ApplicationStatus.Applied,
                DateApplied = DateOnly.FromDateTime(new DateTime(2026, 10, 08)),
                CreatedAt = new DateTimeOffset(2026, 10, 11, 0, 0, 0, TimeSpan.FromHours(4)),
                UpdatedAt = new DateTimeOffset(2026, 10, 11, 0, 0, 0, TimeSpan.FromHours(4))
            };


            var expectedUpdatedApplication = new JobApplicationDto
            {
                Id = 1,
                Company = "Lazy Boy II",
                Position = "Retailer II",
                Salary = 35000,
                Status = ApplicationStatus.Applied,
                DateApplied = DateOnly.FromDateTime(new DateTime(2026, 10, 08)),
                CreatedAt = new DateTimeOffset(2026, 10, 11, 0, 0, 0, TimeSpan.FromHours(4)),
            };


            _repositoryMock.Setup(repo => repo.GetByIdAsync(1, It.IsAny<CancellationToken>())).ReturnsAsync(existingApplication);
            _repositoryMock.Setup(repo => repo.UpdateAsync(existingApplication, It.IsAny<CancellationToken>())).Returns(Task.CompletedTask);

            var startTime = DateTimeOffset.UtcNow;

            var actualUpdatedApplication = await _service.UpdateAsync(1, updateRequest, _cancellationToken);

            var endTime = DateTimeOffset.UtcNow;

            Assert.NotNull(actualUpdatedApplication);
            JobApplicationAssertions.AssertEqual(expectedUpdatedApplication, actualUpdatedApplication, true);
            Assert.InRange(actualUpdatedApplication.UpdatedAt, startTime, endTime);

            _repositoryMock.Verify(repo => repo.UpdateAsync(It.Is<JobApplication>(
                app => app.Id == 1 &&
                app.Company == "Lazy Boy II" &&
                app.Position == "Retailer II" &&
                app.Salary == 35000 &&
                app.Status == ApplicationStatus.Applied &&
                app.DateApplied == DateOnly.FromDateTime(new DateTime(2026, 10, 08)) &&
                app.CreatedAt == new DateTimeOffset(2026, 10, 11, 0, 0, 0, TimeSpan.FromHours(4))), It.IsAny<CancellationToken>()), Times.Once);
        }


        [Fact]
        public async Task UpdateAsync_ShouldReturnNullWhenApplicationDoesNotExist()
        {
            var updateRequest = new UpdateJobApplicationRequest
            {
                Company = "Lazy Boy II",
                Position = "Retailer II",
                Salary = 35000,
                Status = ApplicationStatus.Applied,
                DateApplied = DateOnly.FromDateTime(new DateTime(2026, 10, 08))
            };


            _repositoryMock.Setup(repo => repo.GetByIdAsync(1, It.IsAny<CancellationToken>())).ReturnsAsync((JobApplication?)null);

            var actualUpdatedApplication = await _service.UpdateAsync(1, updateRequest, _cancellationToken);

            Assert.Null(actualUpdatedApplication);

            _repositoryMock.Verify(repo => repo.UpdateAsync(It.IsAny<JobApplication>(), It.IsAny<CancellationToken>()), Times.Never);
        }

        [Fact]
        public async Task DeleteAsync_ShouldReturnTrueWhenApplicationExists()
        {
            var application = new JobApplication
            {
                Id = 1,
                Company = "Microsoft",
                Position = "Data Analyst",
                Salary = 140000,
                Status = ApplicationStatus.Offer,
                DateApplied = new DateOnly(2026, 10, 14)
            };


            _repositoryMock.Setup(repo => repo.GetByIdAsync(1, It.IsAny<CancellationToken>())).ReturnsAsync(application);
            _repositoryMock.Setup(repo => repo.DeleteAsync(It.IsAny<JobApplication>(), It.IsAny<CancellationToken>())).Returns(Task.CompletedTask);

            var result = await _service.DeleteAsync(1, CancellationToken.None);

            Assert.True(result);

            _repositoryMock.Verify(repo => repo.DeleteAsync(It.Is<JobApplication>(app =>
            app.Id == 1 &&
            app.Company == "Microsoft" &&
            app.Salary == 140000 &&
            app.Status == ApplicationStatus.Offer &&
            app.DateApplied == new DateOnly(2026, 10, 14)), It.IsAny<CancellationToken>()), Times.Once);

        }

        [Fact]
        public async Task DeleteAsync_ShouldReturnFalseWhenApplicationDoesNotExist()
        {
            _repositoryMock.Setup(repo => repo.GetByIdAsync(1, It.IsAny<CancellationToken>())).ReturnsAsync((JobApplication?)null);
            _repositoryMock.Setup(repo => repo.DeleteAsync(It.IsAny<JobApplication>(), It.IsAny<CancellationToken>())).Returns(Task.CompletedTask);

            var result = await _service.DeleteAsync(1, CancellationToken.None);

            Assert.False(result);

            _repositoryMock.Verify(repo => repo.DeleteAsync(It.IsAny<JobApplication>(), It.IsAny<CancellationToken>()), Times.Never);
        }
    }
}

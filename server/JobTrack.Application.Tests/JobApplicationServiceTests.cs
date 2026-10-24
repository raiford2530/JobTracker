using JobTrack.Application.Interfaces;
using JobTrack.Application.Models;
using JobTrack.Application.Services;
using JobTrack.Domain.Entities;
using JobTrack.Domain.Enums;
using Moq;

namespace JobTrack.Application.Tests
{
    public class JobApplicationServiceTests
    {
        private readonly Mock<IJobApplicationRepository> _repositoryMock;
        private readonly JobApplicationService _service;

        public JobApplicationServiceTests()
        {
            _repositoryMock = new Mock<IJobApplicationRepository>();
            _service = new JobApplicationService(_repositoryMock.Object);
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

            var result = await _service.CreateAsync(request);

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

            await _service.CreateAsync(request);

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

            var result = await _service.CreateAsync(request);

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

            var result = await _service.GetByIdAsync(id);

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

            var result = await _service.GetByIdAsync(id);

            Assert.Null(result);
        }
    }
}

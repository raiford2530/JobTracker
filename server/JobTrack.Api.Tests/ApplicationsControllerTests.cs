using JobTrack.Api.Controllers;
using JobTrack.Application.Models;
using JobTrack.Application.Services;
using JobTrack.Domain.Enums;
using JobTrack.TestUtilities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace JobTrack.Api.Tests
{
    public class ApplicationsControllerTests
    {
        private readonly Mock<IJobApplicationService> _mockService;

        public ApplicationsControllerTests()
        {
            _mockService = new Mock<IJobApplicationService>();
        }

        [Fact]
        public async Task GetById_ShouldReturnOkWithApplicationWhenApplicationExists()
        {
            var expectedDto = new JobApplicationDto
            {
                Id = 2,
                Company = "Amazon",
                Position = "Data Analyst",
                Salary = 90000,
                Status = ApplicationStatus.Offer
            };

            _mockService.Setup(
                service => service.GetByIdAsync(2, It.IsAny<CancellationToken>()))
                .ReturnsAsync(expectedDto);

            var controller = new ApplicationsController(_mockService.Object);

            var response = await controller.GetById(2, CancellationToken.None);

            var okResult = Assert.IsType<OkObjectResult>(response.Result);
            Assert.Equal(StatusCodes.Status200OK, okResult.StatusCode);

            var actualDto = Assert.IsType<JobApplicationDto>(okResult.Value);

            JobApplicationAssertions.AssertEqual(expectedDto, actualDto);
 
        }

        [Fact]
        public async Task GetById_ShouldCallGetByIdAsyncWithCorrectId()
        {
            var expectedDto = new JobApplicationDto
            {
                Id = 2,
                Company = "Amazon",
                Position = "Data Analyst",
                Salary = 90000,
                Status = ApplicationStatus.Offer
            };

            _mockService.Setup(
                service => service.GetByIdAsync(It.IsAny<int>(), It.IsAny<CancellationToken>()))
                .ReturnsAsync(expectedDto);

            var controller = new ApplicationsController(_mockService.Object);
            await controller.GetById(2, CancellationToken.None);

            _mockService.Verify(x => x.GetByIdAsync(2, It.IsAny<CancellationToken>()), Times.Once);
        }

        [Fact]
        public async Task GetById_ShouldReturnNotFoundWhenApplicationDoesNotExist()
        {
            _mockService.Setup(
                service => service.GetByIdAsync(2, It.IsAny<CancellationToken>()))
                .ReturnsAsync((JobApplicationDto?)null);

            var controller = new ApplicationsController(_mockService.Object);

            var response = await controller.GetById(2, CancellationToken.None);

            var notFoundResult = Assert.IsType<NotFoundResult>(response.Result);
            Assert.Equal(StatusCodes.Status404NotFound, notFoundResult.StatusCode);
        }

        [Fact]
        public async Task Create_ShouldReturnCreatedAtActionWithCreatedApplication()
        {
            var createApplicationRequest = new CreateJobApplicationRequest
            {
                Company = "Facebook",
                Position = "Software Developer",
                Salary = 95000,
                Status = ApplicationStatus.Offer
            };

            var expectedApplicationDto = new JobApplicationDto
            {
                Id = 3,
                Company = "Facebook",
                Position = "Software Developer",
                Salary = 95000,
                Status = ApplicationStatus.Offer
            };

            _mockService.Setup(
                service => service.CreateAsync(It.IsAny<CreateJobApplicationRequest>(), It.IsAny<CancellationToken>()))
                .ReturnsAsync(expectedApplicationDto);

            var controller = new ApplicationsController(_mockService.Object);
            var response = await controller.Create(createApplicationRequest, CancellationToken.None);

            var createAtActionResult = Assert.IsType<CreatedAtActionResult>(response.Result);
            Assert.Equal(StatusCodes.Status201Created, createAtActionResult.StatusCode);
            Assert.Equal(nameof(ApplicationsController.GetById), createAtActionResult.ActionName);
            Assert.Equal(3, createAtActionResult.RouteValues?["id"]);

            var actualDto = Assert.IsType<JobApplicationDto>(createAtActionResult.Value);
            JobApplicationAssertions.AssertEqual(expectedApplicationDto, actualDto);

        }

        [Fact]
        public async Task Create_ShouldCallCreateAsyncWithCorrectRequest()
        {
            var dateApplied = new DateOnly(2026, 5, 20);

            var createApplicationRequest = new CreateJobApplicationRequest
            {
                Company = "Facebook",
                Position = "Software Developer",
                Salary = 95000,
                Status = ApplicationStatus.Offer,
                Notes = "test notes",
                DateApplied = dateApplied,
                JobUrl = string.Empty,
            };

            var expectedApplicationDto = new JobApplicationDto();

            _mockService.Setup(
                service => service.CreateAsync(It.IsAny<CreateJobApplicationRequest>(), It.IsAny<CancellationToken>()))
                .ReturnsAsync(expectedApplicationDto);

            var controller = new ApplicationsController(_mockService.Object);
            await controller.Create(createApplicationRequest, CancellationToken.None);

            _mockService.Verify(x => x.CreateAsync(createApplicationRequest, It.IsAny<CancellationToken>()), Times.Once);
        }
    }
}
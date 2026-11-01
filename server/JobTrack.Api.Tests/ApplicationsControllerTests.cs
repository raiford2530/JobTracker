using JobTrack.Api.Controllers;
using JobTrack.Application.Models;
using JobTrack.Application.Services;
using JobTrack.Domain.Entities;
using JobTrack.Domain.Enums;
using JobTrack.Infrastructure.Persistence;
using JobTrack.TestUtilities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using System.Net;
using System.Net.Http;

namespace JobTrack.Api.Tests
{
    public class ApplicationsControllerTests
    {
        private readonly Mock<IJobApplicationService> _mockService;
        private readonly ApplicationsController _controller;

        public ApplicationsControllerTests()
        {
            _mockService = new Mock<IJobApplicationService>();
            _controller = new ApplicationsController(_mockService.Object);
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

            var response = await _controller.GetById(2, CancellationToken.None);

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

            
            await _controller.GetById(2, CancellationToken.None);

            _mockService.Verify(x => x.GetByIdAsync(2, It.IsAny<CancellationToken>()), Times.Once);
        }

        [Fact]
        public async Task GetById_ShouldReturnNotFoundWhenApplicationDoesNotExist()
        {
            _mockService.Setup(
                service => service.GetByIdAsync(2, It.IsAny<CancellationToken>()))
                .ReturnsAsync((JobApplicationDto?)null);

            

            var response = await _controller.GetById(2, CancellationToken.None);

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

            
            var response = await _controller.Create(createApplicationRequest, CancellationToken.None);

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

            
            await _controller.Create(createApplicationRequest, CancellationToken.None);

            _mockService.Verify(x => x.CreateAsync(createApplicationRequest, It.IsAny<CancellationToken>()), Times.Once);
        }

        [Fact]
        public async Task GetAll_ShouldReturnOkWithApplications()
        {
            var applications = new List<JobApplicationDto>
            {
                new JobApplicationDto
                {
                    Id = 1,
                    Company = "Lazy Boy",
                    Position = "Sales Rep",
                    Salary = 25000,
                    DateApplied = new DateOnly(2026, 10, 01),
                    Status = ApplicationStatus.Applied
                },
                new JobApplicationDto
                {
                    Id = 2,
                    Company = "McDonalds",
                    Position = "Cashier",
                    Salary = 15000,
                    DateApplied = new DateOnly(2026, 09, 20),
                    Status = ApplicationStatus.Applied
                }
            };

            _mockService.Setup(
                service => service.GetAllAsync(It.IsAny<CancellationToken>()))
                .ReturnsAsync(applications);

            
            var response = await _controller.GetAll(CancellationToken.None);

            var okObjectResult = Assert.IsType<OkObjectResult>(response.Result);
            Assert.Equal(StatusCodes.Status200OK, okObjectResult.StatusCode);

            var actualApplications = Assert.IsAssignableFrom<IReadOnlyList<JobApplicationDto>>(okObjectResult.Value);

            JobApplicationAssertions.AssertEqual(applications[0], actualApplications[0]);
            JobApplicationAssertions.AssertEqual(applications[1], actualApplications[1]);
            
        }

        [Fact]
        public async Task GetAll_ShouldReturnOkWithEmptyList()
        {
            var applications = new List<JobApplicationDto>();

            _mockService.Setup(
                service => service.GetAllAsync(It.IsAny<CancellationToken>()))
                .ReturnsAsync(applications);

            
            var response = await _controller.GetAll(CancellationToken.None);

            var okObjectResult = Assert.IsType<OkObjectResult>(response.Result);
            Assert.Equal(StatusCodes.Status200OK, okObjectResult.StatusCode);

            var actualApplications = Assert.IsType<List<JobApplicationDto>>(okObjectResult.Value);

            Assert.Empty(actualApplications);

        }

        [Fact]
        public async Task Update_ShouldReturnOkWithUpdatedApplicationWhenApplicationExists()
        {

            var updateApplicationRequest = new UpdateJobApplicationRequest
            {
                Company = "John Deer II",
                Position = "Software Engineer",
                Salary = 115000,
                Status = Domain.Enums.ApplicationStatus.Applied,
                DateApplied = new DateOnly(2026, 11, 12)
            };

            var updatedApplicationDto = new JobApplicationDto
            {
                Id = 1,
                Company = "John Deer II",
                Position = "Software Engineer",
                Salary = 115000,
                Status = Domain.Enums.ApplicationStatus.Applied,
                DateApplied = new DateOnly(2026, 11, 12)
            };

            _mockService.Setup(service => service.UpdateAsync(1, It.IsAny<UpdateJobApplicationRequest>(), It.IsAny<CancellationToken>())).ReturnsAsync(updatedApplicationDto);

            var response = await _controller.Update(1, updateApplicationRequest, CancellationToken.None);

            var okObjectResult = Assert.IsType<OkObjectResult>(response.Result);
            Assert.Equal(StatusCodes.Status200OK, okObjectResult.StatusCode);
            var actualDto = Assert.IsType<JobApplicationDto>(okObjectResult.Value);

            JobApplicationAssertions.AssertEqual(updatedApplicationDto, actualDto);

            _mockService.Verify(repo => repo.UpdateAsync(1, It.Is<UpdateJobApplicationRequest>(request =>
            request.Company == "John Deer II" &&
            request.Position == "Software Engineer" &&
            request.Salary == 115000 &&
            request.Status == ApplicationStatus.Applied &&
            request.DateApplied == new DateOnly(2026, 11, 12)), It.IsAny<CancellationToken>()), Times.Once);
        }

        [Fact]
        public async Task Update_ShouldReturnNotFoundWhenApplicationDoesNotExist()
        {
            var updateJobApplicationRequest = new UpdateJobApplicationRequest
            {
                Company = "Hello",
                Position = "Greeter",
                Salary = 40000,
                Status = ApplicationStatus.Saved,
                DateApplied = null
            };

            _mockService.Setup(service => service.UpdateAsync(1, It.IsAny<UpdateJobApplicationRequest>(), It.IsAny<CancellationToken>())).ReturnsAsync((JobApplicationDto?)null);

            var response = await _controller.Update(1, updateJobApplicationRequest, CancellationToken.None);

            var notFoundResult = Assert.IsType<NotFoundResult>(response.Result);
            Assert.Equal(StatusCodes.Status404NotFound, notFoundResult.StatusCode);
        }

        [Fact]
        public async Task Update_ShouldCallUpdateAnycWithCorrectIdAndRequest()
        {
            var updateJobApplicationRequest = new UpdateJobApplicationRequest
            {
                Company = "Hello",
                Position = "Greeter",
                Salary = 40000,
                Status = ApplicationStatus.Saved,
                DateApplied = null
            };

            _mockService.Setup(service => service.UpdateAsync(1, It.IsAny<UpdateJobApplicationRequest>(), It.IsAny<CancellationToken>())).ReturnsAsync((JobApplicationDto?)null);

            var response = await _controller.Update(1, updateJobApplicationRequest, CancellationToken.None);

            var notFoundResult = Assert.IsType<NotFoundResult>(response.Result);
            Assert.Equal(StatusCodes.Status404NotFound, notFoundResult.StatusCode);
        }

        [Fact]
        public async Task Delete_ShouldReturnNoContentWhenApplicationExists()
        {
            _mockService.Setup(service => service.DeleteAsync(1, It.IsAny<CancellationToken>())).ReturnsAsync(true);

            var response = await _controller.Delete(1, CancellationToken.None);

            var noContentResult = Assert.IsType<NoContentResult>(response);
            Assert.Equal(StatusCodes.Status204NoContent, noContentResult.StatusCode);
        }

        [Fact]
        public async Task Delete_ShouldReturnNotFoundWhenApplicationDoesNotExist()
        {
            _mockService.Setup(service => service.DeleteAsync(It.IsAny<int>(), It.IsAny<CancellationToken>())).ReturnsAsync(false);

            var response = await _controller.Delete(1, CancellationToken.None);

            var notFoundResult = Assert.IsType<NotFoundResult>(response);
            Assert.Equal(StatusCodes.Status404NotFound, notFoundResult.StatusCode);
        }
    }
}
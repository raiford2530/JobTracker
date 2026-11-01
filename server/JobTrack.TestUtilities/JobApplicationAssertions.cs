using JobTrack.Application.Models;
using JobTrack.Domain.Entities;
using Xunit;

namespace JobTrack.TestUtilities
{
    public static class JobApplicationAssertions
    {
        public static void AssertEqual(JobApplication expected, JobApplication actual, bool checkUpdateTime = false)
        {
            Assert.Equal(expected.Id, actual.Id);
            Assert.Equal(expected.Company, actual.Company);
            Assert.Equal(expected.Position, actual.Position);
            Assert.Equal(expected.Salary, actual.Salary);
            Assert.Equal(expected.Status, actual.Status);
            Assert.Equal(expected.DateApplied, actual.DateApplied);
            Assert.Equal(expected.JobUrl, actual.JobUrl);
            Assert.Equal(expected.Notes, actual.Notes);
            Assert.Equal(expected.CreatedAt, actual.CreatedAt);
            if(!checkUpdateTime)
            {
                Assert.Equal(expected.UpdatedAt, actual.UpdatedAt);
            }
        }

        public static void AssertEqual(JobApplicationDto expectedDto, JobApplicationDto actualDto, bool checkUpdateTime = false)
        {
            Assert.Equal(expectedDto.Id, actualDto.Id);
            Assert.Equal(expectedDto.Company, actualDto.Company);
            Assert.Equal(expectedDto.Position, actualDto.Position);
            Assert.Equal(expectedDto.Salary, actualDto.Salary);
            Assert.Equal(expectedDto.Status, actualDto.Status);
            Assert.Equal(expectedDto.DateApplied, actualDto.DateApplied);
            Assert.Equal(expectedDto.JobUrl, actualDto.JobUrl);
            Assert.Equal(expectedDto.Notes, actualDto.Notes);
            Assert.Equal(expectedDto.CreatedAt, actualDto.CreatedAt);
            if(!checkUpdateTime)
            {
                Assert.Equal(expectedDto.UpdatedAt, actualDto.UpdatedAt);
            }
            
        }

        public static void AssertEqual(JobApplication application, JobApplicationDto actualDto, bool checkUpdateTime = false)
        {
            Assert.Equal(application.Id, actualDto.Id);
            Assert.Equal(application.Company, actualDto.Company);
            Assert.Equal(application.Position, actualDto.Position);
            Assert.Equal(application.Salary, actualDto.Salary);
            Assert.Equal(application.Status, actualDto.Status);
            Assert.Equal(application.DateApplied, actualDto.DateApplied);
            Assert.Equal(application.JobUrl, actualDto.JobUrl);
            Assert.Equal(application.Notes, actualDto.Notes);
            Assert.Equal(application.CreatedAt, actualDto.CreatedAt);
            if(!checkUpdateTime)
            {
                Assert.Equal(application.UpdatedAt, actualDto.UpdatedAt);
            }
            
        }

        public static void AssertEqual(CreateJobApplicationRequest jobApplicationRequest, JobApplicationDto actualDto)
        {
            Assert.Equal(jobApplicationRequest.Company, actualDto.Company);
            Assert.Equal(jobApplicationRequest.Position, actualDto.Position);
            Assert.Equal(jobApplicationRequest.Salary, actualDto.Salary);
            Assert.Equal(jobApplicationRequest.Status, actualDto.Status);
            Assert.Equal(jobApplicationRequest.DateApplied, actualDto.DateApplied);
            Assert.Equal(jobApplicationRequest.JobUrl, actualDto.JobUrl);
            Assert.Equal(jobApplicationRequest.Notes, actualDto.Notes);
        }

        public static void AssertEqual(UpdateJobApplicationRequest jobApplicationRequest, JobApplicationDto actualDto)
        {
            Assert.Equal(jobApplicationRequest.Company, actualDto.Company);
            Assert.Equal(jobApplicationRequest.Position, actualDto.Position);
            Assert.Equal(jobApplicationRequest.Salary, actualDto.Salary);
            Assert.Equal(jobApplicationRequest.Status, actualDto.Status);
            Assert.Equal(jobApplicationRequest.DateApplied, actualDto.DateApplied);
            Assert.Equal(jobApplicationRequest.JobUrl, actualDto.JobUrl);
            Assert.Equal(jobApplicationRequest.Notes, actualDto.Notes);
        }

        public static void AssertEqual(UpdateJobApplicationRequest jobApplicationRequest, JobApplication actualJobApplication)
        {
            Assert.Equal(jobApplicationRequest.Company, actualJobApplication.Company);
            Assert.Equal(jobApplicationRequest.Position, actualJobApplication.Position);
            Assert.Equal(jobApplicationRequest.Salary, actualJobApplication.Salary);
            Assert.Equal(jobApplicationRequest.Status, actualJobApplication.Status);
            Assert.Equal(jobApplicationRequest.DateApplied, actualJobApplication.DateApplied);
            Assert.Equal(jobApplicationRequest.JobUrl, actualJobApplication.JobUrl);
            Assert.Equal(jobApplicationRequest.Notes, actualJobApplication.Notes);
        }
    }
}

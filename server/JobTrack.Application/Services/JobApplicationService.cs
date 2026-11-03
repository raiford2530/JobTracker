using FluentValidation;
using JobTrack.Application.Interfaces;
using JobTrack.Application.Models;
using JobTrack.Domain.Entities;
using System.Runtime.CompilerServices;

namespace JobTrack.Application.Services
{
    public class JobApplicationService : IJobApplicationService
    {
        private readonly IJobApplicationRepository _repository;
        private readonly IValidator<CreateJobApplicationRequest> _createJobApplicationValidator;
        private readonly IValidator<UpdateJobApplicationRequest> _updateJobApplicationValidator;

        public JobApplicationService(IJobApplicationRepository repository,
            IValidator<CreateJobApplicationRequest> createJobApplicationValidator,
            IValidator<UpdateJobApplicationRequest> updateJobApplicationValidator)
        {
            _repository = repository;
            _createJobApplicationValidator = createJobApplicationValidator;
            _updateJobApplicationValidator = updateJobApplicationValidator;
        }

        public async Task<JobApplicationDto> CreateAsync(CreateJobApplicationRequest request, CancellationToken cancellationToken = default)
        {

            var validationResult = await _createJobApplicationValidator.ValidateAsync(request, cancellationToken);

            if(!validationResult.IsValid)
            {
                throw new ValidationException(validationResult.Errors);
            }

            var now = DateTimeOffset.UtcNow;

            var jobApplication = new JobApplication
            {
                Company = request.Company,
                Position = request.Position,
                Salary = request.Salary,
                Status = request.Status,
                JobUrl = request.JobUrl,
                DateApplied = request.DateApplied,
                Notes = request.Notes,
                CreatedAt = now,
                UpdatedAt = now
            };

            var newApplication = await _repository.AddAsync(jobApplication, cancellationToken);

            return MapToDto(newApplication);
        }

        public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
        {
            var application = await _repository.GetByIdAsync(id, cancellationToken);

            if(application == null)
            {
                return false;
            }

            await _repository.DeleteAsync(application, cancellationToken);

            return true;
        }

        public async Task<IReadOnlyList<JobApplicationDto>> GetAllAsync(CancellationToken cancellationToken = default)
        {
            var applications = await _repository.GetAllAsync(cancellationToken);
            var applicationDtos = applications.Select(MapToDto).ToList();

            return applicationDtos;
        }

        public async Task<JobApplicationDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
        {
            var jobApplication = await _repository.GetByIdAsync(id, cancellationToken);

            if(jobApplication == null)
            {
                return null;
            }

            return MapToDto(jobApplication);
        }

        public async Task<JobApplicationDto?> UpdateAsync(int id, UpdateJobApplicationRequest request, CancellationToken cancellationToken = default)
        {
            var validationResult = await _updateJobApplicationValidator.ValidateAsync(request, cancellationToken);

            if (!validationResult.IsValid)
            {
                throw new ValidationException(validationResult.Errors);
            }

            var existingApplication = await _repository.GetByIdAsync(id, cancellationToken);

            if(existingApplication == null)
            {
                return null;
            }

            existingApplication.Company = request.Company;
            existingApplication.Position = request.Position;
            existingApplication.Salary = request.Salary;
            existingApplication.Status = request.Status;
            existingApplication.Notes = request.Notes;
            existingApplication.JobUrl = request.JobUrl;
            existingApplication.DateApplied = request.DateApplied;
            existingApplication.UpdatedAt = DateTimeOffset.UtcNow;

            await _repository.UpdateAsync(existingApplication, cancellationToken);

            return MapToDto(existingApplication);
        }

        private JobApplicationDto MapToDto(JobApplication jobApplication)
        {
            var dto = new JobApplicationDto
            {
                Id = jobApplication.Id,
                Company = jobApplication.Company,
                Position = jobApplication.Position,
                Salary = jobApplication.Salary,
                Status = jobApplication.Status,
                Notes = jobApplication.Notes,
                JobUrl = jobApplication.JobUrl,
                DateApplied = jobApplication.DateApplied,
                CreatedAt = jobApplication.CreatedAt,
                UpdatedAt = jobApplication.UpdatedAt,
            };

            return dto;
        }
    }
}

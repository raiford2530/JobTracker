using JobTrack.Application.Interfaces;
using JobTrack.Application.Models;
using JobTrack.Domain.Entities;

namespace JobTrack.Application.Services
{
    public class JobApplicationService : IJobApplicationService
    {
        private readonly IJobApplicationRepository _repository;

        public JobApplicationService(IJobApplicationRepository repository)
        {
            _repository = repository;
        }

        public async Task<JobApplicationDto> CreateAsync(CreateJobApplicationRequest request, CancellationToken cancellationToken = default)
        {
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

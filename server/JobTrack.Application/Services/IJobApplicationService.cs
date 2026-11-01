using JobTrack.Application.Models;
using JobTrack.Domain.Entities;

namespace JobTrack.Application.Services
{
    public interface IJobApplicationService
    {
        Task<JobApplicationDto> CreateAsync(CreateJobApplicationRequest request, CancellationToken cancellationToken = default);
        Task<JobApplicationDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
        Task<IReadOnlyList<JobApplicationDto>> GetAllAsync(CancellationToken cancellationToken = default);
        Task<JobApplicationDto?> UpdateAsync(int id, UpdateJobApplicationRequest request, CancellationToken cancellationToken = default);
        Task<bool> DeleteAsync(int id, CancellationToken cancellation = default);
    }
}

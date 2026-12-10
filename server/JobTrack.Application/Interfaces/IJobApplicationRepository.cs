using JobTrack.Application.Models;
using JobTrack.Domain.Entities;


namespace JobTrack.Application.Interfaces
{
    public interface IJobApplicationRepository
    {
        Task<JobApplication> AddAsync(JobApplication application, CancellationToken cancellationToken = default);
        Task<JobApplication?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
        Task<IReadOnlyList<JobApplication>> GetAllAsync(CancellationToken cancellationToken = default);
        Task UpdateAsync(JobApplication application, CancellationToken cancellationToken = default);
        Task DeleteAsync(JobApplication application, CancellationToken cancellationToken = default);
        Task<DashboardDto> GetDashboard(CancellationToken cancellation = default);
    }
}

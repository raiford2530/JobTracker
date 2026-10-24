using JobTrack.Domain.Entities;


namespace JobTrack.Application.Interfaces
{
    public interface IJobApplicationRepository
    {
        Task<JobApplication> AddAsync(JobApplication application, CancellationToken cancellationToken = default);
        Task<JobApplication?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    }
}

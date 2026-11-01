using JobTrack.Application.Interfaces;
using JobTrack.Application.Models;
using JobTrack.Domain.Entities;
using JobTrack.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace JobTrack.Infrastructure.Repositories
{
    public class JobApplicationRepository : IJobApplicationRepository
    {
        private readonly JobTrackDbContext _context;

        public JobApplicationRepository(JobTrackDbContext context)
        {
            _context = context;
        }

        public async Task<JobApplication> AddAsync(JobApplication application, CancellationToken cancellationToken = default)
        {
            var entityEntry = await _context.JobApplications.AddAsync(application, cancellationToken);
            await _context.SaveChangesAsync(cancellationToken);

            return entityEntry.Entity;
        }

        public async Task DeleteAsync(JobApplication application, CancellationToken cancellationToken = default)
        {
            _context.JobApplications.Remove(application);
            await _context.SaveChangesAsync(cancellationToken);
        }

        public async Task<IReadOnlyList<JobApplication>> GetAllAsync(CancellationToken cancellationToken = default)
        {
            return await _context.JobApplications.ToListAsync(cancellationToken);
        }

        public async Task<JobApplication?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
        {
            var entity = await _context.JobApplications.FindAsync(new object[] {id}, cancellationToken);

            return entity;
        }

        public async Task UpdateAsync(JobApplication application, CancellationToken cancellationToken = default)
        {
            _context.JobApplications.Update(application);
            await _context.SaveChangesAsync(cancellationToken);
        }
    }
}

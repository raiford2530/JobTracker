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

        public async Task<DashboardDto> GetDashboard (CancellationToken cancellationToken = default)
        {
            var statusCounts = await _context.JobApplications.GroupBy(a => a.Status)
                .Select(g => new StatusCount{ Status = g.Key, Count = g.Count() }).ToListAsync(cancellationToken);

            var recentApplications = await _context.JobApplications.AsNoTracking()
                .OrderByDescending(x => x.CreatedAt).Take(5).Select(x => new DashboardApplicationDto
                {
                    Id = x.Id,
                    Company = x.Company,
                    Position = x.Position,
                    Status = x.Status,
                    DateApplied = x.DateApplied
                }).ToListAsync(cancellationToken);

            var total = statusCounts.Sum(x => x.Count);

            var dashboardData = new DashboardDto
            {
                TotalCount = total,
                StatusCounts = statusCounts,
                RecentApplications = recentApplications
            };

            return dashboardData;
        }
    }
}

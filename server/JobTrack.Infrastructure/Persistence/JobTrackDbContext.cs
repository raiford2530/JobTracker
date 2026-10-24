using JobTrack.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace JobTrack.Infrastructure.Persistence
{
    public class JobTrackDbContext : DbContext
    {
        public JobTrackDbContext(DbContextOptions<JobTrackDbContext> options) : base(options)
        {

        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.ApplyConfigurationsFromAssembly(typeof(JobTrackDbContext).Assembly);
        }

        public DbSet<JobApplication> JobApplications { get; set; } = null!;
    }
}

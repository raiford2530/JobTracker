using JobTrack.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace JobTrack.Infrastructure.Persistence.Configurations
{
    public class JobApplicationConfiguration : IEntityTypeConfiguration<JobApplication>
    {
        public void Configure(EntityTypeBuilder<JobApplication> builder)
        {
            builder.HasKey(x => x.Id);
            builder
                .Property(x => x.Company)
                .IsRequired()
                .HasMaxLength(150);
            builder
                .Property(x => x.Position)
                .IsRequired()
                .HasMaxLength(200);
            builder
                .Property(x => x.Salary)
                .HasPrecision(18, 2);
            builder
                .Property(x => x.Status)
                .IsRequired()
                .HasConversion<string>();
            builder
                .Property(x => x.Notes)
                .HasMaxLength(4000);
            builder
                .Property(x => x.JobUrl)
                .HasMaxLength(2000);
            builder
                .Property(x => x.CreatedAt)
                .IsRequired();
            builder
                .Property(x => x.UpdatedAt)
                .IsRequired();


        }
    }
}

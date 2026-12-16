using JobTrack.Infrastructure.Persistence;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;


namespace JobTrack.Api.IntegrationTests
{
    public class TestingWebApplicationFactory : WebApplicationFactory<Program>
    {
        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.ConfigureServices(services =>
            {
                var dbContextServiceDescriptor = services.SingleOrDefault(service =>
                    service.ServiceType == typeof(IDbContextOptionsConfiguration<JobTrackDbContext>)
                );

                if (dbContextServiceDescriptor != null)
                {
                    services.Remove(dbContextServiceDescriptor);
                }

                var connectionString =
                    Environment.GetEnvironmentVariable("JOBTRACK_TEST_CONNECTION_STRING")
                    ?? @"Server=.\SQLEXPRESS;Database=JobTrackDbTest;Trusted_Connection=True;TrustServerCertificate=True;";

                services.AddDbContext<JobTrackDbContext>(options =>
                    options.UseSqlServer(connectionString)
                );
            });
        }
    }
}

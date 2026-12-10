using JobTrack.Application.Interfaces;
using JobTrack.Application.Models;

namespace JobTrack.Application.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly IJobApplicationRepository _jobApplicationRepository;

        public DashboardService(IJobApplicationRepository jobApplicationRepository)
        {
            _jobApplicationRepository = jobApplicationRepository;
        }

        public async Task<DashboardDto> GetDashboard(CancellationToken cancellationToken = default)
        {
            var dashboard = await _jobApplicationRepository.GetDashboard(cancellationToken);
            return dashboard;
        }
    }
}

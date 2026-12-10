using JobTrack.Application.Models;

namespace JobTrack.Application.Services
{
    public interface IDashboardService
    {
        Task<DashboardDto> GetDashboard(CancellationToken cancellationToken = default);
    }
}

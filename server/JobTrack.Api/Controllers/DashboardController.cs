using JobTrack.Application.Models;
using JobTrack.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace JobTrack.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _dashboardService;

        public DashboardController(IDashboardService dashboardService)
        {
            _dashboardService = dashboardService;
        }

        [HttpGet]
        public async Task<ActionResult<DashboardDto>> GetDashboard(CancellationToken cancellationToken)
        {
            var dashboardData = await _dashboardService.GetDashboard(cancellationToken);

            return Ok(dashboardData);
        }
    }
}

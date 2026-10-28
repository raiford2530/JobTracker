using JobTrack.Application.Models;
using JobTrack.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace JobTrack.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ApplicationsController : ControllerBase
    {
        private readonly IJobApplicationService _applicationService;

        public ApplicationsController(IJobApplicationService applicationService)
        {
            _applicationService = applicationService;
        }

        [HttpGet]
        public async Task<ActionResult<IReadOnlyList<JobApplicationDto>>> GetAll(CancellationToken token)
        {
            var applications = await _applicationService.GetAllAsync(token);

            return Ok(applications);
        }

        [HttpPost]
        public async Task<ActionResult<JobApplicationDto>> Create(CreateJobApplicationRequest request, CancellationToken token)
        {
            var result = await _applicationService.CreateAsync(request, token);

            return CreatedAtAction(nameof(GetById), new { id = result.Id}, result);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<JobApplicationDto?>> GetById(int id, CancellationToken token)
        {
            var result = await _applicationService.GetByIdAsync(id, token);

            if(result == null)
            {
                return NotFound();
            }

            return Ok(result);
        }
    }
}

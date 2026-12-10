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
        public async Task<ActionResult<IReadOnlyList<JobApplicationDto>>> GetAll(CancellationToken cancellationToken)
        {
            var applications = await _applicationService.GetAllAsync(cancellationToken);

            return Ok(applications);
        }

        [HttpPost]
        public async Task<ActionResult<JobApplicationDto>> Create(CreateJobApplicationRequest request, CancellationToken cancellationToken)
        {
            var result = await _applicationService.CreateAsync(request, cancellationToken);

            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<JobApplicationDto>> GetById(int id, CancellationToken cancellationToken)
        {
            var result = await _applicationService.GetByIdAsync(id, cancellationToken);

            if(result == null)
            {
                return NotFound();
            }

            return Ok(result);
        }

        [HttpPut("{id:int}")]
        public async Task<ActionResult<JobApplicationDto>> Update(int id, UpdateJobApplicationRequest request, CancellationToken cancellationToken)
        {
            var result = await _applicationService.UpdateAsync(id, request, cancellationToken);

            if(result == null)
            {
                return NotFound();
            }

            return Ok(result);
        }

        [HttpDelete("{id:int}")]
        public async Task<ActionResult> Delete(int id, CancellationToken cancellationToken)
        {
            var result = await _applicationService.DeleteAsync(id, cancellationToken);

            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}

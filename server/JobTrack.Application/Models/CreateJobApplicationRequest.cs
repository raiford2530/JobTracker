using JobTrack.Domain.Enums;

namespace JobTrack.Application.Models
{
    public class CreateJobApplicationRequest
    {
        public string Company { get; set; } = string.Empty;
        public string Position { get; set; } = string.Empty;
        public decimal? Salary { get; set; }
        public ApplicationStatus Status { get; set; }
        public string? JobUrl { get; set; }
        public DateOnly? DateApplied { get; set; }
        public string? Notes { get; set; }
    }
}

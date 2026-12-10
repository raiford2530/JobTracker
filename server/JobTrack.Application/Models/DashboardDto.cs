using JobTrack.Domain.Entities;
using JobTrack.Domain.Enums;

namespace JobTrack.Application.Models
{
    public class DashboardDto
    {
        public int TotalCount { get; set; }
        public IReadOnlyList<StatusCount> StatusCounts { get; set; } = [];
        public IReadOnlyList<DashboardApplicationDto> RecentApplications { get; set; } = [];
    }

    public class StatusCount
    {
        public ApplicationStatus Status { get; set; }
        public int Count { get; set; }
    }

    public class DashboardApplicationDto
    {
        public int Id { get; set; }
        public string Company { get; set; } = "";
        public string Position { get; set; } = "";
        public ApplicationStatus Status { get; set; }
        public DateOnly? DateApplied { get; set; }

    }
}

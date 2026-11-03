using FluentValidation;
using JobTrack.Application.Models;

namespace JobTrack.Application.Validators
{
    public class UpdateJobApplicationRequestValidator : AbstractValidator<UpdateJobApplicationRequest>
    {
        public UpdateJobApplicationRequestValidator()
        {
            RuleFor(x => x.Company).NotEmpty().MaximumLength(150);
            RuleFor(x => x.Position).NotEmpty().MaximumLength(200);
            RuleFor(x => x.Salary).GreaterThanOrEqualTo(0).When(x => x.Salary.HasValue);
            RuleFor(x => x.JobUrl).MaximumLength(2000);
            RuleFor(x => x.Notes).MaximumLength(4000);
            RuleFor(x => x.Status).IsInEnum();
        }
    }
}

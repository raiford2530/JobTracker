
using FluentValidation;
using JobTrack.Api.ExceptionHandling;
using JobTrack.Application.Interfaces;
using JobTrack.Application.Services;
using JobTrack.Application.Validators;
using JobTrack.Infrastructure.Persistence;
using JobTrack.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;

namespace JobTrack.Api
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
            builder.Services.AddDbContext<JobTrackDbContext>(options =>
                options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

            builder.Services.AddScoped<IJobApplicationRepository, JobApplicationRepository>();
            builder.Services.AddScoped<IJobApplicationService, JobApplicationService>();
            builder.Services.AddControllers();
            builder.Services.AddValidatorsFromAssemblyContaining<CreateJobApplicationRequestValidator>();
            // Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
            builder.Services.AddOpenApi();
            builder.Services.AddProblemDetails();
            builder.Services.AddExceptionHandler<ValidationExceptionHandler>();
            builder.Services.AddExceptionHandler<GlobalExceptionHandler>();

            var app = builder.Build();

            app.UseExceptionHandler();
            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.UseHttpsRedirection();

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}

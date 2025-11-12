using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace CascadiaSoftwareSolutions.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectsController : ControllerBase
    {
        public static string ControllerName()
        {
            return "projects";
        }

        [HttpGet]
        public IActionResult GetProjects()
        {
            var projects = new List<object>
            {
                new
                {
                    Name = "ShopSmart",
                    Description = "A comprehensive e-commerce platform built with ASP.NET Core and React, enabling seamless online shopping experiences.",
                    Technologies = "ASP.NET Core, React, SQL Server, Azure",
                    Duration = "6 months",
                    ClientFeedback = "Cascadia Software Solutions transformed our online presence and increased our sales by 30%!"
                },
                new
                {
                    Name = "InventoryPro",
                    Description = "A cloud-based inventory management system that streamlines operations for retail businesses.",
                    Technologies = "ASP.NET Core, Azure Functions, SQL Server",
                    Duration = "4 months",
                    ClientFeedback = "The team at Cascadia delivered a robust solution that has significantly improved our inventory tracking."
                },
                new
                {
                    Name = "ClientConnect",
                    Description = "A custom CRM solution designed to enhance customer relationships and improve sales processes.",
                    Technologies = "ASP.NET Core, React, TypeScript, SQL Server",
                    Duration = "8 months",
                    ClientFeedback = "Cascadia's expertise in software development helped us build a CRM that perfectly fits our needs."
                },
                new
                {
                    Name = "ScheduleMaster",
                    Description = "A mobile-friendly web application for managing employee schedules and payroll.",
                    Technologies = "ASP.NET Core, React, Azure",
                    Duration = "5 months",
                    ClientFeedback = "Thanks to Cascadia, our scheduling process is now efficient and user-friendly!"
                }
            };
            return Ok(projects);
        }
    }
}

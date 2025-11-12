using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace CascadiaSoftwareSolutions.Controllers
{
    [Route("api/[controller]")]
    [EnableCors]
    [ApiController]
    public class ServicesController : ControllerBase
    {
        public static string ControllerName()
        {
            return "services";
        }

        [HttpGet]
        public IActionResult GetServices()
        {
            var services = new List<Service>()
            {
                new Service(1, title: "Custom Software Development", color: "violet"),
                new Service(2, title: "Mobile App Development", color: "indigo"),
                new Service(3, title: "Web Development", color: "blue"),
                new Service(4, title: "Cloud Solutions", color: "green"),
                new Service(5, title: "Data Analytics", color: "teal"),
                new Service(6, title: "UI/UX Design", color: "cyan"),
                new Service(7, title: "Software Integration", color: "pink"),
                new Service(8, title: "API Development", color: "orange"),
                new Service(9, title: "Ongoing Support and Maintenance", color: "orange")
            };

            return Ok(services);
        }
    }
}

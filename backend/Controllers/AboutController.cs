using Microsoft.AspNetCore.Mvc;

namespace CascadiaSoftwareSolutions.Controllers
{
    [Route("api/[controller]")]
    [ApiController()]
    public class AboutController : ControllerBase
    {
        public static string ControllerName()
        {
            return "about";
        }

        [HttpGet]
        public IActionResult GetAbout()
        {
            var aboutInfo = new
            {
                CompanyName = "Cascadia Software Solutions",
                Description = "We specialize in delivering solutions using ASP.NET Core, React, Typescript, SQL Server and Azure cloud offerings.",
            };

            return Ok(aboutInfo);
        }

    }
}

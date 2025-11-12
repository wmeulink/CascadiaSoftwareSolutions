using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.Logging;

namespace CascadiaSoftwareSolutions.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LinksController : ControllerBase
    {
        private readonly LinkGenerator _linkGenerator;
        private readonly ILogger<LinksController> _logger;

        public LinksController(LinkGenerator linkGenerator, ILogger<LinksController> logger)
        {
            _linkGenerator = linkGenerator;
            _logger = logger;
        }

        [HttpGet]
        public IActionResult GetLinks()
        {
            _logger.LogInformation("getting links...");

            var links = new
            {
                About = _linkGenerator.GetPathByAction(nameof(AboutController.GetAbout), AboutController.ControllerName()),
                Services = _linkGenerator.GetPathByAction(nameof(ServicesController.GetServices), ServicesController.ControllerName()),
                Contact = _linkGenerator.GetPathByAction(nameof(ContactController.GetContact), ContactController.ControllerName()),
                Projects = _linkGenerator.GetPathByAction(nameof(ProjectsController.GetProjects), ProjectsController.ControllerName()),
                Testimonies = _linkGenerator.GetPathByAction(nameof(TestimonialsController.GetTestimonials), TestimonialsController.ControllerName()),
                FAQs = _linkGenerator.GetPathByAction(nameof(FAQController.GetFAQ), FAQController.ControllerName())
            };

            return Ok(links);
        }
    }
}

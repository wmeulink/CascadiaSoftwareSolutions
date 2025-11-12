using Microsoft.AspNetCore.Mvc;

namespace CascadiaSoftwareSolutions.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        public static string ControllerName()
        {
            return "contact";
        }

        [HttpGet]
        public IActionResult GetContact()
        {
            var contactInfo = new
            {
                Email = "info@cascadiasoftwaresolutions.com",
                Phone = "503-926-3834"
            };

            return Ok(contactInfo);
        }
    }
}

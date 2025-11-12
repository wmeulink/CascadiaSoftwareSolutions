using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace CascadiaSoftwareSolutions.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FAQController : ControllerBase
    {
        public static string ControllerName()
        {
            return "faq";
        }

        [HttpGet]
        public IActionResult GetFAQ()
        {
            var faqs = new List<object>
            {
                new
                {
                    Question = "What services do you offer?",
                    Answer = "We offer a range of services including software development, maintenance, and cloud solutions tailored to your business needs."
                },
                new
                {
                    Question = "Can you work on existing code bases?",
                    Answer = "Yes, we specialize in maintaining and improving existing applications, ensuring they meet modern standards."
                },
                new
                {
                    Question = "What technologies do you use?",
                    Answer = "We primarily use ASP.NET Core, React, TypeScript, SQL Server, and Azure cloud services to deliver robust solutions."
                },
                new
                {
                    Question = "How long does a typical project take?",
                    Answer = "Project timelines vary based on complexity, but we strive to deliver quality solutions within agreed-upon timeframes."
                },
                new
                {
                    Question = "Do you provide ongoing support?",
                    Answer = "Absolutely! We offer ongoing support and maintenance services to ensure your applications run smoothly."
                },
                new
                {
                    Question = "How do you ensure project quality?",
                    Answer = "We follow best practices in software development, including code reviews, testing, and continuous integration to ensure high-quality deliverables."
                }
            };
            return Ok(faqs);
        }
    }
}

using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace CascadiaSoftwareSolutions.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TestimonialsController : ControllerBase
    {
        public static string ControllerName()
        {
            return "testimonials";
        }

        [HttpGet("", Name = "GetTestimonials")]
        public IActionResult GetTestimonials()
        {
            var testimonials = new List<object>
            {
                new { ClientName = "Alice Johnson", Feedback = "Cascadia Software Solutions transformed our business with their innovative solutions. Their expertise in ASP.NET Core is unmatched!" },
                new { ClientName = "Bob Smith", Feedback = "Working with Cascadia was a game-changer for us. They delivered our project ahead of schedule and exceeded our expectations!" },
                new { ClientName = "Charlie Brown", Feedback = "The team at Cascadia is incredibly talented. Their attention to detail and commitment to quality is evident in every aspect of their work." },
                new { ClientName = "Diana Prince", Feedback = "Cascadia Software Solutions helped us streamline our operations. Their solutions are not only effective but also user-friendly." },
                new { ClientName = "Ethan Hunt", Feedback = "I can't recommend Cascadia enough! Their team is responsive, knowledgeable, and truly cares about their clients' success." },
                new { ClientName = "Fiona Gallagher", Feedback = "Cascadia's expertise in cloud solutions has taken our business to new heights. They are the best in the industry!" },
                new { ClientName = "George Lucas", Feedback = "The quality of work from Cascadia is exceptional. They delivered a robust application that has significantly improved our workflow." },
                new { ClientName = "Hannah Montana", Feedback = "Cascadia Software Solutions is a top-notch development firm. Their team is professional, and their solutions are innovative." },
                new { ClientName = "Ian Malcolm", Feedback = "We were impressed with Cascadia's ability to understand our needs and deliver a tailored solution that fits perfectly." },
                new { ClientName = "Jessica Jones", Feedback = "Cascadia's commitment to excellence is evident in their work. They are true partners in our success." },
                new { ClientName = "Kevin Hart", Feedback = "The team at Cascadia is not only skilled but also a pleasure to work with. They made the entire process enjoyable!" },
                new { ClientName = "Laura Croft", Feedback = "Cascadia's solutions have helped us save time and money. Their expertise is invaluable!" },
                new { ClientName = "Michael Scott", Feedback = "Cascadia Software Solutions is the best in the business. Their attention to detail and customer service is outstanding." },
                new { ClientName = "Nina Simone", Feedback = "Working with Cascadia has been a fantastic experience. They are dedicated to delivering the best results." },
                new { ClientName = "Oscar Wilde", Feedback = "Cascadia's innovative approach to software development has set them apart from the competition. They are true leaders in the field." },
                new { ClientName = "Paula Abdul", Feedback = "I am consistently impressed with the quality of work from Cascadia. They are a reliable partner for any project." },
                new { ClientName = "Quentin Tarantino", Feedback = "Cascadia Software Solutions has a unique ability to turn complex problems into simple solutions. They are the best!" },
                new { ClientName = "Rachel Green", Feedback = "The team at Cascadia is incredibly responsive and attentive. They truly care about their clients and their success." },
                new { ClientName = "Steve Jobs", Feedback = "Cascadia's work is nothing short of exceptional. They have a deep understanding of technology and business needs." },
                new { ClientName = "Tina Fey", Feedback = "Cascadia Software Solutions is a breath of fresh air in the tech industry. Their creativity and innovation are inspiring." },
                new { ClientName = "Ursula K. Le Guin", Feedback = "Cascadia has consistently delivered high-quality solutions for us. Their team is knowledgeable and professional." },
                new { ClientName = "Vin Diesel", Feedback = "I can't say enough good things about Cascadia. They are a top-tier development firm that delivers results!" }
            };

            return Ok(testimonials);
        }
    }
}

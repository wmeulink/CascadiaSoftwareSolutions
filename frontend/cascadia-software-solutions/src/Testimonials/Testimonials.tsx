import './Testimonials.css';

interface Testimonial {
  name: string;
  feedback: string;
  imageUrl: string; // Add imageUrl to store the image path
}

interface TestimonialsProps {}

const Testimonials: React.FC<TestimonialsProps> = () => {
  const testimonials: Testimonial[] = [
    {
      name: 'John Doe',
      feedback: 'Cascadia Software Solutions transformed our business with their innovative solutions!',
      imageUrl: 'path/to/john-doe.jpg', // Replace with actual image path
    },
    {
      name: 'Jane Smith',
      feedback: 'Their mobile app development is top-notch and user-friendly.',
      imageUrl: 'path/to/jane-smith.jpg', // Replace with actual image path
    },
    {
      name: 'Alice Johnson',
      feedback: 'Working with Cascadia has been a game-changer for our startup.',
      imageUrl: 'path/to/alice-johnson.jpg', // Replace with actual image path
    },
    {
      name: 'Robert Brown',
      feedback: 'Exceptional service and support. Highly recommended!',
      imageUrl: 'path/to/robert-brown.jpg', // Replace with actual image path
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Clients Say</h2>
      <div className="testimonial-list">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <img src={testimonial.imageUrl} alt={`${testimonial.name}'s testimonial`} className="testimonial-image"/>
            <p className="testimonial-feedback">"{testimonial.feedback}"</p>
            <p className="testimonial-name">- {testimonial.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

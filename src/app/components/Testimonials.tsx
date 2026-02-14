import { Star, CheckCircle2, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah M.',
      text: 'Still trusting your car with car washes that rush the job and ruin your paint? The kind that only care about speed and your wallet... Woshed changed everything for me. Premium service, attention to detail, and my car looks brand new!',
      rating: 5,
      verified: true
    },
    {
      name: 'David K.',
      text: 'The mobile service is incredible. They came to my office, and when I left work, my car was absolutely spotless. No hassle, just premium results.',
      rating: 5,
      verified: true
    },
    {
      name: 'Linda T.',
      text: 'Best car detailing in Cape Town! The team is professional, punctual, and the finish is always perfect. I recommend them to everyone.',
      rating: 5,
      verified: true
    },
    {
      name: 'Michael B.',
      text: 'Amazing work on my BMW. The attention to detail is unmatched. Worth every cent!',
      rating: 5,
      verified: true
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Auto-advance every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-black mb-4">What Our Clients Say</h2>
        </div>

        {/* Testimonial Card */}
        <div className="bg-white border-2 border-black p-8 md:p-12 relative">
          {/* Stars */}
          <div className="flex justify-center mb-6">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-black fill-black" />
            ))}
          </div>

          {/* Quote */}
          <p className="text-lg md:text-xl text-gray-800 text-center mb-6 leading-relaxed">
            "{testimonials[currentIndex].text}"
          </p>

          {/* Author */}
          <div className="flex items-center justify-center">
            <span className="font-bold text-black mr-2">{testimonials[currentIndex].name}</span>
            {testimonials[currentIndex].verified && (
              <CheckCircle2 className="w-5 h-5 text-black" />
            )}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === currentIndex ? 'bg-black' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={prevTestimonial}
              className="text-black hover:text-gray-600 transition"
            >
              ← Previous
            </button>
            <button
              onClick={nextTestimonial}
              className="text-black hover:text-gray-600 transition"
            >
              Next →
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/woshed.za"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-black text-white px-8 py-4 font-medium hover:bg-gray-800 transition"
          >
            <Instagram className="w-5 h-5 mr-2" />
            See More Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
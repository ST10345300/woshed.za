import { Instagram } from 'lucide-react';

export function InstagramGallery() {
  const images = [
  "/images/gallery/woshed1.jpeg",
  "/images/gallery/woshed2.jpeg",
  "/images/gallery/woshed3.jpeg",
  "/images/gallery/woshed4.jpeg",
  "/images/gallery/woshed5.jpeg",
  'https://images.unsplash.com/photo-1680533749371-59c49b31fd74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBjYXIlMjB3YXNoJTIwc2VydmljZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzEwNTczMTF8MA&ixlib=rb-4.1.0&q=80&w=1080'
  ];

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Instagram className="w-8 h-8 text-white mr-3" />
            <h2 className="font-serif text-4xl md:text-5xl text-white">Follow Our Work</h2>
          </div>
          <a 
            href="https://www.instagram.com/woshed.za" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-serif text-3xl text-white hover:text-gray-300 transition"
          >
            @woshed.za
          </a>
          <p className="text-gray-400 mt-4">Join our satisfied customers</p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {images.map((img, index) => (
            <div key={index} className="aspect-square overflow-hidden border-2 border-white/20 hover:border-white transition-all duration-300 group">
              <img 
                src={img} 
                alt={`Car detailing work ${index + 1}`}
                className="w-full h-full object-cover grayscale group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://www.instagram.com/woshed.za"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-black px-8 py-4 font-medium hover:bg-gray-200 transition"
          >
            <Instagram className="w-5 h-5 mr-2" />
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

import { MessageCircle, Instagram, Phone, Clock } from 'lucide-react';

export function BookingCTA() {
  return (
    <section className="relative py-32 flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1691329785110-4918d5f4f29c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMHRhYmxlJTIwbW91bnRhaW4lMjBibGFjayUyMHdoaXRlfGVufDF8fHx8MTc3MTA1NzMxMnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Cape Town Table Mountain"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-12">
          Ready to Transform Your Vehicle?
        </h2>

        {/* Main CTA Button */}
        <a
          href="https://wa.me/27714840539?text=Hi, I'd like to book a car detailing service"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black px-12 py-5 text-xl font-bold hover:bg-gray-200 transition mb-12"
        >
          Book Your Detail Today
        </a>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <a
            href="https://wa.me/27714840539"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-white hover:text-gray-300 transition"
          >
            <MessageCircle className="w-8 h-8 mb-2" />
            <span className="font-medium">WhatsApp</span>
            <span className="text-sm text-gray-300">071 484 0539</span>
          </a>

          <a
            href="https://www.instagram.com/woshed.za"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-white hover:text-gray-300 transition"
          >
            <Instagram className="w-8 h-8 mb-2" />
            <span className="font-medium">Instagram DM</span>
            <span className="text-sm text-gray-300">@woshed.za</span>
          </a>

          <a
            href="tel:0714840539"
            className="flex flex-col items-center text-white hover:text-gray-300 transition"
          >
            <Phone className="w-8 h-8 mb-2" />
            <span className="font-medium">Call</span>
            <span className="text-sm text-gray-300">071 484 0539</span>
          </a>
        </div>

        {/* Trust Indicator */}
        <div className="flex items-center justify-center text-gray-300">
          <Clock className="w-5 h-5 mr-2" />
          <span>Average response time: Under 30 minutes</span>
        </div>
      </div>
    </section>
  );
}

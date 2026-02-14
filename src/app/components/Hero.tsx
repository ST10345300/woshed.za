import { CheckCircle2, Instagram, MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1762934228966-5f959a5edc8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGx1eHVyeSUyMHNwb3J0cyUyMGNhciUyMGdsb3NzeXxlbnwxfHx8fDE3NzEwNTczMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury car detailing"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
      </div>

      {/* Floating Badge */}
      <div className="absolute top-32 right-8 bg-black border-2 border-white px-6 py-3 z-10 hidden lg:flex items-center space-x-2">
        <CheckCircle2 className="w-5 h-5 text-white" />
        <span className="text-white font-medium">100% Satisfaction Guarantee</span>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight">
          Premium Mobile Detailing,<br />Delivered to You
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Professional car care at your home or workplace - no water or electricity needed
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a 
            href="https://wa.me/27714840539" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-black px-8 py-4 text-lg font-medium hover:bg-gray-100 transition w-full sm:w-auto"
          >
            Book Now
          </a>
          <button 
            onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-transparent border-2 border-white text-white px-8 py-4 text-lg font-medium hover:bg-white hover:text-black transition w-full sm:w-auto"
          >
            View Packages
          </button>
        </div>

        {/* Quick Contact Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white">
          <a 
            href="https://wa.me/27714840539" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center hover:text-gray-300 transition"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            <span>071 484 0539</span>
          </a>
          <span className="hidden sm:block text-gray-400">|</span>
          <a 
            href="https://www.instagram.com/woshed.za" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center hover:text-gray-300 transition"
          >
            <Instagram className="w-5 h-5 mr-2" />
            <span>@woshed.za</span>
          </a>
        </div>
      </div>
    </section>
  );
}

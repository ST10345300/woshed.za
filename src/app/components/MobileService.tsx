import { Truck, Zap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function MobileService() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-black text-white">
      <div 
        ref={ref}
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <div className="flex items-center mb-6">
              <Truck className="w-12 h-12 text-white mr-4" />
              <h2 className="font-serif text-4xl md:text-5xl text-white">We Come to You</h2>
            </div>
            <p className="text-lg text-gray-300 mb-6">
              Bringing all our own equipment to deliver top-quality results from the comfort of your home or workplace.
            </p>
            <div className="flex items-start mb-6">
              <Zap className="w-6 h-6 text-white mr-3 mt-1 flex-shrink-0" />
              <p className="text-lg text-gray-300">
                <span className="font-bold text-white">No water supply or electricity available? No problem.</span>
              </p>
            </div>
            <p className="text-gray-400">
              For an additional small fee, we can take your vehicle to our facility and still guarantee the same excellent finish.
            </p>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1680533749371-59c49b31fd74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBjYXIlMjB3YXNoJTIwc2VydmljZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzEwNTczMTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Mobile car wash service"
              className="w-full h-96 object-cover grayscale border-4 border-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
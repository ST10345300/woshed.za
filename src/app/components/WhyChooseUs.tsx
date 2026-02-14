import { Truck, Droplet, Award, ShieldCheck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation();

  const benefits = [
    {
      icon: Truck,
      title: 'Mobile Service',
      description: 'We come to you'
    },
    {
      icon: Droplet,
      title: 'No Power/Water Needed',
      description: 'Fully equipped'
    },
    {
      icon: Award,
      title: 'Premium Products',
      description: 'Professional grade only'
    },
    {
      icon: ShieldCheck,
      title: 'Licensed & Insured',
      description: '100% satisfaction guaranteed'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-black mb-4">Why Choose Us</h2>
        </div>

        {/* Benefits Grid */}
        <div 
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="border border-black p-8 hover:bg-gray-50 transition-all duration-300 group text-center"
              >
                <Icon className="w-12 h-12 mx-auto mb-4 text-black" />
                <h3 className="text-xl font-bold text-black mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
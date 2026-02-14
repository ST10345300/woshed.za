import { Sparkles, Eye, Dog, Droplet, Shield, Armchair, Palette } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function AddOns() {
  const { ref, isVisible } = useScrollAnimation();

  const addOns = [
    { name: 'Engine Bay Clean', price: 'R100', icon: Sparkles },
    { name: 'Headlight Restoration', price: 'R350', icon: Eye },
    { name: 'Pet Hair Removal', price: 'R80', icon: Dog },
    { name: 'Carpet Shampoo', price: 'R100', icon: Droplet },
    { name: 'Silicon Spray Coating', price: 'R150', icon: Shield },
    { name: 'Leather Conditioning', price: 'R80', icon: Armchair },
    { name: 'Light Polish', price: 'R200', icon: Palette }
  ];

  return (
    <section id="add-ons" className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-black mb-4">Add-On Services</h2>
        </div>

        {/* Add-On Cards */}
        <div 
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {addOns.map((addOn) => {
            const Icon = addOn.icon;
            return (
              <div
                key={addOn.name}
                className="bg-white border border-black p-6 hover:bg-black hover:text-white transition-all duration-300 group cursor-pointer"
              >
                <Icon className="w-8 h-8 mb-4 text-black group-hover:text-white transition" />
                <h3 className="font-bold text-lg mb-2 text-black group-hover:text-white transition">{addOn.name}</h3>
                <p className="text-gray-600 group-hover:text-gray-300 transition">{addOn.price}</p>
              </div>
            );
          })}
        </div>

        {/* Note */}
        <p className="text-center text-sm italic text-gray-600 mb-8">
          SUVs and bakkies incur an additional R30 on top of package prices
        </p>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://wa.me/27714840539?text=Hi, I'd like to customize my package with add-ons"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white px-8 py-4 font-medium hover:bg-gray-800 transition"
          >
            Customize Your Package
          </a>
        </div>
      </div>
    </section>
  );
}
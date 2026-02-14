import { Check, MessageCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Packages() {
  const { ref, isVisible } = useScrollAnimation();

  const packages = [
    {
      name: 'LITE',
      price: 'R80',
      badge: null,
      features: [
        'Exterior hand wash',
        'Wheels & tyres cleaned',
        'Tyre shine',
        'Exterior dry'
      ],
      theme: 'light'
    },
    {
      name: 'BASIC',
      price: 'R120',
      badge: 'Most Popular',
      features: [
        'Exterior hand wash',
        'Wheels & tyres cleaned',
        'Tyre shine',
        'Interior vacuum',
        'Dashboard & trim wiped'
      ],
      theme: 'dark'
    },
    {
      name: 'STANDARD',
      price: 'R200',
      badge: 'Premium',
      features: [
        'Full exterior wash',
        'Wheel & tyre deep clean',
        'Tyre shine',
        'Interior vacuum',
        'Dashboard, console & door panels detailed',
        'Interior & exterior glass cleaned'
      ],
      theme: 'light'
    }
  ];

  return (
    <section id="packages" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-black mb-4">Our Packages</h2>
          <p className="text-lg text-gray-600">Opening Special - Limited Time Offer</p>
        </div>

        {/* Package Cards */}
        <div 
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative group transition-all duration-300 ${
                pkg.theme === 'dark' 
                  ? 'bg-black text-white border-2 border-black hover:shadow-2xl' 
                  : 'bg-white text-black border-2 border-black hover:shadow-xl'
              } p-8`}
            >
              {/* Badge */}
              {pkg.badge && (
                <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 ${
                  pkg.theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white border border-black'
                } px-4 py-1 text-sm font-medium`}>
                  {pkg.badge}
                </div>
              )}

              {/* Price */}
              <div className="mb-6">
                <div className={`text-5xl font-bold mb-2 ${pkg.theme === 'dark' ? 'text-white' : 'text-black'}`}>
                  {pkg.price}
                </div>
                <div className={`font-serif text-2xl ${pkg.theme === 'dark' ? 'text-white' : 'text-black'}`}>
                  {pkg.name}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${pkg.theme === 'dark' ? 'text-white' : 'text-black'}`} />
                    <span className={pkg.theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href={`https://wa.me/27714840539?text=Hi, I'm interested in the ${pkg.name} package`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center w-full py-3 font-medium transition ${
                  pkg.theme === 'dark'
                    ? 'bg-white text-black hover:bg-gray-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Select Package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
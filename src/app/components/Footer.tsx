import { Instagram, MessageCircle, Phone, Facebook } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-black text-white border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1 - WOSHED */}
          <div>
            <div className="flex items-center mb-4">
              <div className="flex items-center justify-center w-10 h-10 border-2 border-white mr-3">
                <span className="text-white font-serif text-xl">W</span>
              </div>
              <span className="font-serif text-xl">WOSHED</span>
            </div>
            <p className="text-gray-400 mb-4">Premium mobile car detailing in Cape Town</p>
            <p className="text-gray-400">Cape Town, South Africa</p>
          </div>

          {/* Column 2 - QUICK LINKS */}
          <div>
            <h3 className="font-bold text-lg mb-4">QUICK LINKS</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-white transition">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-white transition">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('packages')} className="text-gray-400 hover:text-white transition">
                  Packages
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('gallery')} className="text-gray-400 hover:text-white transition">
                  Gallery
                </button>
              </li>
              <li>
                <a href="https://wa.me/27714840539" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - CONTACT */}
          <div>
            <h3 className="font-bold text-lg mb-4">CONTACT</h3>
            <ul className="space-y-2">
              <li>
                <a href="tel:0714840539" className="text-gray-400 hover:text-white transition">
                  Phone: 071 484 0539
                </a>
              </li>
              <li>
                <a href="https://wa.me/27714840539" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                  WhatsApp: 071 484 0539
                </a>
              </li>
              <li>
                <a href="mailto:info@woshed.za" className="text-gray-400 hover:text-white transition">
                  Email: info@woshed.za
                </a>
              </li>
              <li className="text-gray-400">
                Hours: Mon-Sat 8AM-6PM
              </li>
            </ul>
          </div>

          {/* Column 4 - FOLLOW US */}
          <div>
            <h3 className="font-bold text-lg mb-4">FOLLOW US</h3>
            <ul className="space-y-3">
              <li>
                <a href="https://www.instagram.com/woshed.za" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition">
                  <Instagram className="w-5 h-5 mr-2" />
                  @woshed.za
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@woshed.za" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  @woshed.za
                </a>
              </li>
              <li>
                <a href="https://wa.me/27714840539" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  071 484 0539
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/Woshed" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition">
                  <Facebook className="w-5 h-5 mr-2" />
                  Woshed
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2026 Woshed X AnchorNoirStudio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
          </div>
        </div>
      </div>

      {/* Watermark Logo */}
      <div className="absolute bottom-4 right-4 opacity-5 pointer-events-none">
        <div className="flex items-center justify-center w-32 h-32 border-4 border-white/20">
          <span className="text-white font-serif text-6xl">W</span>
        </div>
      </div>
    </footer>
  );
}
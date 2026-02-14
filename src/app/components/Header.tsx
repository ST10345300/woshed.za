import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Phone, MessageCircle } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10 transition-all ${isScrolled ? 'shadow-lg' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center justify-center w-12 h-12 border-2 border-white">
              <span className="text-white font-serif text-2xl">W</span>
            </div>
            <span className="ml-3 text-white font-serif text-xl">WOSHED</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-gray-300 transition">Home</button>
            <button onClick={() => scrollToSection('services')} className="text-white hover:text-gray-300 transition">Services</button>
            <button onClick={() => scrollToSection('packages')} className="text-white hover:text-gray-300 transition">Packages</button>
            <button onClick={() => scrollToSection('add-ons')} className="text-white hover:text-gray-300 transition">Add-Ons</button>
            <button onClick={() => scrollToSection('gallery')} className="text-white hover:text-gray-300 transition">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-gray-300 transition">Contact</button>
          </nav>

          {/* Desktop Contact & CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="https://www.instagram.com/woshed.za" target="_blank" rel="noopener noreferrer" className="flex items-center text-white hover:text-gray-300 transition">
              <Instagram className="w-4 h-4 mr-2" />
              <span className="text-sm">@woshed.za</span>
            </a>
            <a href="https://wa.me/27714840539" target="_blank" rel="noopener noreferrer" className="flex items-center text-white hover:text-gray-300 transition">
              <MessageCircle className="w-4 h-4 mr-2" />
              <span className="text-sm">071 484 0539</span>
            </a>
            <a href="https://wa.me/27714840539" target="_blank" rel="noopener noreferrer" className="bg-white text-black px-6 py-2 hover:bg-gray-100 transition font-medium">
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-white">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-black border-t border-white/10 animate-in slide-in-from-top duration-200">
          <nav className="px-6 py-4 space-y-4">
            <button onClick={() => scrollToSection('home')} className="block text-white hover:text-gray-300 transition w-full text-left">Home</button>
            <button onClick={() => scrollToSection('services')} className="block text-white hover:text-gray-300 transition w-full text-left">Services</button>
            <button onClick={() => scrollToSection('packages')} className="block text-white hover:text-gray-300 transition w-full text-left">Packages</button>
            <button onClick={() => scrollToSection('add-ons')} className="block text-white hover:text-gray-300 transition w-full text-left">Add-Ons</button>
            <button onClick={() => scrollToSection('gallery')} className="block text-white hover:text-gray-300 transition w-full text-left">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="block text-white hover:text-gray-300 transition w-full text-left">Contact</button>
            <div className="pt-4 border-t border-white/10 space-y-3">
              <a href="https://www.instagram.com/woshed.za" target="_blank" rel="noopener noreferrer" className="flex items-center text-white hover:text-gray-300 transition">
                <Instagram className="w-4 h-4 mr-2" />
                <span className="text-sm">@woshed.za</span>
              </a>
              <a href="https://wa.me/27714840539" target="_blank" rel="noopener noreferrer" className="flex items-center text-white hover:text-gray-300 transition">
                <MessageCircle className="w-4 h-4 mr-2" />
                <span className="text-sm">071 484 0539</span>
              </a>
              <a href="https://wa.me/27714840539" target="_blank" rel="noopener noreferrer" className="block bg-white text-black px-6 py-3 text-center hover:bg-gray-100 transition font-medium">
                Book Now
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
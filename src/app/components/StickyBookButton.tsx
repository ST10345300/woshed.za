import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

export function StickyBookButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 500px
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-black py-4 px-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden md:block">
          <p className="font-bold text-black">Ready to transform your vehicle?</p>
          <p className="text-sm text-gray-600">Book your premium detail today</p>
        </div>
        <a
          href="https://wa.me/27714840539?text=Hi, I'd like to book a car detailing service"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center bg-black text-white px-6 py-3 font-medium hover:bg-gray-800 transition w-full md:w-auto justify-center"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Book Now
        </a>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { MessageCircle, Instagram, Phone, X } from 'lucide-react';

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-24 md:bottom-8 right-8 z-50">
      {/* Contact Options (shown when open) */}
      {isOpen && (
        <div className="mb-4 space-y-3 animate-in slide-in-from-bottom duration-200">
          <a
            href="https://wa.me/27714840539"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-black text-white border-2 border-white px-4 py-3 hover:bg-white hover:text-black transition w-64 group"
          >
            <span className="flex items-center">
              <MessageCircle className="w-5 h-5 mr-3" />
              WhatsApp
            </span>
            <span className="text-sm">071 484 0539</span>
          </a>

          <a
            href="https://www.instagram.com/woshed.za"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-black text-white border-2 border-white px-4 py-3 hover:bg-white hover:text-black transition w-64 group"
          >
            <span className="flex items-center">
              <Instagram className="w-5 h-5 mr-3" />
              Instagram
            </span>
            <span className="text-sm">@woshed.za</span>
          </a>

          <a
            href="tel:0714840539"
            className="flex items-center justify-between bg-black text-white border-2 border-white px-4 py-3 hover:bg-white hover:text-black transition w-64 group"
          >
            <span className="flex items-center">
              <Phone className="w-5 h-5 mr-3" />
              Phone
            </span>
            <span className="text-sm">071 484 0539</span>
          </a>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-black border-2 border-white flex items-center justify-center hover:bg-white hover:text-black transition group shadow-lg"
      >
        {isOpen ? (
          <X className="w-8 h-8 text-white group-hover:text-black" />
        ) : (
          <MessageCircle className="w-8 h-8 text-white group-hover:text-black" />
        )}
      </button>
    </div>
  );
}
import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { PROFILE_DATA } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <div className="fixed z-50 right-4 bottom-4 md:top-1/2 md:-translate-y-1/2 md:bottom-auto flex flex-row md:flex-col gap-3">
      <a 
        href={PROFILE_DATA.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 group relative"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute right-full mr-3 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          WhatsApp
        </span>
      </a>

      <a 
        href={`mailto:${PROFILE_DATA.email}`}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-red-500 text-white shadow-lg hover:bg-red-600 hover:scale-110 transition-all duration-300 group relative"
        aria-label="Send Email"
      >
        <Mail size={26} />
        <span className="absolute right-full mr-3 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          Email
        </span>
      </a>
    </div>
  );
};

export default Sidebar;
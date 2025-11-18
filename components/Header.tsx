import React from 'react';
import { PROFILE_DATA } from '../constants';

const Header: React.FC = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden shadow-sm">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 opacity-50"></div>
      <div className="max-w-5xl mx-auto px-4 py-12 md:py-20 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          
          {/* Profile Image Container */}
          <div className="w-40 h-40 md:w-56 md:h-56 shrink-0 relative">
            <div className="absolute inset-0 bg-blue-600 rounded-full blur-lg opacity-20 animate-pulse"></div>
            <img 
              src={PROFILE_DATA.imageUrl} 
              alt={PROFILE_DATA.name} 
              className="w-full h-full object-cover rounded-full border-4 border-white shadow-xl relative z-10"
            />
          </div>

          {/* Text Content */}
          <div className="text-center md:text-left flex-1">
            <span className="inline-block px-3 py-1 mb-3 text-sm font-semibold tracking-wider text-blue-700 uppercase bg-blue-100 rounded-full">
              Infirmier Diplômé
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-2 tracking-tight">
              {PROFILE_DATA.name}
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-600 mb-6 font-medium">
              {PROFILE_DATA.title}
            </h2>
            
            <p className="text-lg text-slate-600 leading-relaxed mb-6 max-w-2xl">
              {PROFILE_DATA.description}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4">
               <div className="px-4 py-2 bg-teal-600 text-white rounded-lg font-medium shadow-md flex items-center gap-2">
                 <span className="text-xl">🇩🇪</span> Niveau B2 Certifié
               </div>
               <div className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium shadow-md flex items-center gap-2">
                 <span className="text-xl">🚑</span> Expérience Urgences
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
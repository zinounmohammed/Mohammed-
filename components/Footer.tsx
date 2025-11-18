import React from 'react';
import { PROFILE_DATA } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p className="mb-2 text-white font-medium text-lg">
          Candidature 2025 - <span className="text-teal-400">{PROFILE_DATA.name}</span>
        </p>
        <p className="text-sm hover:text-white transition-colors">
          Email : <a href={`mailto:${PROFILE_DATA.email}`} className="underline decoration-slate-700 underline-offset-4">{PROFILE_DATA.email}</a>
        </p>
        <div className="mt-8 text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Portfolio Professionnel
        </div>
      </div>
    </footer>
  );
};

export default Footer;
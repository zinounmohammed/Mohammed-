import React from 'react';
import { SOFT_SKILLS } from '../constants';

const SoftSkills: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
            Mes Qualités Clés pour le Soin
          </h3>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOFT_SKILLS.map((skill) => {
            const Icon = skill.icon;
            return (
              <div key={skill.id} className="p-6 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 mx-auto md:mx-0">
                  <Icon size={24} strokeWidth={2.5} />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2 text-center md:text-left">
                  {skill.title}
                </h4>
                <p className="text-slate-600 text-sm text-center md:text-left">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SoftSkills;
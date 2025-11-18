import React from 'react';
import { DOCUMENTS } from '../constants';
import { Eye, Download } from 'lucide-react';

const DocumentList: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Mon Dossier de Candidature Complet
          </h3>
          <p className="text-slate-500">
            8 Documents officiels disponibles pour consultation et téléchargement
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {DOCUMENTS.map((doc) => {
            const Icon = doc.icon;
            return (
              <div key={doc.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg transition-shadow flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-teal-50 text-teal-700 rounded-lg">
                    <Icon size={20} />
                  </div>
                  <h4 className="font-semibold text-slate-800 leading-tight">
                    {doc.title}
                  </h4>
                </div>

                <div className="mt-auto flex flex-col gap-2">
                  <a 
                    href={doc.viewLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full py-2 px-4 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium flex items-center justify-center gap-2 group"
                  >
                    <Eye size={16} className="group-hover:text-blue-600 transition-colors" /> Visualiser
                  </a>
                  <a 
                    href={doc.downloadLink}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <Download size={16} /> Télécharger
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DocumentList;
import React from 'react';
import { PROFILE_DATA } from '../constants';

const VideoSection: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Ma Présentation Vidéo
          </h3>
          <p className="text-slate-600 text-lg">
            Découvrez ma motivation et mon niveau de langue allemande <span className="font-bold text-teal-600">B2</span> dans cette courte vidéo.
          </p>
        </div>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-black">
          <iframe 
            width="100%" 
            height="100%" 
            src={PROFILE_DATA.youtubeVideo} 
            title="Mohammed Zinoun Presentation" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
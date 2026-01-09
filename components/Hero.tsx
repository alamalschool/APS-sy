
import React from 'react';
import { SITE_CONFIG } from '../config';

const Hero: React.FC = () => {
  // دالة لتمييز كلمة "الأمل" بلون سماوي جذاب
  const formatTitle = (title: string) => {
    const parts = title.split(/(الأمل)/);
    return parts.map((part, index) => 
      part === "الأمل" ? (
        <span key={index} className="text-blue-400 font-extrabold px-1 inline-block drop-shadow-sm">
          {part}
        </span>
      ) : part
    );
  };

  return (
    <div className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000 transform scale-105"
        style={{ backgroundImage: `url('${SITE_CONFIG.hero.backgroundImage}')` }}
      >
        {/* Simple darken overlay for superior text contrast */}
        <div className="absolute inset-0 bg-black/45"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-blue-900/40 via-transparent to-black/20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 text-white w-full">
        <div className="max-w-4xl animate-fade-in-right">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/10 backdrop-blur-lg text-blue-100 text-xs md:text-sm font-bold tracking-widest border border-white/20 uppercase">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              نحو مستقبل تعليمي رائد
            </span>
          </div>
          
          {/* تم تصغير الخط هنا من 8xl إلى 6xl ومن 6xl إلى 5xl ليكون أكثر تناسقاً */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-8 leading-[1.4] md:leading-[1.3] drop-shadow-xl text-right">
            {formatTitle(SITE_CONFIG.hero.title)}
          </h1>
          
          <p className="text-base md:text-xl text-white/80 mb-12 leading-relaxed font-tajawal max-w-2xl drop-shadow-md text-right border-r-4 border-blue-500/50 pr-6">
            {SITE_CONFIG.hero.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-start">
            <a 
              href="#contact" 
              className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-base md:text-lg text-center transition-all transform hover:translate-y-[-4px] shadow-2xl shadow-blue-900/40"
            >
              انضم إلينا الآن
            </a>
            <a 
              href="#about" 
              className="px-10 py-4 bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/15 text-white rounded-2xl font-bold text-base md:text-lg text-center transition-all"
            >
              تعرف علينا أكثر
            </a>
          </div>
        </div>
      </div>

      {/* Static gradient footer to blend with the next section smoothly */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
    </div>
  );
};

export default Hero;

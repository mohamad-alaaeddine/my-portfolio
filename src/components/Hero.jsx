import React from 'react';
import { Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gray-900 text-white min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-90 z-0"></div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-fade-in-down">
          Hallo, ich bin <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
            Mohamad Alaaeddine
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-10 font-light tracking-wide animate-fade-in-up">
          Junior Webentwickler
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in">
          <a 
            href="#projects" 
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/50 text-center"
          >
            Meine Projekte
          </a>
          <a 
            href="/Lebenslauf_Mohamad_Alaaeddine_Junior_Web_Developer_8.pdf" 
            download
            className="px-8 py-4 bg-transparent border-2 border-blue-500 hover:border-blue-400 hover:bg-blue-500/10 text-blue-400 hover:text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            CV Herunterladen
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

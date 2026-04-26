import React, { useState } from 'react';
import { projects } from '../constants';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="bg-gray-800 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-blue-400">Meine Projekte</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projects.map((project, index) => (
            <div key={index} className={`bg-gray-900 rounded-xl p-8 border-l-4 ${project.color} shadow-lg hover:shadow-2xl transition-all duration-300 hover:bg-gray-700`}>
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-400 mb-6">{project.description}</p>
              <button 
                onClick={() => setSelectedProject(project)}
                className="text-blue-400 font-semibold hover:text-blue-300 transition-colors cursor-pointer"
              >
                Projekt ansehen &rarr;
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
          <div className="bg-gray-900 rounded-2xl shadow-2xl max-w-lg w-full p-6 md:p-8 transform transition-all border border-gray-700 relative">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h3>
            
            <div className="mt-4 space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Verwendete Technologien</h4>
                <p className="text-gray-300 mt-1">{selectedProject.tools}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Über das Projekt</h4>
                <p className="text-gray-300 mt-1 leading-relaxed">
                  {selectedProject.details}
                </p>
              </div>
            </div>

           <div className="mt-8 flex items-center justify-end gap-4">
              {/* زر Live Demo يظهر فقط إذا كان هناك رابط للمشروع */}
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors font-medium flex items-center gap-2 shadow-lg shadow-emerald-900/20"
                >
                  Live Demo 🚀
                </a>
              )}

              {/* زر الإغلاق (تم تغيير لونه للرمادي لكي لا يسرق الانتباه من زر المشروع) */}
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors font-medium"
              >
                Schließen
              </button>
            </div>
            
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;

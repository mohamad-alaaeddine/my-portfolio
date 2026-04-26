import React from 'react';
import { skillCategories } from '../constants';

const Skills = () => {
  return (
    <section id="skills" className="bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-blue-400">Fähigkeiten</h2>
        
        <div className="space-y-16">
          {skillCategories.map((category, index) => (
            <div key={index}>
              <h3 className="text-2xl font-semibold mb-8 text-gray-300 border-l-4 border-blue-500 pl-4">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col items-center justify-center group border border-gray-700 hover:border-blue-500/30">
                    <div className={`w-16 h-16 rounded-full ${skill.color} mb-4 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-2xl font-bold text-white">{skill.name[0]}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-center">{skill.name}</h3>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

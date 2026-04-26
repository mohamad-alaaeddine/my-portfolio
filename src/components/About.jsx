import React from 'react';

const About = () => {
  return (
    <section id="about" className="bg-gray-800 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-blue-400">Über mich</h2>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
          Ich bin ein leidenschaftlicher Webentwickler mit einem starken Fokus auf moderne Frontend-Technologien. 
          Mein Ziel ist es, benutzerfreundliche und performante Webanwendungen zu erstellen, die nicht nur gut aussehen, sondern auch echte Probleme lösen.
        </p>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
          Mit Erfahrung in React, Tailwind CSS und modernen JavaScript-Frameworks strebe ich danach, mich ständig weiterzuentwickeln und neue Technologien zu lernen.
        </p>
      </div>
    </section>
  );
};

export default About;

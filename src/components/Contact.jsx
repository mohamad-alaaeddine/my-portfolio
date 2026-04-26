import React from 'react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-blue-400">Kontaktieren Sie mich</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Lassen Sie uns sprechen</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Ich bin immer offen für neue Möglichkeiten, Zusammenarbeit oder einfach nur einen netten Austausch über Webentwicklung.
            </p>
            
            <div className="space-y-6">
              <a 
                href="mailto:mohamad.alaaeddine@live.com" 
                className="flex items-center gap-4 text-gray-300 hover:text-blue-400 transition-colors group"
              >
                <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="text-lg">mohamad.alaaeddine@live.com</span>
              </a>

              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-gray-300 hover:text-purple-400 transition-colors group"
              >
                <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                  <Github className="w-6 h-6" />
                </div>
                <span className="text-lg">GitHub Profil</span>
              </a>

              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-gray-300 hover:text-blue-500 transition-colors group"
              >
                <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </div>
                <span className="text-lg">LinkedIn Profil</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-700">
            <form className="space-y-6" action={import.meta.env.VITE_FORMSPREE_URL} method="POST">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name" 
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition-all"
                  placeholder="Ihr Name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">E-Mail</label>
                <input 
                  type="email" 
                  id="email"
                  name="email" 
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition-all"
                  placeholder="ihre@email.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Nachricht</label>
                <textarea 
                  id="message"
                  name="message" 
                  rows="4" 
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-white placeholder-gray-500 transition-all resize-none"
                  placeholder="Ihre Nachricht..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-blue-500/25"
              >
                <Send className="w-5 h-5" />
                <span>Nachricht senden</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

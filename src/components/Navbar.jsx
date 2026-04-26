import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky w-full z-50 top-0 transition-all duration-300 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Name */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 hover:from-purple-500 hover:to-blue-400 transition-all duration-300">
              Mohamad Alaaeddine
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <NavLink href="#about">Über mich</NavLink>
              <NavLink href="#skills">Fähigkeiten</NavLink>
              <NavLink href="#projects">Projekte</NavLink>
              <NavLink href="#contact">Kontakt</NavLink>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Hauptmenü öffnen</span>
              {!isOpen ? (
                <Menu className="block h-6 w-6" />
              ) : (
                <X className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-gray-900 border-t border-gray-800 absolute w-full`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-xl">
          <MobileNavLink href="#about" onClick={() => setIsOpen(false)}>Über mich</MobileNavLink>
          <MobileNavLink href="#skills" onClick={() => setIsOpen(false)}>Fähigkeiten</MobileNavLink>
          <MobileNavLink href="#projects" onClick={() => setIsOpen(false)}>Projekte</MobileNavLink>
          <MobileNavLink href="#contact" onClick={() => setIsOpen(false)}>Kontakt</MobileNavLink>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ href, children }) => (
  <a
    href={href}
    className="relative px-3 py-2 text-sm font-medium text-gray-300 hover:text-blue-400 transition-colors group"
  >
    {children}
    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
  </a>
);

const MobileNavLink = ({ href, children, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-blue-400 hover:bg-gray-800 transition-colors"
  >
    {children}
  </a>
);

export default Navbar;

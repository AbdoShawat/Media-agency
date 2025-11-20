import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled || isOpen ? 'bg-black/95 backdrop-blur-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="relative z-50 group">
            <div className="text-3xl font-display tracking-tighter uppercase text-white border-2 border-white px-2 py-1 group-hover:bg-white group-hover:text-black transition-colors duration-300">
              THAT LOT
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12 font-display uppercase tracking-widest text-lg">
            <a href="#work" className="hover:text-gray-400 transition-colors">Work</a>
            <a href="#agency" className="hover:text-gray-400 transition-colors">Agency</a>
            <a href="#playground" className="hover:text-gray-400 transition-colors">AI Playground</a>
            <a href="#contact" className="hover:text-gray-400 transition-colors">Contact</a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden z-50 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-40 transform transition-transform duration-500 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'} md:hidden flex flex-col items-center justify-center`}>
        <div className="flex flex-col space-y-8 text-center font-display uppercase text-4xl tracking-wider">
            <a href="#work" onClick={() => setIsOpen(false)} className="hover:text-gray-400">Work</a>
            <a href="#agency" onClick={() => setIsOpen(false)} className="hover:text-gray-400">Agency</a>
            <a href="#playground" onClick={() => setIsOpen(false)} className="hover:text-gray-400">AI Playground</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-gray-400">Contact</a>
        </div>
      </div>
    </>
  );
};
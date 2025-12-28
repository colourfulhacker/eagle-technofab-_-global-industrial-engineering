
import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  scrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  const location = useLocation();
  const activePage = location.pathname === '/' ? 'home' : location.pathname.substring(1);

  const navLinks = [
    { label: 'Home', href: '/', id: 'home' },
    { label: 'Capabilities', href: '/products', id: 'products' },
    { label: 'Our Legacy', href: '/about', id: 'about' },
    { label: 'Inquiry', href: '/contact', id: 'contact' },
  ];

  return (
    <header 
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled || activePage !== 'home' ? 'py-4 glass border-b border-slate-200/50' : 'py-8 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link 
          to="/" 
          aria-label="Eagle Technofab Home"
          className="group flex items-center space-x-3 focus:outline-none"
        >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className={`w-10 h-10 flex items-center justify-center rounded-lg font-black text-xl transition-all duration-500 ${
            scrolled || activePage !== 'home' ? 'bg-slate-950 text-white' : 'bg-white text-slate-950'
          }`}>
            E
          </motion.div>
          <div className="flex flex-col">
            <span className={`text-xl font-black tracking-tighter transition-colors duration-500 ${
              scrolled || activePage !== 'home' ? 'text-slate-950' : 'text-white'
            }`}>
              EAGLE <span className="font-thin opacity-50">TECHNOFAB</span>
            </span>
            <span className={`text-[8px] uppercase tracking-[0.5em] font-bold transition-colors duration-500 ${
              scrolled || activePage !== 'home' ? 'text-blue-600' : 'text-blue-400'
            }`}>
              Est. 1974
            </span>
          </div>
        </Link>

        <nav role="navigation" aria-label="Main Navigation" className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.href}
              aria-current={activePage === link.id ? 'page' : undefined}
              className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:text-blue-600 relative group overflow-hidden ${
                scrolled || activePage !== 'home' ? 'text-slate-600' : 'text-white/80'
              } ${activePage === link.id ? 'text-blue-600' : ''}`}
            >
              <span className="relative z-10">{link.label}</span>
              <span className={`absolute bottom-0 left-0 h-[1.5px] bg-blue-600 transition-all duration-300 ${
                activePage === link.id ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          ))}
          <Link
            to="/contact"
            className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 active:scale-95 ${
              scrolled || activePage !== 'home'
                ? 'bg-slate-950 text-white hover:bg-blue-600 shadow-xl shadow-slate-950/10' 
                : 'bg-white text-slate-950 hover:bg-blue-50 shadow-xl shadow-black/20'
            }`}
          >
            Get Expert Help
          </Link>
        </nav>

        <button 
          aria-label="Toggle Navigation Menu"
          className={`md:hidden p-2 rounded-xl ${scrolled || activePage !== 'home' ? 'bg-slate-100 text-slate-950' : 'bg-white/10 text-white'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;

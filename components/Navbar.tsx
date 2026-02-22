
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3" onClick={() => setIsMenuOpen(false)}>
          <img src="https://svulearninghub.com/pluginfile.php/1/core_admin/logo/0x200/1715858487/svu_logo.png" alt="SVU Logo" className="h-10 w-auto" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold text-slate-800">Swami Vivekananda</span>
            <span className="text-xs font-semibold text-teal-700">University</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 font-medium">
          <Link to="/" className={`${isActive('/') ? 'text-teal-700 border-b-2 border-teal-700' : 'text-slate-600 hover:text-teal-600'} transition-colors py-1`}>
            Dashboard
          </Link>
          <Link to="/events" className={`${isActive('/events') ? 'text-teal-700 border-b-2 border-teal-700' : 'text-slate-600 hover:text-teal-600'} transition-colors py-1`}>
            Events
          </Link>
          <Link to="/emergency" className={`${isActive('/emergency') ? 'text-teal-700 border-b-2 border-teal-700' : 'text-slate-600 hover:text-teal-600'} transition-colors py-1`}>
            Emergency
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <button className="hidden sm:block bg-teal-700 text-white px-5 py-2 rounded-lg font-semibold text-sm hover:bg-teal-800 transition-all shadow-sm active:scale-95">
            Campus AI
          </button>
          <button 
            className="md:hidden text-slate-600 text-2xl focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col p-4 space-y-4">
            <Link 
              to="/" 
              className={`flex items-center space-x-3 p-3 rounded-xl ${isActive('/') ? 'bg-teal-50 text-teal-700' : 'text-slate-600'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-home w-6 text-center"></i>
              <span className="font-bold">Dashboard</span>
            </Link>
            <Link 
              to="/events" 
              className={`flex items-center space-x-3 p-3 rounded-xl ${isActive('/events') ? 'bg-teal-50 text-teal-700' : 'text-slate-600'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-calendar-alt w-6 text-center"></i>
              <span className="font-bold">Events</span>
            </Link>
            <Link 
              to="/emergency" 
              className={`flex items-center space-x-3 p-3 rounded-xl ${isActive('/emergency') ? 'bg-teal-50 text-teal-700' : 'text-slate-600'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-phone-alt w-6 text-center"></i>
              <span className="font-bold">Emergency</span>
            </Link>
            <button 
              className="flex items-center space-x-3 p-3 rounded-xl bg-teal-700 text-white shadow-lg shadow-teal-100"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-robot w-6 text-center"></i>
              <span className="font-bold">Campus AI</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

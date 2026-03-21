import React from "react";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 md:gap-2 p-1 md:p-1.5 bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300">
      <div className="flex gap-1 md:gap-2">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `px-4 md:px-8 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 ${
              isActive 
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`
          }
        >
          Home
        </NavLink>
        <NavLink 
          to="/pastes" 
          className={({ isActive }) => 
            `px-4 md:px-8 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 ${
              isActive 
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`
          }
        >
          Pastes
        </NavLink>
      </div>
    </nav>
  );
};

export default NavBar;



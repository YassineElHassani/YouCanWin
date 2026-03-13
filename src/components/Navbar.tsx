import React from 'react';
import { ChevronRight, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <motion.img 
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            src="/favicon.png" alt="YouCanWin Icon" className="w-10 h-10 object-contain drop-shadow-sm" 
          />

          <div className="flex items-center gap-2">
            <div className="text-[22px] font-bold tracking-tight flex items-center group-hover:scale-105 transition-transform">
              <span className="text-[#d8232a]">You</span>
              <span className="text-[#111827]">can</span>
              <span className="text-[#128a43]">win</span>
            </div>

            <span className="bg-[#dcfce7] text-[#128a43] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide group-hover:bg-[#128a43] group-hover:text-white transition-colors duration-300">
              Games
            </span>
          </div>
        </div>

        {/* Right Section: Links & CTA */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          <div className="flex items-center gap-8 lg:gap-10 text-[15px] font-semibold text-[#4b5563]">
            <a href="#offres" className="hover:text-[#128a43] hover:-translate-y-0.5 transition-all">Nos offres</a>
            <a href="#jeux" className="hover:text-[#128a43] hover:-translate-y-0.5 transition-all">Nos jeux</a>
            <a href="#album" className="hover:text-[#128a43] hover:-translate-y-0.5 transition-all">Album 2025</a>
            <a href="#apropos" className="hover:text-[#128a43] hover:-translate-y-0.5 transition-all">À propos</a>
          </div>

          <motion.a 
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-linear-to-r from-[#16A34A] to-[#0B6B3A] text-white font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition-all shadow-sm flex items-center gap-1.5 border border-transparent group"
          >
            Demander une démo
            <ChevronRight size={18} className="mt-px group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-gray-600 hover:text-green-600 hover:rotate-90 transition-all duration-300">
          <Menu size={28} />
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;

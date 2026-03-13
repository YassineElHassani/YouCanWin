import React from 'react';
import { Facebook, Instagram, Linkedin, ExternalLink, ShieldCheck } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './animations/FadeIn';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#fcfdfd] pt-16 pb-12 border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <StaggerContainer delay={0.1} className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">

          {/* Column 1: Brand & Social */}
          <StaggerItem className="md:col-span-5 lg:col-span-4">
            {/* Logo */}
            <div className="flex items-center mb-4">
              <img src="/favicon.png" alt="YouCanWin Logo" className="w-[30px] h-[30px] mr-2 hover:rotate-12 transition-transform duration-300" />
              <div className="text-[22px] font-bold tracking-tight">
                <span className="text-[#d8232a]">You</span>
                <span className="text-[#111827]">can</span>
                <span className="text-[#128a43]">win</span>
              </div>
            </div>

            <p className="text-[#6b7280] text-[13px] leading-relaxed mb-6 max-w-[340px]">
              Plateforme de jeux digitaux pour engager vos communautés autour du football. Un service d'Agency.Africa.
            </p>

            <div className="flex items-center gap-3">
              <a href="#" className="w-[34px] h-[34px] bg-[#f1f5f9] rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#128a43] hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-[34px] h-[34px] bg-[#f1f5f9] rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#128a43] hover:text-white transition-all duration-300 font-black text-[15px] hover:-translate-y-1">
                𝕏
              </a>
              <a href="#" className="w-[34px] h-[34px] bg-[#f1f5f9] rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#128a43] hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-[34px] h-[34px] bg-[#f1f5f9] rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#128a43] hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Linkedin size={18} />
              </a>
            </div>
          </StaggerItem>

          {/* Spacer for large screens */}
          <div className="hidden lg:block lg:col-span-3"></div>

          {/* Column 2: Liens rapides */}
          <StaggerItem className="md:col-span-3 lg:col-span-2">
            <h4 className="text-[#111827] font-bold text-[15px] mb-5">Liens rapides</h4>
            <ul className="space-y-3">
              <li><a href="#offres" className="text-[#6b7280] text-[13px] hover:text-[#128a43] transition-all">Nos offres</a></li>
              <li><a href="#jeux" className="text-[#6b7280] text-[13px] hover:text-[#128a43] transition-all">Nos jeux</a></li>
              <li><a href="#album" className="text-[#6b7280] text-[13px] hover:text-[#128a43] transition-all">Album 2025</a></li>
              <li><a href="#apropos" className="text-[#6b7280] text-[13px] hover:text-[#128a43] transition-all">À propos</a></li>
            </ul>
          </StaggerItem>

          {/* Column 3: Contact & Légal */}
          <StaggerItem className="md:col-span-4 lg:col-span-3">
            <h4 className="text-[#111827] font-bold text-[15px] mb-5">Contact & Légal</h4>
            <ul className="space-y-3.5">
              <li><a href="mailto:games@agency.africa" className="text-[#6b7280] text-[14px] hover:text-[#128a43] hover:translate-x-1 inline-block transition-all">games@agency.africa</a></li>
              <li><a href="#" className="text-[#6b7280] text-[14px] hover:text-[#128a43] hover:translate-x-1 inline-block transition-all">Mentions légales</a></li>
              <li>
                <a href="#" className="text-[#6b7280] text-[14px] hover:text-[#128a43] hover:translate-x-1 transition-all inline-flex items-center gap-1.5 group">
                  Protection des données (CNDP)
                  <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
              <li><a href="#" className="text-[#6b7280] text-[14px] hover:text-[#128a43] hover:translate-x-1 inline-block transition-all">Conditions d'utilisation</a></li>
            </ul>
          </StaggerItem>

        </StaggerContainer>

        {/* Bottom Section */}
        <FadeIn delay={0.4} direction="up" className="pt-8 border-t border-gray-100 flex flex-col gap-6">

          {/* Texts container */}
          <div className="w-full flex flex-col md:flex-row justify-between md:items-center text-[13px] text-[#6b7280] gap-4">
            <p>© 2025 Youcanwin. Tous droits réservés.</p>
            <p>
              Un service de <strong className="font-bold text-[#128a43]">Agency.Africa</strong> - games.agency.africa
            </p>
          </div>

          {/* Centered Badge */}
          <div className="flex justify-center w-full">
            <div className="inline-flex items-center gap-1.5 bg-[#f0fdf4] border border-[#dcfce7] text-[#128a43] font-bold text-[12px] px-4 py-2 rounded-md hover:bg-[#dcfce7] transition-colors cursor-default">
              <ShieldCheck size={14} strokeWidth={2.5} />
              Site conforme CNDP Maroc
            </div>
          </div>

        </FadeIn>

      </div>
    </footer>
  );
};

export default Footer;

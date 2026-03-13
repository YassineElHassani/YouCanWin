import React from 'react';
import { ChevronRight, Lightbulb } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './animations/FadeIn';

const Hero: React.FC = () => {
  return (
    <section id="accueil" className="bg-[#fcfdfd] overflow-hidden  pb-20 relative m-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="relative z-10 lg:pr-10">
          <FadeIn delay={0.1} direction="up">
            <h1 className="text-5xl lg:text-7xl font-bold text-[#111827] leading-[1.05] mb-6 tracking-tight">
              Transformez <br />
              chaque{' '}
              <span className="relative inline-block bg-linear-to-r from-[#16A34A] to-[#0B6B3A] bg-clip-text text-transparent">
                produit
                {/* Curved underline SVG */}
                <svg className="absolute -z-10 w-full -bottom-1 lg:-bottom-6 left-0" viewBox="0 0 100 9" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#16A34A" />
                      <stop offset="100%" stopColor="#0B6B3A" />
                    </linearGradient>
                  </defs>
                  <path d="M0,8 Q50,0 100,5" stroke="url(#heroGradient)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              </span><br />
              en expérience de <br />
              jeu
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2} direction="up">
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              YouCanWin connecte vos marques aux fans de football à travers des mécaniques de gamification innovantes. <strong className="font-bold text-gray-900">Codes QR, cartes digitales, défis et récompenses.</strong>
            </p>
          </FadeIn>
          
          <StaggerContainer delay={0.3} className="flex flex-row flex-wrap gap-8 lg:gap-14 mb-10">
            <StaggerItem>
              <div className="text-3xl lg:text-[40px] font-black text-[#128a43] leading-none mb-1">500K+</div>
              <div className="text-xs text-gray-500 font-semibold tracking-wide">Interactions/mois</div>
            </StaggerItem>
            <StaggerItem>
              <div className="text-3xl lg:text-[40px] font-black text-[#d8232a] leading-none mb-1">50+</div>
              <div className="text-xs text-gray-500 font-semibold tracking-wide">Marques actives</div>
            </StaggerItem>
            <StaggerItem>
              <div className="text-3xl lg:text-[40px] font-black text-[#128a43] leading-none mb-1">x3.5</div>
              <div className="text-xs text-gray-500 font-semibold tracking-wide">ROI moyen</div>
            </StaggerItem>
          </StaggerContainer>
          
          <FadeIn delay={0.5} direction="up" className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#offres" className="bg-linear-to-r from-[#16A34A] to-[#0B6B3A] text-white font-medium flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg hover:opacity-90 transition shadow-lg shadow-green-200/50 hover:-translate-y-1 transform duration-300">
              Voir la démo
              <ChevronRight size={18} className="mt-0.5" />
            </a>
            <a href="#comment-ca-marche" className="bg-white border border-gray-200 text-gray-700 font-medium flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg hover:bg-gray-50 transition shadow-sm hover:-translate-y-1 transform duration-300">
              <Lightbulb size={18} className="text-gray-500" />
              Comment ça marche
            </a>
          </FadeIn>
          
          {/* Partners line */}
          <FadeIn delay={0.6} direction="up" className="pt-8 border-t border-gray-200 max-w-[450px]">
            <h3 className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
              Ils nous font confiance
            </h3>
            <div className="flex flex-wrap gap-4 sm:gap-7 text-gray-400 font-semibold text-sm">
              <span className="hover:text-gray-600 transition-colors cursor-pointer">Maroc Telecom</span>
              <span className="hover:text-gray-600 transition-colors cursor-pointer">Inwi</span>
              <span className="hover:text-gray-600 transition-colors cursor-pointer">Orange</span>
              <span className="hover:text-gray-600 transition-colors cursor-pointer">Carrefour</span>
            </div>
          </FadeIn>
        </div>

        {/* Right Content - Phone Mockups */}
        <div className="relative mt-12 lg:mt-0 flex justify-center lg:justify-end">
          <FadeIn delay={0.3} direction="none" className="relative w-full max-w-[500px]">
            {/* Top Right Badge - "Scan QR Code" */}
            <FadeIn delay={0.7} direction="down" className="absolute -right-10 sm:-right-20 w-40 sm:w-[220px] z-20">
              <img 
                src="/scanQrIcon.png" 
                alt="Scan QR Code" 
                className="w-full object-contain hover:rotate-3 transition duration-300"
              />
            </FadeIn>
            
            {/* Main Phone Interface */}
            <FadeIn delay={0.4} direction="up" className="relative z-10 w-full hover:-translate-y-2 transition duration-500">
              <img 
                src="/rightHeroSec.png" 
                alt="YouCanWin App Interface" 
                className="w-full object-contain"
              />
            </FadeIn>
            
            {/* Bottom Left Badge - "Récompense" */}
            <FadeIn delay={0.8} direction="up" className="absolute -bottom-6 -left-10 sm:-left-16 w-40 sm:w-[220px] z-20">
              <img 
                src="/recompenseIcon.png" 
                alt="Récompense" 
                className="w-full object-contain hover:-rotate-3 transition duration-300"
              />
            </FadeIn>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Hero;

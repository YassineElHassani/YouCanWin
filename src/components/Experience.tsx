import React from 'react';
import { Zap, Heart, Share2 } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './animations/FadeIn';

const Experience: React.FC = () => {
  return (
    <section className="bg-linear-to-br from-[#159a4c] to-[#0f7639] py-24 pb-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <FadeIn delay={0.1} direction="up" className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white mb-5 tracking-tight">
            Transformez vos ventes en expérience mémorable
          </h2>
          <p className="text-green-50 text-[17px] leading-relaxed max-w-2xl mx-auto">
            YouCanWin offre à vos clients plus qu'un produit : une expérience interactive <br className="hidden sm:block" /> complète autour du football
          </p>
        </FadeIn>

        {/* Cards Grid */}
        <StaggerContainer delay={0.3} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <StaggerItem className="bg-white/10 hover:bg-white/15 cursor-pointer transition-all duration-300 rounded-[24px] p-8 sm:p-10 text-center flex flex-col items-center hover:-translate-y-2">
            <div className="w-[60px] h-[60px] bg-white/20 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Zap className="text-white" size={28} strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Engagement immédiat
            </h3>
            <p className="text-green-50 text-[15px] leading-relaxed">
              Chaque produit devient une opportunité de jeu
            </p>
          </StaggerItem>

          {/* Card 2 */}
          <StaggerItem className="bg-white/10 hover:bg-white/15 cursor-pointer transition-all duration-300 rounded-[24px] p-8 sm:p-10 text-center flex flex-col items-center hover:-translate-y-2">
            <div className="w-[60px] h-[60px] bg-white/20 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Heart className="text-white" size={28} strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Fidélisation naturelle
            </h3>
            <p className="text-green-50 text-[15px] leading-relaxed">
              Les clients reviennent pour compléter leur collection
            </p>
          </StaggerItem>

          {/* Card 3 */}
          <StaggerItem className="bg-white/10 hover:bg-white/15 cursor-pointer transition-all duration-300 rounded-[24px] p-8 sm:p-10 text-center flex flex-col items-center hover:-translate-y-2">
            <div className="w-[60px] h-[60px] bg-white/20 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Share2 className="text-white" size={28} strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Viralité organique
            </h3>
            <p className="text-[#16A34A] text-[15px] leading-relaxed">
              Les fans partagent et échangent entre eux
            </p>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Experience;

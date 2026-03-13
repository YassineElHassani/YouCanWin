import React from 'react';
import { CheckCircle2, Smartphone, Layers, Gift, BarChart3, Calendar } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './animations/FadeIn';

const Features: React.FC = () => {
  return (
    <section id="apropos" className="py-20 bg-linear-to-b from-white to-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-40 items-center">
        {/* Left Image */}
        <FadeIn delay={0.2} direction="right" className="flex justify-center lg:justify-end order-2 lg:order-1">
          <img 
            src="/hero-ball.png" 
            alt="Pied sur ballon de football" 
            className="rounded-[28px] shadow-2xl w-full max-w-[480px] h-[650px] object-cover hover:scale-[1.02] transition-transform duration-500"
          />
        </FadeIn>

        {/* Right Content */}
        <div className="order-1 lg:order-2">
          {/* Top Badge */}
          <FadeIn delay={0.1} direction="up" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#dcfce7] text-[#128a43] text-[13px] font-semibold mb-6">
            <CheckCircle2 size={16} className="text-[#128a43]" />
            Solution complète
          </FadeIn>
          
          <FadeIn delay={0.2} direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111827] mb-6 leading-tight tracking-tight">
              Le terrain de jeu digital de votre marque
            </h2>
            
            <p className="text-gray-600 text-[17px] mb-10 leading-relaxed max-w-lg">
              YouCanWin transforme vos produits en expériences interactives.
              Chaque achat devient une opportunité d'engagement avec vos consommateurs.
            </p>
          </FadeIn>
          
          <StaggerContainer delay={0.4} className="space-y-6 mb-10">
            {/* Feature 1 */}
            <StaggerItem className="flex items-start gap-5 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] text-[#128a43] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-[#128a43] group-hover:text-white transition-all duration-300">
                <Smartphone size={24} strokeWidth={2} />
              </div>
              <div>
                <h4 className="font-bold text-[#111827] text-[17px] mb-0.5 group-hover:text-[#128a43] transition-colors">Activation instantanée</h4>
                <p className="text-gray-500 text-[15px]">QR codes uniques sur chaque produit</p>
              </div>
            </StaggerItem>
            
            {/* Feature 2 */}
            <StaggerItem className="flex items-start gap-5 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] text-[#128a43] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-[#128a43] group-hover:text-white transition-all duration-300">
                <Layers size={24} strokeWidth={2} />
              </div>
              <div>
                <h4 className="font-bold text-[#111827] text-[17px] mb-0.5 group-hover:text-[#128a43] transition-colors">Collection digitale</h4>
                <p className="text-gray-500 text-[15px]">Cartes de joueurs, raretés, échanges</p>
              </div>
            </StaggerItem>
            
            {/* Feature 3 */}
            <StaggerItem className="flex items-start gap-5 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] text-[#128a43] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-[#128a43] group-hover:text-white transition-all duration-300">
                <Gift size={24} strokeWidth={2} />
              </div>
              <div>
                <h4 className="font-bold text-[#111827] text-[17px] mb-0.5 group-hover:text-[#128a43] transition-colors">Récompenses exclusives</h4>
                <p className="text-gray-500 text-[15px]">Tirages au sort, lots partenaires, expériences VIP</p>
              </div>
            </StaggerItem>
            
            {/* Feature 4 */}
            <StaggerItem className="flex items-start gap-5 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] text-[#128a43] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-[#128a43] group-hover:text-white transition-all duration-300">
                <BarChart3 size={24} strokeWidth={2} />
              </div>
              <div>
                <h4 className="font-bold text-[#111827] text-[17px] mb-0.5 group-hover:text-[#128a43] transition-colors">Analytics avancés</h4>
                <p className="text-gray-500 text-[15px]">Dashboard temps réel, insights consommateurs</p>
              </div>
            </StaggerItem>
          </StaggerContainer>
          
          <FadeIn delay={0.6} direction="up">
            <a href="#contact" className="w-fit bg-[#d8232a] text-white font-medium py-3.5 px-8 rounded-lg hover:bg-red-700 transition-all flex items-center justify-center gap-2.5 text-[15px] shadow-sm hover:shadow-red-200/50 hover:-translate-y-1 transform duration-300">
              Planifier une démo
              <Calendar size={18} />
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Features;

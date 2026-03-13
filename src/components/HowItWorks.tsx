import React from 'react';
import { ShoppingCart, QrCode, Archive, Puzzle, Gift } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './animations/FadeIn';

const steps = [
  {
    id: 1,
    icon: <ShoppingCart size={32} className="text-[#128a43]" strokeWidth={1.5} />,
    title: "Achat produit",
    desc: "Le client achète votre produit en magasin",
    theme: "green",
  },
  {
    id: 2,
    icon: <QrCode size={32} className="text-[#128a43]" strokeWidth={1.5} />,
    title: "Scan QR Code",
    desc: "Il scanne le code sur l'emballage",
    theme: "green",
  },
  {
    id: 3,
    icon: <Archive size={32} className="text-[#128a43]" strokeWidth={1.5} />,
    title: "Déblocage carte",
    desc: "Une carte digitale est débloquée",
    theme: "green",
  },
  {
    id: 4,
    icon: <Puzzle size={32} className="text-[#d8232a]" strokeWidth={1.5} />,
    title: "Collection",
    desc: "Il complète sa collection",
    theme: "red",
  },
  {
    id: 5,
    icon: <Gift size={32} className="text-[#d8232a]" strokeWidth={1.5} />,
    title: "Récompenses",
    desc: "Participe aux tirages",
    theme: "red",
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="comment-ca-marche" className="bg-white py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header section */}
        <FadeIn delay={0.1} direction="up" className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#111827] mb-4 tracking-tight">
            Un parcours client simple et engageant
          </h2>
          <p className="text-[#6b7280] text-lg font-medium">
            De l'achat du produit à la récompense, en 5 étapes
          </p>
        </FadeIn>
        
        {/* Steps Grid */}
        <StaggerContainer delay={0.3} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6 relative justify-items-center">
          
          {steps.map((step) => {
            const isGreen = step.theme === 'green';
            return (
              <StaggerItem key={step.id} className="flex flex-col items-center text-center max-w-[220px]">
                
                {/* Icon Container with Badge */}
                <div className="relative mb-6 group cursor-pointer">
                  <div className={`w-[88px] h-[88px] bg-white rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-lg shadow-sm border-2 ${
                    isGreen ? 'border-[#bbf7d0] shadow-green-100/50 group-hover:border-[#128a43]' : 'border-[#fecaca] shadow-red-100/50 group-hover:border-[#d8232a]'
                  }`}>
                    {step.icon}
                  </div>
                  
                  {/* Floating Number Badge */}
                  <div className={`absolute -top-3 -right-3 w-[26px] h-[26px] rounded-full text-white text-xs font-bold flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110 ${
                    isGreen ? 'bg-[#128a43]' : 'bg-[#d8232a]'
                  }`}>
                    {step.id}
                  </div>
                </div>
                
                {/* Text Context */}
                <h3 className="text-[17px] font-bold text-[#111827] mb-2 leading-tight">
                  {step.title}
                </h3>
                <p className="text-[14px] text-gray-500 leading-snug">
                  {step.desc}
                </p>
                
              </StaggerItem>
            );
          })}
          
        </StaggerContainer>
        
      </div>
    </section>
  );
};

export default HowItWorks;

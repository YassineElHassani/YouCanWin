import React from 'react';
import { Zap, TrendingUp, Globe, Check } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './animations/FadeIn';

const Pricing: React.FC = () => {
  return (
    <section id="offres" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <FadeIn delay={0.1} direction="up" className="text-center mb-16 lg:mb-24">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111827] mb-4 tracking-tight">
            Des formules adaptées à votre échelle
          </h2>
          <p className="text-[#6b7280] text-[17px] font-medium">
            Choisissez la solution qui correspond à vos besoins et votre ambition
          </p>
        </FadeIn>

        {/* Pricing Cards */}
        <StaggerContainer delay={0.3} className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-start">

          {/* Starter Card */}
          <StaggerItem className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] h-full flex flex-col hover:-translate-y-2 transition duration-500 hover:shadow-xl hover:border-[#bbf7d0]">
            <div className="w-12 h-12 bg-[#f0fdf4] rounded-xl flex items-center justify-center mb-6">
              <Zap size={24} className="text-[#128a43]" strokeWidth={2} />
            </div>
            <h3 className="text-[22px] font-bold text-[#111827] mb-1">Starter</h3>
            <p className="text-[#128a43] text-[15px] font-semibold mb-6">Campagne locale</p>
            <p className="text-[#6b7280] text-[15px] mb-8">Idéal pour tester sur un marché</p>

            <p className="text-[#9ca3af] text-[13px] pb-6 border-b border-gray-100 mb-6 font-medium">
              Tarification sur mesure selon vos volumes
            </p>

            <ul className="space-y-4 mb-10 grow">
              {['Jusqu’à 1 000 utilisateurs', 'Jusqu’à 10K QR codes', '1 pays / région', 'Album standard (équipe nationale)', 'Hébergement Cloud sécurisé', 'Backoffice simplifié', 'Support par email', '1 marque'].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check size={18} className="text-[#128a43] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-[#4b5563] text-[15px]">{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="w-full bg-white border border-gray-200 text-[#374151] font-bold py-3.5 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition shadow-sm text-[15px] text-center inline-block">
              Demander un devis
            </a>
          </StaggerItem>

          {/* Scale Card (Popular) */}
          <StaggerItem className="bg-white rounded-3xl p-8 border-2 border-[#fecaca] shadow-[0_10px_40px_-10px_rgba(216,35,42,0.15)] relative h-full flex flex-col scale-100 lg:scale-[1.03] z-10 hover:-translate-y-2 transition duration-500 hover:shadow-2xl">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#d8232a] text-white text-[12px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm animate-pulse">
              Populaire
            </div>
            <div className="w-12 h-12 bg-[#fff1f2] rounded-xl flex items-center justify-center mb-6 mt-2">
              <TrendingUp size={24} className="text-[#d8232a]" strokeWidth={2} />
            </div>
            <h3 className="text-[22px] font-bold text-[#111827] mb-1">Scale</h3>
            <p className="text-[#128a43] text-[15px] font-semibold mb-6">Expansion nationale</p>
            <p className="text-[#6b7280] text-[15px] mb-8">Pour des campagnes d'envergure</p>

            <p className="text-[#9ca3af] text-[13px] pb-6 border-b border-gray-100 mb-6 font-medium">
              Tarification sur mesure selon vos volumes
            </p>

            <ul className="space-y-4 mb-10 grow">
              {['Jusqu’à 50 000 utilisateurs', 'QR codes illimités', 'Multi-pays (jusqu’à 5)', 'Album complet (toutes les équipes)', 'Cloud ou On-Premise', 'Backoffice avancé avec analytics', 'Support prioritaire 24/7', 'Jusqu’à 3 marques', 'API REST disponible'].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check size={18} className="text-[#d8232a] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-[#4b5563] text-[15px]">{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="w-full bg-[#d8232a] text-white font-bold py-3.5 rounded-xl hover:bg-red-700 transition shadow-md text-[15px] text-center inline-block">
              Planifier une démo
            </a>
          </StaggerItem>

          {/* Enterprise Card */}
          <StaggerItem className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] h-full flex flex-col hover:-translate-y-2 transition duration-500 hover:shadow-xl hover:border-[#bbf7d0]">
            <div className="w-12 h-12 bg-[#f0fdf4] rounded-xl flex items-center justify-center mb-6">
              <Globe size={24} className="text-[#128a43]" strokeWidth={2} />
            </div>
            <h3 className="text-[22px] font-bold text-[#111827] mb-1">Enterprise</h3>
            <p className="text-[#128a43] text-[15px] font-semibold mb-6">Solution globale</p>
            <p className="text-[#6b7280] text-[15px] mb-8">Pour les groupes internationaux</p>

            <p className="text-[#9ca3af] text-[13px] pb-6 border-b border-gray-100 mb-6 font-medium">
              Tarification sur mesure selon vos volumes
            </p>

            <ul className="space-y-4 mb-10 grow">
              {['Utilisateurs illimités', 'QR codes illimités', 'Déploiement mondial', 'Albums personnalisés par région', 'Infrastructure dédiée (On-Premise)', 'Multi-marques illimité', 'Développements sur-mesure', 'Account manager dédié', 'SLA garanti 99.9%', 'Formation et onboarding complet'].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check size={18} className="text-[#128a43] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-[#4b5563] text-[15px]">{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="w-full bg-white border border-gray-200 text-[#374151] font-bold py-3.5 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition shadow-sm text-[15px] text-center inline-block">
              Contactez-nous
            </a>
          </StaggerItem>

        </StaggerContainer>
      </div>
    </section>
  );
};

export default Pricing;

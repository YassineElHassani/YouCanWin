import React from 'react';
import { 
  Settings, 
  QrCode, 
  Users, 
  SlidersHorizontal, 
  BarChart3, 
  Gift, 
  Bell, 
  CloudDownload, 
  Layers,
  ChevronRight
} from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './animations/FadeIn';

const features = [
  {
    icon: <QrCode size={22} className="text-[#128a43]" />,
    title: "Générateur QR Codes",
    desc: "Créez et téléchargez vos QR codes uniques en masse",
  },
  {
    icon: <Users size={22} className="text-[#128a43]" />,
    title: "CRM Participants",
    desc: "Collectez et gérez vos participants avec segmentation avancée",
  },
  {
    icon: <SlidersHorizontal size={22} className="text-[#128a43]" />,
    title: "Configuration jeux",
    desc: "Paramétrez entièrement vos jeux : règles, lots, durée, visuels",
  },
  {
    icon: <BarChart3 size={22} className="text-[#128a43]" />,
    title: "Analytics temps réel",
    desc: "Suivez vos KPIs : scans, conversions, engagement, ROI",
  },
  {
    icon: <Gift size={22} className="text-[#128a43]" />,
    title: "Gestion des lots",
    desc: "Définissez vos récompenses et gérez les tirages au sort",
  },
  {
    icon: <Bell size={22} className="text-[#128a43]" />,
    title: "Notifications",
    desc: "Envoyez des push, emails et SMS à vos participants",
  },
  {
    icon: <CloudDownload size={22} className="text-[#128a43]" />,
    title: "Export données",
    desc: "Téléchargez vos données en CSV, Excel ou via API",
  },
  {
    icon: <Layers size={22} className="text-[#128a43]" />,
    title: "Multi-campagnes",
    desc: "Gérez plusieurs campagnes simultanément",
  }
];

const Backoffice: React.FC = () => {
  return (
    <section id="album" className="bg-linear-to-b from-white to-gray-100 py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <FadeIn delay={0.1} direction="up" className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#dcfce7] text-[#128a43] text-[13px] font-bold mb-6">
            <Settings size={16} strokeWidth={2.5} />
            Backoffice tout-en-un
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111827] mb-5 tracking-tight">
            Gérez tout depuis une interface unique
          </h2>
          <p className="text-[#6b7280] text-[17px] leading-relaxed max-w-2xl mx-auto font-medium">
            Notre backoffice intuitif vous permet de créer, configurer et piloter vos campagnes en toute autonomie
          </p>
        </FadeIn>

        {/* Feature Cards Grid */}
        <StaggerContainer delay={0.3} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <StaggerItem 
              key={index} 
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
            >
              <div className="w-12 h-12 bg-[#f0fdf4] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#128a43] transition-colors duration-300">
                {React.cloneElement(feature.icon, { className: 'text-[#128a43] group-hover:text-white transition-colors duration-300' })}
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-3 leading-snug">
                {feature.title}
              </h3>
              <p className="text-[#6b7280] text-[14px] leading-relaxed">
                {feature.desc}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA Button */}
        <FadeIn delay={0.6} direction="up" className="text-center">
          <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-[#128a43] text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-green-700 transition-all shadow-sm border border-transparent text-[15px] hover:-translate-y-1 duration-300">
            Demander un accès au backoffice
            <ChevronRight size={18} className="mt-px" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

export default Backoffice;

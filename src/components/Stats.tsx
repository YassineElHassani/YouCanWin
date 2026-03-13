import React from 'react';
import { Users, QrCode, Globe, Archive, Cloud } from 'lucide-react';
import { StaggerContainer, StaggerItem } from './animations/FadeIn';

const statsData = [
  {
    icon: <Users size={24} className="text-[#128a43]" strokeWidth={2} />,
    title: "Utilisateurs",
    desc: "De 1K à illimité",
  },
  {
    icon: <QrCode size={24} className="text-[#128a43]" strokeWidth={2} />,
    title: "QR Codes",
    desc: "Volume adapté",
  },
  {
    icon: <Globe size={24} className="text-[#128a43]" strokeWidth={2} />,
    title: "Couverture",
    desc: "Local à mondial",
  },
  {
    icon: <Archive size={24} className="text-[#128a43]" strokeWidth={2} />,
    title: "Albums",
    desc: "Standard ou custom",
  },
  {
    icon: <Cloud size={24} className="text-[#128a43]" strokeWidth={2} />,
    title: "Infrastructure",
    desc: "Cloud ou On-Premise",
  }
];

const Stats: React.FC = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <StaggerContainer delay={0.2} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 justify-items-center text-center">
          {statsData.map((stat, index) => (
            <StaggerItem key={index} className="flex flex-col items-center group cursor-pointer hover:-translate-y-1 transition duration-300">
              <div className="w-[60px] h-[60px] bg-[#f0fdf4] rounded-[14px] flex items-center justify-center mb-5 group-hover:bg-[#128a43] transition-colors duration-300">
                {React.cloneElement(stat.icon, { className: 'text-[#128a43] group-hover:text-white transition-colors duration-300', strokeWidth: 2 })}
              </div>
              <h3 className="text-[16px] font-bold text-[#111827] mb-1 leading-tight group-hover:text-[#128a43] transition-colors">
                {stat.title}
              </h3>
              <p className="text-[14px] text-[#6b7280]">
                {stat.desc}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Stats;

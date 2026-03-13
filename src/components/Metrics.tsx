import React from 'react';
import { TrendingUp, Users, Star, LifeBuoy } from 'lucide-react';
import { StaggerContainer, StaggerItem } from './animations/FadeIn';

const metricsData = [
  {
    icon: <TrendingUp size={28} className="text-[#128a43]" strokeWidth={2} />,
    value: "500K+",
    label: "Interactions mensuelles",
  },
  {
    icon: <Users size={28} className="text-[#128a43]" strokeWidth={2} />,
    value: "50+",
    label: "Marques partenaires",
  },
  {
    icon: <Star size={28} className="text-[#128a43]" strokeWidth={2} />,
    value: "98%",
    label: "Taux de satisfaction",
  },
  {
    icon: <LifeBuoy size={28} className="text-[#128a43]" strokeWidth={2} />,
    value: "24/7",
    label: "Support technique",
  }
];

const Metrics: React.FC = () => {
  return (
    <section className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <StaggerContainer delay={0.2} className="grid grid-cols-2 lg:grid-cols-4 gap-10 justify-items-center text-center">
          {metricsData.map((metric, index) => (
            <StaggerItem key={index} className="flex flex-col items-center group cursor-pointer hover:-translate-y-1 transition duration-300">
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {metric.icon}
              </div>
              <h3 className="text-3xl sm:text-[34px] font-bold text-[#111827] mb-2 leading-none group-hover:text-[#128a43] transition-colors">
                {metric.value}
              </h3>
              <p className="text-[14px] font-medium text-[#6b7280]">
                {metric.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Metrics;

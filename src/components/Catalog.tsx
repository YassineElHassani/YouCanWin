import React from 'react';
import { ChevronRight } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './animations/FadeIn';

const gamesItems = [
  {
    image: "/image1.png",
    title: "Album Digital 2025",
    desc: "Collection de cartes avec échanges et défis.",
    link: "#",
    badge: { text: "STAR", color: "bg-[#128a43]", textColor: "text-white" },
    cta: "Découvrir"
  },
  {
    image: "/image2.png",
    title: "Quiz Football",
    desc: "Questions sur l'actualité et l'histoire du foot.",
    link: "#",
    badge: { text: "BIENTÔT", color: "bg-[#374151]", textColor: "text-white" }
  },
  {
    image: "/image3.png",
    title: "Tombola digitale",
    desc: "Tirages au sort avec lots sponsorisés.",
    link: "#"
  },
  {
    image: "/image4.png",
    title: "Pronostics",
    desc: "Prédictions de matchs et classements.",
    link: "#"
  }
];

const Catalog: React.FC = () => {
  return (
    <section id="jeux" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header Section */}
        <FadeIn delay={0.1} direction="up" className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111827] mb-4 tracking-tight">
            Catalogue de jeux
          </h2>
          <p className="text-[#6b7280] text-[17px] font-medium">
            Des mécaniques éprouvées pour engager vos audiences
          </p>
        </FadeIn>

        {/* Cards Grid */}
        <StaggerContainer delay={0.3} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 justify-items-center">
          {gamesItems.map((game, index) => (
            <StaggerItem
              key={index}
              className="bg-white w-full rounded-2xl overflow-hidden border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group cursor-pointer"
            >
              {/* Image Container */}
              <div className="h-[200px] w-full relative overflow-hidden">
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Badge Overlay */}
                {game.badge && (
                  <div className={`absolute top-0 right-0 ${game.badge.color} ${game.badge.textColor} text-[11px] font-bold px-3 py-1.5 rounded-bl-[14px] uppercase tracking-wider shadow-sm`}>
                    {game.badge.text}
                  </div>
                )}
              </div>

              {/* Card Content body */}
              <div className="p-6 sm:p-7 flex flex-col grow text-left">
                <h3 className="text-[18px] font-bold text-[#111827] mb-2 leading-snug group-hover:text-[#128a43] transition-colors">
                  {game.title}
                </h3>
                <p className="text-[#6b7280] text-[14px] font-medium leading-relaxed mb-4">
                  {game.desc}
                </p>

                <div className="mt-auto">
                  {game.cta ? (
                    <a href={game.link} className="inline-flex items-center text-[#128a43] text-[14px] font-bold hover:text-green-800 transition-colors uppercase tracking-wide gap-1 group/cta">
                      {game.cta}
                      <ChevronRight size={16} strokeWidth={2.5} className="group-hover/cta:translate-x-1 transition-transform" />
                    </a>
                  ) : (
                    <div className="h-6"></div> /* Placeholder for alignment */
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
};

export default Catalog;

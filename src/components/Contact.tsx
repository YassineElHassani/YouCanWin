import React from 'react';
import { Calendar, Mail } from 'lucide-react';
import { FadeIn } from './animations/FadeIn';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-[#d8232a] py-20 lg:py-24 relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-red-600 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <FadeIn delay={0.1} direction="up">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white mb-4 tracking-tight">
            Prêt à transformer votre marketing ?
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} direction="up">
          <p className="text-red-50 text-[17px] sm:text-lg mb-12 font-medium">
            Rejoignez les marques qui engagent leurs fans avec YouCanWin
          </p>
        </FadeIn>

        <FadeIn delay={0.4} direction="up" className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-5">
          {/* Primary Button */}
          <button className="bg-white text-[#d8232a] font-bold py-3.5 px-8 flex items-center justify-center gap-2.5 rounded-lg hover:bg-gray-50 hover:shadow-xl hover:-translate-y-1 transition duration-300 text-[15px]">
            <Calendar size={18} strokeWidth={2.5} />
            Planifier une démo gratuite
          </button>

          {/* Secondary Button */}
          <button className="bg-transparent border border-white/40 text-white font-bold py-3.5 px-8 flex items-center justify-center gap-2.5 rounded-lg hover:bg-white/10 hover:border-white transition duration-300 text-[15px]">
            <Mail size={18} strokeWidth={2.5} />
            Nous contacter
          </button>
        </FadeIn>

      </div>
    </section>
  );
};

export default Contact;

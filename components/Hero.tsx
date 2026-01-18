
import React from 'react';
import { SITE_CONFIG } from '../config';

interface HeroProps {
  onLoanClick?: (loanTitle: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onLoanClick }) => {
  return (
    <section className="bg-[#FDFBF7] py-12 px-4">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Main Hero Image */}
        <div className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl mb-12">
          <img 
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80" 
            alt="Happy people together" 
            className="w-full h-auto object-cover md:h-[450px]"
          />
        </div>

        {/* Hero Content */}
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D2926] leading-tight mb-8">
            Empowering Your Dreams.<br />
            {SITE_CONFIG.brandName} for Every Need
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {SITE_CONFIG.loans.slice(0, 3).map((loan) => (
              <button 
                key={loan.id} 
                onClick={() => onLoanClick?.(loan.title)}
                className="px-8 py-3 brand-bg-primary text-white rounded-full text-lg font-medium shadow-lg hover:opacity-90 transform hover:scale-105 transition-all"
              >
                {loan.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

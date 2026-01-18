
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
        <div className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80" 
            alt="Happy people together" 
            className="w-full h-auto object-cover md:h-[450px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;

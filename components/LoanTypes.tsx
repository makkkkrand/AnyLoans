
import React from 'react';
import { Home, Briefcase, User, GraduationCap, Car, HeartPulse } from 'lucide-react';
import { SITE_CONFIG } from '../config';

interface LoanTypesProps {
  onApplyClick: (loanTitle: string) => void;
}

const iconMap: Record<string, React.ReactElement> = {
  personal: <User />,
  home: <Home />,
  business: <Briefcase />,
  education: <GraduationCap />,
  auto: <Car />,
  medical: <HeartPulse />
};

const LoanTypes: React.FC<LoanTypesProps> = ({ onApplyClick }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-[#2D2926] mb-12">Our Loan Offerings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SITE_CONFIG.loans.map((loan, idx) => (
            <div 
              key={idx} 
              onClick={() => onApplyClick(loan.title)}
              className="p-8 border border-gray-100 rounded-3xl bg-[#FDFBF7] hover:shadow-xl transition-all group cursor-pointer"
            >
              <div className="w-14 h-14 brand-bg-primary text-white flex items-center justify-center rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                {React.cloneElement((iconMap[loan.id] || <Briefcase />) as React.ReactElement<any>, { size: 28 })}
              </div>
              <h3 className="text-2xl font-bold text-[#2D2926] mb-2">{loan.title}</h3>
              <p className="text-gray-500 mb-6">{loan.desc}</p>
              <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                <span className="brand-primary font-semibold">{loan.rate}</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onApplyClick(loan.title);
                  }}
                  className="text-sm font-bold uppercase tracking-wider brand-primary hover:underline"
                >
                  Apply Now &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoanTypes;
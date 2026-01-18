
import React from 'react';
import { SITE_CONFIG } from '../config';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    'Home', 
    'Loan Types', 
    'Apply', 
    'EMI Calc',
    'Testimonials', 
    'FAQ',
    'Contact', 
    'Admin'
  ];

  return (
    <header className="pt-8 pb-4 bg-[#FDFBF7] sticky top-0 z-40 shadow-sm border-b border-gray-50">
      <div className="flex flex-col items-center">
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center space-x-2">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="brand-primary">
              <path d="M20 5C11.7157 5 5 11.7157 5 20C5 28.2843 11.7157 35 20 35C28.2843 35 35 28.2843 35 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M15 15C15 15 18 12 20 12C22 12 25 15 25 20C25 25 22 28 20 28C18 28 15 25 15 25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20 8V12M20 28V32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight text-[#2D2926] uppercase">{SITE_CONFIG.brandName}</h1>
              <p className="text-sm brand-primary font-medium italic">— {SITE_CONFIG.tagline} —</p>
            </div>
          </div>
        </div>

        <nav className="flex space-x-6 md:space-x-10 pt-4 w-full justify-center px-4 overflow-x-auto whitespace-nowrap bg-[#FDFBF7]/80 backdrop-blur-sm custom-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm md:text-base font-semibold transition-all relative pb-2 ${
                activeTab === tab 
                ? 'text-[#2D2926]' 
                : 'text-gray-500 hover:text-brand-primary'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-[3px] brand-bg-primary rounded-full"></span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;


import React from 'react';
import { SITE_CONFIG } from '../config';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FDFBF7] py-8 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-500 font-medium space-y-4 md:space-y-0">
        <div className="flex space-x-6">
          <span className="hover:text-brand-primary cursor-pointer">{SITE_CONFIG.location}</span>
          <span className="hover:text-brand-primary cursor-pointer">{SITE_CONFIG.regulation}</span>
          <span className="hover:text-brand-primary cursor-pointer">{SITE_CONFIG.customerCount} Happy Customers</span>
        </div>
        <div className="flex space-x-6">
          <button className="hover:text-brand-primary transition-colors">Privacy Policy</button>
          <button className="hover:text-brand-primary transition-colors">Terms & Conditions</button>
        </div>
      </div>
      <div className="text-center mt-6 text-[10px] uppercase tracking-widest text-gray-400">
        © {new Date().getFullYear()} {SITE_CONFIG.brandName} Financial Services Ltd. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
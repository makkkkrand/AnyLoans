
import React from 'react';
import { Smartphone, Monitor, Globe, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config';

const AppDownloads: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2D2926] mb-4">{SITE_CONFIG.brandName} Everywhere</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Access your financial dashboard seamlessly across all your devices. Install our lightweight app for a faster experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Android */}
          <div className="p-10 bg-[#FDFBF7] rounded-3xl border border-gray-100 flex flex-col items-center text-center group hover:border-brand-primary transition-all">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Smartphone size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Android App</h3>
            <p className="text-gray-500 mb-8 text-sm">Optimized for Android smartphones. Get real-time loan status alerts.</p>
            <button className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity">
              <Download size={18} />
              <span className="font-medium">Download APK</span>
            </button>
          </div>

          {/* Windows */}
          <div className="p-10 bg-[#FDFBF7] rounded-3xl border border-gray-100 flex flex-col items-center text-center group hover:border-brand-primary transition-all">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Monitor size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Windows App</h3>
            <p className="text-gray-500 mb-8 text-sm">Professional desktop experience for managing business loans and payroll.</p>
            <button className="flex items-center space-x-2 bg-[#0078D4] text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity">
              <Download size={18} />
              <span className="font-medium">Get for Windows</span>
            </button>
          </div>

          {/* Web */}
          <div className="p-10 bg-[#FDFBF7] rounded-3xl border border-gray-100 flex flex-col items-center text-center group hover:border-brand-primary transition-all">
            <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Globe size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Web Version</h3>
            <p className="text-gray-500 mb-8 text-sm">No installation required. Access your account from any browser worldwide.</p>
            <button className="flex items-center space-x-2 brand-bg-primary text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity">
              <Globe size={18} />
              <span className="font-medium">Open Web App</span>
            </button>
          </div>
        </div>

        <div className="mt-20 p-8 md:p-12 brand-bg-primary rounded-[2rem] text-white flex flex-col md:flex-row items-center justify-between">
          <div className="mb-8 md:mb-0">
            <h3 className="text-3xl font-bold mb-2">Ready to take off?</h3>
            <p className="opacity-80">Our multi-platform support ensures you never miss a milestone.</p>
          </div>
          <button className="bg-white brand-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl">
            Install {SITE_CONFIG.brandName} App Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default AppDownloads;
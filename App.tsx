
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Process from './components/Process';
import LoanTypes from './components/LoanTypes';
import AppDownloads from './components/AppDownloads';
import ChatAssistant from './components/ChatAssistant';
import Footer from './components/Footer';
import ApplicationForm from './components/ApplicationForm';
import AdminDashboard from './components/AdminDashboard';
import EMICalculator from './components/EMICalculator';
import FAQ from './components/FAQ';
import { SITE_CONFIG } from './config';
import { WifiOff, Star } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [selectedLoan, setSelectedLoan] = useState<string | undefined>();
  const [selectedAmount, setSelectedAmount] = useState<number | undefined>();
  const [formData, setFormData] = useState({ name: '', email: '', message: '', subject: 'Enquiry' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [testimonials, setTestimonials] = useState<any[]>([
    { name: "Rajesh Kumar", text: `${SITE_CONFIG.brandName} helped me get my small business running within a week. The process was incredibly smooth.`, role: "Business Owner", rating: 5 },
    { name: "Priya Singh", text: "The home loan rates were very competitive. Truly a support system for my family.", role: "Homeowner", rating: 5 }
  ]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Fetch dynamic testimonials on mount
    fetchTestimonials();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/testimonials`);
      const json = await response.json();
      if (json.success && json.data.length > 0) {
        setTestimonials(json.data);
      }
    } catch (e) {
      console.warn('Could not fetch testimonials, using defaults.');
    }
  };

  const handleApplyClick = (loanTitle: string, amount?: number) => {
    setSelectedLoan(loanTitle);
    setSelectedAmount(amount);
    setActiveTab('Apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const apiUrl = `${SITE_CONFIG.apiBaseUrl}/api/contact`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '', subject: 'Enquiry' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {!isOnline && (
        <div className="bg-red-600 text-white text-xs py-2 px-4 flex items-center justify-center space-x-2 sticky top-0 z-[60] animate-pulse">
          <WifiOff size={14} />
          <span className="font-bold uppercase tracking-widest">You are currently offline. Core features remain accessible.</span>
        </div>
      )}

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow">
        {activeTab === 'Home' && (
          <>
            <Hero onLoanClick={(loan) => handleApplyClick(loan)} />
            <Process />
            <AppDownloads />
          </>
        )}
        
        {activeTab === 'Loan Types' && (
          <LoanTypes onApplyClick={handleApplyClick} />
        )}
        
        {activeTab === 'Apply' && (
          <ApplicationForm 
            initialLoanType={selectedLoan} 
            initialAmount={selectedAmount}
            onSuccess={() => {
              setSelectedLoan(undefined);
              setSelectedAmount(undefined);
              setActiveTab('Home');
            }} 
          />
        )}

        {activeTab === 'EMI Calc' && (
          <EMICalculator onApply={(type, amount) => handleApplyClick(type, amount)} />
        )}
        {activeTab === 'FAQ' && <FAQ />}
        {activeTab === 'Admin' && <AdminDashboard />}
        {activeTab === 'Apps' && <AppDownloads />}
        
        {activeTab === 'Testimonials' && (
          <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4 text-center">
              <h2 className="text-4xl font-black mb-4 brand-primary brand-font">What Our Clients Say</h2>
              <p className="text-gray-500 mb-16 max-w-2xl mx-auto font-medium">Real stories from real people who achieved their financial goals with {SITE_CONFIG.brandName}.</p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                {testimonials.map((t, idx) => (
                  <div key={idx} className="p-8 border border-gray-100 rounded-[2rem] shadow-sm bg-[#FDFBF7] flex flex-col justify-between hover:shadow-xl hover:scale-[1.02] transition-all">
                    <div>
                      <div className="flex space-x-1 mb-6">
                        {[...Array(t.rating || 5)].map((_, i) => (
                          <Star key={i} size={14} className="fill-brand-primary text-brand-primary" />
                        ))}
                      </div>
                      <p className="text-gray-700 italic mb-6 text-lg leading-relaxed font-medium">"{t.text}"</p>
                    </div>
                    <div className="pt-6 border-t border-gray-200/50">
                      <div className="font-black text-[#2D2926] text-sm uppercase tracking-wider">{t.name}</div>
                      <div className="text-[10px] font-black text-brand-primary/60 uppercase tracking-widest mt-1">{t.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        
        {activeTab === 'Contact' && (
          <section className="py-20">
            <div className="max-w-xl mx-auto px-4 bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
              <h2 className="text-3xl font-bold mb-6 text-center brand-primary">Get In Touch</h2>
              
              {status === 'success' && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 text-center animate-pulse">
                  Thank you! Your inquiry has been saved. We will contact you shortly.
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-center">
                  Something went wrong. Please check your connection or try again later.
                </div>
              )}

              <form className="space-y-4" onSubmit={handleContactSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Type of Inquiry</label>
                  <select 
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <option value="Enquiry">General Enquiry</option>
                    <option value="Suggestion">Suggestion / Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary outline-none" 
                    placeholder="Your Name" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary outline-none" 
                    placeholder="you@example.com" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea 
                    rows={4} 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary outline-none" 
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  disabled={status === 'loading'}
                  className={`w-full brand-bg-primary text-white py-3 rounded-full font-medium transition-all flex items-center justify-center ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
                >
                  {status === 'loading' ? 'Processing...' : 'Send Message'}
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

      {activeTab !== 'Admin' && <ChatAssistant />}
      <Footer />
    </div>
  );
};

export default App;

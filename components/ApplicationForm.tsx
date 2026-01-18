
import React, { useState, useRef, useEffect } from 'react';
import { SITE_CONFIG } from '../config';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  User, 
  Mail, 
  CreditCard, 
  Wallet, 
  ShieldCheck,
  ChevronRight,
  Loader2,
  IndianRupee
} from 'lucide-react';

interface ApplicationFormProps {
  initialLoanType?: string;
  initialAmount?: number;
  onSuccess: () => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ initialLoanType = "Personal Loan", initialAmount, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    salary: '',
    requestedAmount: initialAmount?.toString() || '',
    pan: '',
    aadhar: '',
    loanType: initialLoanType
  });
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync if props change while component is mounted
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      loanType: initialLoanType,
      requestedAmount: initialAmount?.toString() || prev.requestedAmount
    }));
  }, [initialLoanType, initialAmount]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > 5 * 1024 * 1024) {
        setErrorMsg('File size must be less than 5MB');
        return;
      }
      setFile(selectedFile);
      setErrorMsg('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        submitData.append(key, value);
      });
      if (file) {
        submitData.append('document', file);
      }

      const apiUrl = `${SITE_CONFIG.apiBaseUrl}/api/apply`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: submitData,
      });

      const data = await response.json();
      if (response.ok) {
        setStatus('success');
        setTimeout(() => onSuccess(), 2500);
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Verification failed. Please check your details.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMsg('Network error. Our systems are currently busy.');
    }
  };

  const SectionHeader = ({ icon: Icon, title }: { icon: any, title: string }) => (
    <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-3">
      <div className="p-2 bg-brand-primary/5 rounded-lg text-brand-primary">
        <Icon size={18} />
      </div>
      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">{title}</h3>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto my-16 px-4">
      <div className="bg-white rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden">
        
        {/* Progress Header */}
        <div className="brand-bg-primary p-12 text-center text-white relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 brand-font">Secure Loan Request</h2>
          <p className="text-white/70 max-w-lg mx-auto font-medium text-sm md:text-base">
            Join {SITE_CONFIG.customerCount} users who chose a faster, digital-first way to borrow.
          </p>
        </div>

        <div className="p-8 md:p-16">
          {status === 'success' && (
            <div className="mb-12 p-8 bg-green-50 rounded-[2rem] border border-green-100 flex flex-col items-center text-center animate-in zoom-in-95 duration-500">
              <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mb-4 shadow-lg shadow-green-200">
                <CheckCircle size={32} />
              </div>
              <h4 className="text-xl font-bold text-green-800 mb-2">Request Successful</h4>
              <p className="text-green-600 text-sm font-medium">Your digital verification is now in progress. We'll update you shortly.</p>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-8 p-5 bg-red-50 rounded-2xl border border-red-100 flex items-center space-x-4 animate-in slide-in-from-top-4">
              <div className="bg-white p-2 rounded-xl text-red-500 shadow-sm"><AlertCircle size={20} /></div>
              <span className="text-sm font-bold text-red-600">{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-16">
            
            {/* Section 1: Personal Profile */}
            <section>
              <SectionHeader icon={User} title="Personal Profile" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block ml-1">Legal Name (As per PAN)</label>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brand-primary transition-colors" size={18} />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Malhotra"
                      className="w-full pl-14 pr-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm font-semibold text-gray-700"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block ml-1">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brand-primary transition-colors" size={18} />
                    <input
                      type="email"
                      required
                      placeholder="vikram@domain.com"
                      className="w-full pl-14 pr-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm font-semibold text-gray-700"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block ml-1">Applicant Age</label>
                  <input
                    type="number"
                    required
                    min="18"
                    placeholder="Min 18 Years"
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm font-semibold text-gray-700"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
                </div>
              </div>
            </section>

            {/* Section 2: Financial & Identity */}
            <section>
              <SectionHeader icon={Wallet} title="Verification & Financials" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2 p-6 bg-brand-primary/5 rounded-[2rem] border border-brand-primary/10">
                   <label className="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-2 block ml-1">Requested Loan Amount (Max ₹10 Cr)</label>
                   <div className="relative group">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-brand-primary text-xl">₹</span>
                    <input
                      type="number"
                      required
                      max="100000000"
                      placeholder="Enter amount (e.g. 5,00,000)"
                      className="w-full pl-12 pr-6 py-5 rounded-2xl border border-brand-primary/20 bg-white focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-xl font-black text-gray-800"
                      value={formData.requestedAmount}
                      onChange={(e) => setFormData({...formData, requestedAmount: e.target.value})}
                    />
                  </div>
                  <p className="text-[10px] text-brand-primary/60 font-bold mt-2 ml-1 uppercase tracking-tighter italic">Approval depends on net monthly income verification.</p>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block ml-1">Monthly Net Income (₹)</label>
                  <div className="relative group">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-gray-300 group-focus-within:text-brand-primary transition-colors">₹</span>
                    <input
                      type="number"
                      required
                      placeholder="Monthly In-hand"
                      className="w-full pl-12 pr-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm font-semibold text-gray-700"
                      value={formData.salary}
                      onChange={(e) => setFormData({...formData, salary: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block ml-1">Desired Loan Type</label>
                  <select
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm font-bold text-gray-700 bg-white appearance-none cursor-pointer"
                    value={formData.loanType}
                    onChange={(e) => setFormData({...formData, loanType: e.target.value})}
                  >
                    {SITE_CONFIG.loans.map(loan => (
                      <option key={loan.id} value={loan.title}>{loan.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block ml-1">PAN Number</label>
                  <div className="relative group">
                    <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brand-primary transition-colors" size={18} />
                    <input
                      type="text"
                      required
                      placeholder="ABCDE1234F"
                      className="w-full pl-14 pr-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm font-black uppercase tracking-widest text-gray-700"
                      value={formData.pan}
                      onChange={(e) => setFormData({...formData, pan: e.target.value.toUpperCase()})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block ml-1">Aadhar Card</label>
                  <div className="relative group">
                    <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brand-primary transition-colors" size={18} />
                    <input
                      type="text"
                      required
                      maxLength={12}
                      placeholder="12 Digit Identity"
                      className="w-full pl-14 pr-6 py-4 rounded-2xl border border-gray-200 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm font-semibold text-gray-700"
                      value={formData.aadhar}
                      onChange={(e) => setFormData({...formData, aadhar: e.target.value.replace(/\D/g, '')})}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: Identity Upload */}
            <section>
              <SectionHeader icon={Upload} title="Secure Document Vault" />
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`group relative border-2 border-dashed rounded-[2rem] p-12 transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden ${
                  file 
                  ? 'border-green-200 bg-green-50/20' 
                  : 'border-gray-100 bg-gray-50/50 hover:bg-white hover:border-brand-primary/30 hover:shadow-xl hover:shadow-brand-primary/5'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".pdf,image/*"
                  onChange={handleFileChange}
                />
                
                {file ? (
                  <div className="text-center animate-in zoom-in-95 duration-300">
                    <div className="w-20 h-20 bg-green-500 text-white rounded-3xl flex items-center justify-center mb-4 mx-auto shadow-lg shadow-green-100 rotate-3">
                      <FileText size={32} />
                    </div>
                    <p className="text-sm font-black text-gray-700 mb-1">{file.name}</p>
                    <p className="text-[10px] text-green-600 font-bold uppercase tracking-widest">Document Attached</p>
                    <button 
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setFile(null); }}
                      className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 hover:text-red-700 bg-white px-4 py-2 rounded-lg border border-red-50"
                    >
                      Clear Selection
                    </button>
                  </div>
                ) : (
                  <div className="text-center group-hover:scale-105 transition-transform duration-300">
                    <div className="w-20 h-20 bg-white text-brand-primary rounded-3xl shadow-sm border border-gray-50 flex items-center justify-center mb-6 mx-auto group-hover:shadow-lg transition-shadow">
                      <Upload size={32} />
                    </div>
                    <p className="text-lg font-bold text-gray-700 mb-2">Upload ID Document</p>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto font-medium">
                      Select a photo of your PAN or Aadhar. 
                      <span className="block mt-1 font-bold text-brand-primary/50 text-[10px] uppercase tracking-widest">PDF, JPG or PNG (Max 5MB)</span>
                    </p>
                  </div>
                )}
              </div>
            </section>

            <div className="pt-8">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full brand-bg-primary text-white py-6 rounded-2xl font-black text-lg hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all shadow-2xl shadow-brand-primary/20 uppercase tracking-[0.3em] flex items-center justify-center group"
              >
                {status === 'loading' ? (
                  <Loader2 className="animate-spin mr-3" />
                ) : (
                  <ShieldCheck className="mr-3 opacity-50 group-hover:opacity-100 transition-opacity" size={20} />
                )}
                {status === 'loading' ? 'Encrypting Data...' : 'Submit Application'}
                {status !== 'loading' && <ChevronRight className="ml-2 opacity-30 group-hover:translate-x-1 transition-all" size={20} />}
              </button>
              
              <div className="mt-8 flex items-center justify-center space-x-4 text-gray-400">
                <div className="flex items-center space-x-2">
                  <ShieldCheck size={14} className="text-green-500" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">256-bit SSL Encrypted</span>
                </div>
                <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={14} className="text-brand-primary" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">RBI Regulated</span>
                </div>
              </div>
            </div>

          </form>
        </div>
      </div>

      <div className="mt-12 text-center text-[10px] text-gray-400 font-medium max-w-2xl mx-auto uppercase tracking-widest leading-relaxed">
        By submitting this form, you authorize {SITE_CONFIG.brandName} to perform a soft credit check and store your identity proof on our secure cloud vault. We never share your data with third parties.
      </div>
    </div>
  );
};

export default ApplicationForm;


import React, { useState, useEffect } from 'react';
import { IndianRupee, Percent, Calendar, Briefcase, Calculator } from 'lucide-react';
import { SITE_CONFIG } from '../config';

interface EMICalculatorProps {
  onApply?: (loanType: string, amount: number) => void;
}

const EMICalculator: React.FC<EMICalculatorProps> = ({ onApply }) => {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(10.5);
  const [tenure, setTenure] = useState(5);
  const [loanType, setLoanType] = useState(SITE_CONFIG.loans[0].title);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  useEffect(() => {
    const p = amount;
    const r = rate / 12 / 100;
    const n = tenure * 12;
    
    if (r === 0) {
      setEmi(p / n);
      setTotalInterest(0);
      return;
    }

    const emiCalc = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(emiCalc);
    setTotalInterest((emiCalc * n) - p);
  }, [amount, rate, tenure]);

  const handleLoanTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = SITE_CONFIG.loans.find(l => l.title === e.target.value);
    if (selected) {
      setLoanType(selected.title);
      const baseRate = parseFloat(selected.rate.replace(/[^0-9.]/g, ''));
      setRate(baseRate);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const totalPayable = amount + totalInterest;
  const interestRatio = (totalInterest / totalPayable) * 100;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-primary/10 text-brand-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            <Calculator size={14} />
            <span>Repayment Forecaster</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D2926] mb-4 brand-font">Plan Your Financing</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">
            Calculate your estimated monthly installments for any amount up to ₹10 Crore.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {/* Inputs Side */}
          <div className="lg:col-span-2 space-y-12 bg-[#FDFBF7] p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-sm">
            
            <div className="space-y-6">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                <Briefcase size={14} className="mr-2 text-brand-primary" /> Loan Category
              </label>
              <select 
                value={loanType}
                onChange={handleLoanTypeChange}
                className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 font-bold text-gray-700 outline-none focus:ring-4 focus:ring-brand-primary/5 transition-all appearance-none cursor-pointer shadow-sm"
              >
                {SITE_CONFIG.loans.map(loan => (
                  <option key={loan.id} value={loan.title}>{loan.title} ({loan.rate})</option>
                ))}
              </select>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                  <IndianRupee size={14} className="mr-2 text-brand-primary" /> Desired Principal
                </label>
                <div className="relative w-full sm:w-80">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary font-black text-xl">₹</span>
                   <input 
                    type="number" 
                    value={amount} 
                    onChange={(e) => setAmount(Math.min(100000000, Number(e.target.value)))}
                    className="w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-6 py-4 text-right font-black text-gray-900 text-2xl outline-none focus:ring-4 focus:ring-brand-primary/5 shadow-sm transition-all"
                   />
                </div>
              </div>
              <div className="pt-2">
                <input 
                  type="range" min="100000" max="100000000" step="100000" 
                  value={amount} onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#A34D2F]"
                />
                <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-2">
                  <span>₹1 Lakh</span>
                  <span>₹10 Crore</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                    <Percent size={14} className="mr-2 text-brand-primary" /> Interest Rate
                  </label>
                  <div className="relative">
                     <input 
                      type="number" 
                      value={rate} 
                      step="0.1"
                      onChange={(e) => setRate(Math.min(30, Number(e.target.value)))}
                      className="bg-white border border-gray-200 rounded-xl pl-4 pr-16 py-2 text-right font-black text-gray-900 w-40 outline-none focus:ring-4 focus:ring-brand-primary/5"
                     />
                     <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-black text-[10px] uppercase tracking-tighter">% p.a.</span>
                  </div>
                </div>
                <input 
                  type="range" min="5" max="25" step="0.1" 
                  value={rate} onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#A34D2F]"
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                    <Calendar size={14} className="mr-2 text-brand-primary" /> Tenure Duration
                  </label>
                  <div className="relative">
                     <input 
                      type="number" 
                      value={tenure} 
                      onChange={(e) => setTenure(Math.min(40, Number(e.target.value)))}
                      className="bg-white border border-gray-200 rounded-xl pl-4 pr-12 py-2 text-right font-black text-gray-900 w-32 outline-none focus:ring-4 focus:ring-brand-primary/5"
                     />
                     <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-black text-[10px] uppercase tracking-tighter">YRS</span>
                  </div>
                </div>
                <input 
                  type="range" min="1" max="30" step="1" 
                  value={tenure} onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#A34D2F]"
                />
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl flex flex-col justify-between relative overflow-hidden ring-1 ring-gray-50">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full -mr-16 -mt-16"></div>
            
            <div className="relative">
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Monthly EMI Breakdown</p>
              <h3 className="text-4xl font-black text-[#2D2926] mb-1 tabular-nums">{formatCurrency(emi)}</h3>
              <div className="w-12 h-1.5 bg-brand-primary rounded-full mb-8"></div>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-400 uppercase tracking-wider">Interest Component</span>
                  <span className="text-brand-primary">{formatCurrency(totalInterest)}</span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-brand-primary h-full transition-all duration-1000" style={{ width: `${interestRatio}%` }}></div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Payable</span>
                  <span className="text-xl font-black text-gray-900">{formatCurrency(totalPayable)}</span>
                </div>
                
                {onApply && (
                  <button 
                    onClick={() => onApply(loanType, amount)}
                    className="w-full brand-bg-primary text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Apply for this loan
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EMICalculator;

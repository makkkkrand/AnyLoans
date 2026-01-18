
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What documents are required for a Personal Loan?",
      a: "For a Personal Loan, you generally need PAN card, Aadhar card, last 3 months salary slips, and 6 months bank statements. Some digital-first products may require even less!"
    },
    {
      q: "How long does the approval process take?",
      a: "Our digital verification system usually provides in-principle approval within minutes. Full disbursement typically happens within 24 business hours."
    },
    {
      q: "Can I prepay my loan early?",
      a: "Yes, we allow early repayments. Depending on the loan type, there might be minimal processing fees. Please check your specific loan agreement for details."
    },
    {
      q: "What is the minimum credit score required?",
      a: "While we prefer a score above 700, we consider various factors including income stability and existing liabilities to help every applicant."
    },
    {
      q: "Is my data secure with Any Loans?",
      a: "Absolutely. We use banking-grade 256-bit encryption to protect your data and comply with all RBI data security regulations."
    }
  ];

  return (
    <section className="py-20 bg-[#FDFBF7]">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-primary/10 text-brand-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle size={14} />
            <span>Support Center</span>
          </div>
          <h2 className="text-4xl font-bold text-[#2D2926]">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`bg-white rounded-2xl border transition-all duration-300 ${openIndex === idx ? 'border-brand-primary/30 shadow-md' : 'border-gray-100 hover:border-gray-200'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className={`font-bold text-lg ${openIndex === idx ? 'text-brand-primary' : 'text-[#2D2926]'}`}>{faq.q}</span>
                {openIndex === idx ? <Minus className="text-brand-primary" /> : <Plus className="text-gray-300" />}
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-8 pb-6 text-gray-500 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-white rounded-3xl border border-gray-100 text-center shadow-sm">
          <p className="text-gray-500 mb-4 font-medium">Still have questions? Our AI Assistant is online 24/7.</p>
          <button className="text-brand-primary font-bold hover:underline">Ask Assistant Now &rarr;</button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

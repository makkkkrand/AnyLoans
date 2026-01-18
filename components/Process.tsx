
import React from 'react';
import { Search, FileCheck, Handshake } from 'lucide-react';

interface ProcessProps {
  showTitle?: boolean;
}

const Process: React.FC<ProcessProps> = ({ showTitle = true }) => {
  const steps = [
    {
      icon: <Search className="w-10 h-10 brand-primary" />,
      title: "1. Apply Online",
      desc: "Fast and easy application process from the comfort of your home."
    },
    {
      icon: <FileCheck className="w-10 h-10 brand-primary" />,
      title: "2. Quick Approval",
      desc: "Instant digital verification with minimal documentation."
    },
    {
      icon: <Handshake className="w-10 h-10 brand-primary" />,
      title: "3. Funds Disbursed",
      desc: "Get funds directly in your bank account within 24 hours."
    }
  ];

  return (
    <section className="py-20 bg-[#FDFBF7]">
      <div className="max-w-5xl mx-auto px-4">
        {showTitle && (
          <h2 className="text-3xl font-bold text-center text-[#2D2926] mb-16 brand-primary">
            Simple Steps to Financial Aid
          </h2>
        )}

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="mb-6 p-6 bg-white rounded-full shadow-md border border-gray-50">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-[#2D2926] mb-3">{step.title}</h3>
              <p className="text-gray-500 max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
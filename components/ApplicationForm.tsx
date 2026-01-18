
import React, { useState } from 'react';
import { SITE_CONFIG } from '../config';

interface ApplicationFormProps {
  initialLoanType?: string;
  onSuccess: () => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ initialLoanType = "Personal Loan", onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    salary: '',
    pan: '',
    aadhar: '',
    loanType: initialLoanType
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const apiUrl = `${SITE_CONFIG.apiBaseUrl}/api/apply`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setStatus('success');
        setTimeout(() => onSuccess(), 2000);
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Check your details and try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMsg('Server connection failed.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-xl border border-gray-100 my-12">
      <h2 className="text-3xl font-bold mb-2 text-[#2D2926] text-center">Loan Application</h2>
      <p className="text-gray-500 text-center mb-8">Please provide your details for quick verification.</p>

      {status === 'success' && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 text-center font-medium">
          Application Submitted Successfully! Redirecting...
        </div>
      )}

      {status === 'error' && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-center text-sm">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="As per PAN card"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Age</label>
          <input
            type="number"
            required
            min="18"
            max="100"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
            value={formData.age}
            onChange={(e) => setFormData({...formData, age: e.target.value})}
            placeholder="Minimum 18"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Monthly Salary (₹)</label>
          <input
            type="number"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
            value={formData.salary}
            onChange={(e) => setFormData({...formData, salary: e.target.value})}
            placeholder="Monthly Income"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">PAN Number</label>
          <input
            type="text"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all uppercase"
            value={formData.pan}
            onChange={(e) => setFormData({...formData, pan: e.target.value.toUpperCase()})}
            placeholder="ABCDE1234F"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Aadhar Number</label>
          <input
            type="text"
            required
            maxLength={12}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
            value={formData.aadhar}
            onChange={(e) => setFormData({...formData, aadhar: e.target.value.replace(/\D/g, '')})}
            placeholder="12 digit number"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Loan Category</label>
          <select
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
            value={formData.loanType}
            onChange={(e) => setFormData({...formData, loanType: e.target.value})}
          >
            {SITE_CONFIG.loans.map(loan => (
              <option key={loan.id} value={loan.title}>{loan.title}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="md:col-span-2 mt-4 brand-bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 disabled:opacity-50 transition-all shadow-lg"
        >
          {status === 'loading' ? 'Processing Application...' : 'Submit Application'}
        </button>
      </form>
    </div>
  );
};

export default ApplicationForm;

import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config';
import { LayoutDashboard, Users, MessageSquare, Clock, CheckCircle, XCircle, LogOut, RefreshCcw, ThumbsUp, ThumbsDown, Info } from 'lucide-react';
import AdminLogin from './AdminLogin';

interface DataState {
  applications: any[];
  contacts: any[];
}

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [data, setData] = useState<DataState>({ applications: [], contacts: [] });
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'apps' | 'enquiries' | 'suggestions'>('apps');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      setIsAuthenticated(true);
      fetchData();
    }
  }, [isAuthenticated]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/data`);
      const json = await response.json();
      if (json.success) setData(json.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const updateApplicationStatus = async (id: string, status: 'Approved' | 'Rejected') => {
    setUpdatingId(id);
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/application/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const json = await response.json();
      if (json.success) {
        setData(prev => ({
          ...prev,
          applications: prev.applications.map(app => app._id === id ? { ...app, status } : app)
        }));
      }
    } catch (e) {
      alert('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLoginSuccess = (token: string) => {
    localStorage.setItem('admin_token', token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) return <AdminLogin onLoginSuccess={handleLoginSuccess} />;

  const filteredContacts = view === 'enquiries' 
    ? data.contacts.filter(c => c.subject !== 'Suggestion')
    : data.contacts.filter(c => c.subject === 'Suggestion');

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 pb-24">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-[#2D2926] mb-2 tracking-tight">Admin Dashboard</h1>
            <p className="text-gray-500 font-medium">Managing {SITE_CONFIG.brandName} Operations</p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={fetchData} 
              className="flex items-center px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 hover:shadow-sm transition-all"
            >
              <RefreshCcw size={16} className={`mr-2 ${loading ? 'animate-spin' : ''}`} />
              Sync Data
            </button>
            <button 
              onClick={handleLogout}
              className="px-5 py-2.5 bg-red-50 text-red-600 border border-red-100 rounded-xl text-sm font-bold hover:bg-red-100 transition-all flex items-center shadow-sm"
            >
              <LogOut size={16} className="mr-2" />
              Sign Out
            </button>
          </div>
        </header>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Loan Requests', value: data.applications.length, icon: <Users size={20} />, color: 'orange' },
            { label: 'Pending Apps', value: data.applications.filter(a => a.status === 'Pending').length, icon: <Clock size={20} />, color: 'blue' },
            { label: 'Enquiries', value: data.contacts.filter(c => c.subject !== 'Suggestion').length, icon: <MessageSquare size={20} />, color: 'indigo' },
            { label: 'Suggestions', value: data.contacts.filter(c => c.subject === 'Suggestion').length, icon: <Info size={20} />, color: 'purple' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className={`p-3 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl`}>{stat.icon}</div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-black text-[#2D2926]">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'apps', label: 'Applications', count: data.applications.length },
            { id: 'enquiries', label: 'Enquiries', count: data.contacts.filter(c => c.subject !== 'Suggestion').length },
            { id: 'suggestions', label: 'Suggestions', count: data.contacts.filter(c => c.subject === 'Suggestion').length }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setView(tab.id as any)}
              className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all whitespace-nowrap shadow-sm border ${
                view === tab.id 
                ? 'brand-bg-primary text-white border-brand-border-primary' 
                : 'bg-white text-gray-500 border-gray-100 hover:border-brand-primary/30'
              }`}
            >
              {tab.label} <span className={`ml-2 px-2 py-0.5 rounded-lg text-[10px] ${view === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-400'}`}>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* List Content */}
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
          {view === 'apps' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#FDFBF7] border-b border-gray-100">
                  <tr>
                    <th className="px-8 py-5 text-xs font-bold uppercase text-gray-400 tracking-widest">Applicant Details</th>
                    <th className="px-8 py-5 text-xs font-bold uppercase text-gray-400 tracking-widest">Loan Info</th>
                    <th className="px-8 py-5 text-xs font-bold uppercase text-gray-400 tracking-widest">Financials</th>
                    <th className="px-8 py-5 text-xs font-bold uppercase text-gray-400 tracking-widest text-center">Actions / Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {data.applications.map((app) => (
                    <tr key={app._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-[#2D2926] text-lg">{app.name}</span>
                          <span className="text-xs text-gray-400 mt-1">Age: {app.age} • Joined {new Date(app.appliedAt).toLocaleDateString()}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-700">{app.loanType}</span>
                          <span className="text-xs font-mono text-gray-400 uppercase mt-1">PAN: {app.pan}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-green-600 text-lg">₹{app.salary.toLocaleString()}</span>
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Monthly Income</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-center space-x-3">
                          {app.status === 'Pending' ? (
                            <>
                              <button 
                                disabled={!!updatingId}
                                onClick={() => updateApplicationStatus(app._id, 'Approved')}
                                className="p-2 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm disabled:opacity-50"
                                title="Approve Loan"
                              >
                                <ThumbsUp size={18} />
                              </button>
                              <button 
                                disabled={!!updatingId}
                                onClick={() => updateApplicationStatus(app._id, 'Rejected')}
                                className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm disabled:opacity-50"
                                title="Reject Loan"
                              >
                                <ThumbsDown size={18} />
                              </button>
                            </>
                          ) : (
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                              app.status === 'Approved' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
                            }`}>
                              {app.status}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {data.applications.length === 0 && (
                    <tr><td colSpan={4} className="px-8 py-24 text-center text-gray-400 font-medium">No loan applications found in the records.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#FDFBF7] border-b border-gray-100">
                  <tr>
                    <th className="px-8 py-5 text-xs font-bold uppercase text-gray-400 tracking-widest">Sender</th>
                    <th className="px-8 py-5 text-xs font-bold uppercase text-gray-400 tracking-widest">Message</th>
                    <th className="px-8 py-5 text-xs font-bold uppercase text-gray-400 tracking-widest text-right">Date Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredContacts.map((contact) => (
                    <tr key={contact._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6 w-1/4">
                        <div className="flex flex-col">
                          <span className="font-bold text-[#2D2926]">{contact.name}</span>
                          <span className="text-xs text-gray-400">{contact.email}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-gray-600 text-sm leading-relaxed">{contact.message}</p>
                      </td>
                      <td className="px-8 py-6 text-right text-xs font-bold text-gray-400 whitespace-nowrap">
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                  {filteredContacts.length === 0 && (
                    <tr><td colSpan={3} className="px-8 py-24 text-center text-gray-400 font-medium">No records found for this category.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
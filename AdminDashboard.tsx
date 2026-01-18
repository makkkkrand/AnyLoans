
import React, { useEffect, useState, useMemo } from 'react';
import { SITE_CONFIG } from '../config';
import { 
  Users, 
  MessageSquare, 
  Clock, 
  LogOut, 
  RefreshCcw, 
  ThumbsUp, 
  ThumbsDown, 
  Info, 
  UserPlus, 
  ShieldAlert, 
  Trash2, 
  Edit3,
  X,
  History as HistoryIcon,
  CheckCircle,
  FileText,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
  Ban,
  CalendarDays,
  User,
  CreditCard,
  Briefcase,
  Calendar,
  StickyNote,
  MailCheck,
  MailQuestion,
  Activity,
  Download
} from 'lucide-react';
import AdminLogin from './AdminLogin';

interface DataState {
  applications: any[];
  contacts: any[];
  staff: any[];
  auditLogs: any[];
}

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(SITE_CONFIG.bypassAdminLogin || false);
  const [data, setData] = useState<DataState>({ applications: [], contacts: [], staff: [], auditLogs: [] });
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'apps' | 'enquiries' | 'suggestions' | 'staff' | 'history' | 'audit'>('apps');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  
  // Searching & Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [staffSearch, setStaffSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');

  // Staff Management State
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [staffForm, setStaffForm] = useState({ name: '', email: '', role: 'Loan Officer', id: '' });
  const [isEditingStaff, setIsEditingStaff] = useState(false);

  // Application Details & Notes Modal State
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);

  useEffect(() => {
    if (SITE_CONFIG.bypassAdminLogin) {
      fetchData();
      return;
    }
    const token = localStorage.getItem('admin_token');
    if (token) {
      setIsAuthenticated(true);
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/data`);
      const json = await response.json();
      if (json.success) setData(json.data);
    } catch (e) {
      console.warn('Dashboard sync failed. Running in standalone mode.');
    } finally {
      setLoading(false);
    }
  };

  const handleStaffSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = isEditingStaff 
        ? `${SITE_CONFIG.apiBaseUrl}/api/admin/staff/${staffForm.id}`
        : `${SITE_CONFIG.apiBaseUrl}/api/admin/staff`;
      
      const method = isEditingStaff ? 'PATCH' : 'POST';
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: staffForm.name,
          email: staffForm.email,
          role: staffForm.role
        }),
      });

      const json = await response.json();
      if (json.success) {
        setIsStaffModalOpen(false);
        setStaffForm({ name: '', email: '', role: 'Loan Officer', id: '' });
        fetchData();
      } else {
        alert(json.error || 'Operation failed');
      }
    } catch (e) {
      alert('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const deleteStaff = async (id: string) => {
    if (!confirm('Are you sure you want to permanently remove this staff member? This action cannot be undone.')) return;
    setUpdatingId(id);
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/staff/${id}`, { method: 'DELETE' });
      if (response.ok) fetchData();
    } catch (e) {
      alert('Delete operation failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const openEditStaff = (staff: any) => {
    setIsEditingStaff(true);
    setStaffForm({ 
      name: staff.name, 
      email: staff.email, 
      role: staff.role, 
      id: staff._id 
    });
    setIsStaffModalOpen(true);
  };

  const updateStaffStatus = async (id: string, status: string) => {
    setUpdatingId(id);
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/staff/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (response.ok) fetchData();
    } catch (e) {
      alert('Status update failed');
    } finally {
      setUpdatingId(null);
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
          applications: prev.applications.map(app => app._id === id ? { ...app, status, updatedAt: new Date() } : app)
        }));
        if (selectedApp && selectedApp._id === id) setSelectedApp(json.data);
        fetchData(); // Refresh logs
      }
    } catch (e) {
      alert('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const updateContactStatus = async (id: string, status: string) => {
    setUpdatingId(id);
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/contact/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const json = await response.json();
      if (json.success) {
        setData(prev => ({
          ...prev,
          contacts: prev.contacts.map(c => c._id === id ? json.data : c)
        }));
        fetchData(); // Refresh logs
      }
    } catch (e) {
      alert('Failed to update enquiry status');
    } finally {
      setUpdatingId(null);
    }
  };

  const saveApplicationNote = async () => {
    if (!selectedApp) return;
    setIsSavingNote(true);
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/application/${selectedApp._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes: noteDraft }),
      });
      const json = await response.json();
      if (json.success) {
        setData(prev => ({
          ...prev,
          applications: prev.applications.map(app => app._id === selectedApp._id ? json.data : app)
        }));
        setSelectedApp(json.data);
        fetchData(); // Refresh logs
        alert('Note updated successfully');
      }
    } catch (e) {
      alert('Failed to save note');
    } finally {
      setIsSavingNote(false);
    }
  };

  const openAppDetails = (app: any) => {
    setSelectedApp(app);
    setNoteDraft(app.notes || '');
    setIsAppModalOpen(true);
  };

  const filteredStaff = useMemo(() => {
    return data.staff.filter(s => 
      s.name.toLowerCase().includes(staffSearch.toLowerCase()) || 
      s.email.toLowerCase().includes(staffSearch.toLowerCase()) ||
      s.role.toLowerCase().includes(staffSearch.toLowerCase())
    );
  }, [data.staff, staffSearch]);

  const filteredApplications = useMemo(() => {
    return data.applications.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [data.applications, searchQuery, statusFilter]);

  const filteredContacts = useMemo(() => {
    const contacts = view === 'enquiries' 
      ? data.contacts.filter(c => c.subject !== 'Suggestion')
      : data.contacts.filter(c => c.subject === 'Suggestion');
    return contacts;
  }, [data.contacts, view]);

  const stats = useMemo(() => {
    const total = data.applications.length;
    const approved = data.applications.filter(a => a.status === 'Approved').length;
    const pending = data.applications.filter(a => a.status === 'Pending').length;
    return {
      total, approved, pending,
      approvedPercent: total ? (approved / total) * 100 : 0,
      pendingPercent: total ? (pending / total) * 100 : 0,
    };
  }, [data.applications]);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  const exportCSV = (dataType: 'apps' | 'enquiries') => {
    const list = dataType === 'apps' ? filteredApplications : filteredContacts;
    if (list.length === 0) return alert('No data to export');

    let headers = [];
    let rows = [];

    if (dataType === 'apps') {
      headers = ['Name', 'Email', 'Age', 'Salary', 'PAN', 'Aadhar', 'Loan Type', 'Status', 'Applied At'];
      rows = list.map(app => [
        app.name, app.email, app.age, app.salary, app.pan, app.aadhar, app.loanType, app.status, new Date(app.appliedAt).toLocaleString()
      ]);
    } else {
      headers = ['Name', 'Email', 'Subject', 'Message', 'Status', 'Received At'];
      rows = list.map(c => [
        c.name, c.email, c.subject, c.message.replace(/,/g, ' '), c.status, new Date(c.createdAt).toLocaleString()
      ]);
    }

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${dataType}_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) return <AdminLogin onLoginSuccess={() => setIsAuthenticated(true)} />;

  const pendingApplications = data.applications.filter(a => a.status === 'Pending');

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-4 md:p-8 lg:p-12 pb-24 relative font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-4xl font-black text-[#1F2937] tracking-tight">Dashboard</h1>
              {SITE_CONFIG.bypassAdminLogin && (
                <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-black uppercase rounded-md border border-amber-200">Bypass Mode</span>
              )}
            </div>
            <p className="text-gray-500 font-medium">Control Center for {SITE_CONFIG.brandName}</p>
          </div>
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button 
              onClick={fetchData} 
              className="flex-1 md:flex-none flex items-center justify-center px-5 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
            >
              <RefreshCcw size={16} className={`mr-2 ${loading ? 'animate-spin' : ''}`} />
              Sync
            </button>
            <button 
              onClick={() => { localStorage.removeItem('admin_token'); setIsAuthenticated(false); }}
              className="flex-1 md:flex-none px-5 py-3 bg-red-50 text-red-600 border border-red-100 rounded-2xl text-sm font-bold hover:bg-red-100 transition-all flex items-center justify-center shadow-sm"
            >
              <LogOut size={16} className="mr-2" />
              Sign Out
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Apps', value: stats.total, icon: <FileText size={20} />, color: 'orange' },
            { label: 'Pending Action', value: stats.pending, icon: <Clock size={20} />, color: 'blue' },
            { label: 'Approved', value: stats.approved, icon: <CheckCircle size={20} />, color: 'green' },
            { label: 'Audit Trail', value: data.auditLogs.length, icon: <Activity size={20} />, color: 'gray' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className={`p-4 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl`}>{stat.icon}</div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-2xl font-black text-[#1F2937]">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex space-x-2 overflow-x-auto pb-2 custom-scrollbar no-scrollbar">
            {[
              { id: 'apps', label: 'Actions', count: pendingApplications.length },
              { id: 'history', label: 'Applications', count: data.applications.length },
              { id: 'staff', label: 'Team', count: data.staff.length },
              { id: 'enquiries', label: 'Enquiries', count: data.contacts.filter(c => c.subject !== 'Suggestion').length },
              { id: 'suggestions', label: 'Feedback', count: data.contacts.filter(c => c.subject === 'Suggestion').length },
              { id: 'audit', label: 'Audit Trail', count: data.auditLogs.length }
            ].map((tab) => (
              <button 
                key={tab.id} 
                onClick={() => setView(tab.id as any)} 
                className={`px-6 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap shadow-sm border ${
                  view === tab.id 
                  ? 'brand-bg-primary text-white border-brand-border-primary' 
                  : 'bg-white text-gray-500 border-gray-100 hover:border-brand-primary/30'
                }`}
              >
                {tab.label} <span className={`ml-2 px-1.5 py-0.5 rounded-md text-[9px] ${view === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-400'}`}>{tab.count}</span>
              </button>
            ))}
          </div>
          
          {view === 'staff' && (
            <button 
              onClick={() => { setIsEditingStaff(false); setStaffForm({ name: '', email: '', role: 'Loan Officer', id: '' }); setIsStaffModalOpen(true); }}
              className="flex items-center justify-center px-6 py-3 brand-bg-primary text-white rounded-2xl text-xs font-black shadow-lg hover:opacity-90 transition-all uppercase tracking-widest"
            >
              <UserPlus size={16} className="mr-2" />
              Add Member
            </button>
          )}

          {(view === 'history' || view === 'enquiries' || view === 'suggestions') && (
            <button 
              onClick={() => exportCSV(view === 'history' ? 'apps' : 'enquiries')}
              className="flex items-center justify-center px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-2xl text-xs font-black shadow-sm hover:bg-gray-50 transition-all uppercase tracking-widest"
            >
              <Download size={16} className="mr-2" />
              Export CSV
            </button>
          )}
        </div>

        {/* Content Container */}
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
          {/* Sub-header for views */}
          {view === 'history' && (
            <div className="p-8 border-b border-gray-100 bg-[#FDFBF7]/30 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex-1 w-full relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search applicants..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl border border-gray-200 outline-none text-sm" />
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-3.5 rounded-2xl border border-gray-200">
                <Filter size={16} className="text-gray-400" />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="text-xs font-bold text-gray-600 bg-transparent outline-none">
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          )}

          {view === 'staff' && (
            <div className="p-8 border-b border-gray-100 bg-[#FDFBF7]/30">
              <div className="max-w-md relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search team by name, email or role..." value={staffSearch} onChange={(e) => setStaffSearch(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl border border-gray-200 outline-none text-sm" />
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#FDFBF7]/50 border-b border-gray-100">
                <tr className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                  {view === 'staff' ? (
                    <>
                      <th className="px-8 py-5">Staff Member</th>
                      <th className="px-8 py-5">Designation</th>
                      <th className="px-8 py-5">Status</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </>
                  ) : view === 'audit' ? (
                    <>
                      <th className="px-8 py-5">Timestamp</th>
                      <th className="px-8 py-5">Admin</th>
                      <th className="px-8 py-5">Action</th>
                      <th className="px-8 py-5">Details</th>
                    </>
                  ) : (view === 'enquiries' || view === 'suggestions') ? (
                    <>
                      <th className="px-8 py-5">Sender</th>
                      <th className="px-8 py-5">Message</th>
                      <th className="px-8 py-5">Lifecycle</th>
                      <th className="px-8 py-5 text-right">Received</th>
                    </>
                  ) : (
                    <>
                      <th className="px-8 py-5">Applicant</th>
                      <th className="px-8 py-5">Financial Details</th>
                      <th className="px-8 py-5 text-center">Outcome</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {view === 'audit' && data.auditLogs.map(log => (
                  <tr key={log._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-5 text-[11px] text-gray-400 font-mono whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-lg brand-bg-primary text-white flex items-center justify-center text-[10px] font-black">
                          {log.admin[0].toUpperCase()}
                        </div>
                        <span className="text-xs font-bold text-gray-700">{log.admin}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${
                        log.action.includes('Approved') ? 'bg-green-50 text-green-600' :
                        log.action.includes('Rejected') ? 'bg-red-50 text-red-600' :
                        log.action.includes('Deleted') ? 'bg-orange-50 text-orange-600' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-xs text-gray-500 font-medium">
                      <div className="flex flex-col">
                        <span>{log.details}</span>
                        <span className="text-[10px] text-gray-300">Target Type: {log.targetType}</span>
                      </div>
                    </td>
                  </tr>
                ))}

                {view === 'staff' && filteredStaff.map(s => (
                  <tr key={s._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-xl brand-bg-primary text-white flex items-center justify-center text-xs font-black shadow-sm">
                          {getInitials(s.name)}
                        </div>
                        <div>
                          <div className="font-bold text-[#1F2937] text-sm">{s.name}</div>
                          <div className="text-[11px] text-gray-400">{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight ${
                        s.role === 'Manager' ? 'bg-indigo-50 text-indigo-600' :
                        s.role === 'Loan Officer' ? 'bg-amber-50 text-amber-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {s.role}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border flex items-center w-fit ${
                        s.status === 'Active' ? 'bg-green-50 text-green-600 border-green-100' : 
                        s.status === 'Suspended' ? 'bg-red-50 text-red-600 border-red-100' :
                        'bg-yellow-50 text-yellow-600 border-yellow-100'
                      }`}>
                        <span className={`w-1 h-1 rounded-full mr-1.5 ${s.status === 'Active' ? 'bg-green-500' : s.status === 'Suspended' ? 'bg-red-500' : 'bg-yellow-500'}`}></span>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end space-x-1.5">
                        {s.status === 'Pending Approval' && (
                          <button onClick={() => updateStaffStatus(s._id, 'Active')} className="p-2 text-green-600 hover:bg-green-50 rounded-xl transition-all border border-transparent hover:border-green-100" title="Activate Account"><ShieldCheck size={18} /></button>
                        )}
                        {s.status === 'Active' && (
                          <button onClick={() => updateStaffStatus(s._id, 'Suspended')} className="p-2 text-orange-600 hover:bg-orange-50 rounded-xl transition-all border border-transparent hover:border-orange-100" title="Suspend Access"><Ban size={18} /></button>
                        )}
                        {s.status === 'Suspended' && (
                          <button onClick={() => updateStaffStatus(s._id, 'Active')} className="p-2 text-green-600 hover:bg-green-50 rounded-xl transition-all border border-transparent hover:border-green-100" title="Restore Access"><ShieldCheck size={18} /></button>
                        )}
                        <button onClick={() => openEditStaff(s)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl border border-transparent hover:border-blue-100" title="Edit Profile"><Edit3 size={18} /></button>
                        <button onClick={() => deleteStaff(s._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-xl border border-transparent hover:border-red-100" title="Remove Permanently"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                
                {/* Apps & History Views */}
                {(view === 'apps' ? pendingApplications : filteredApplications).map(app => (
                  <tr key={app._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <button onClick={() => openAppDetails(app)} className="text-left group">
                        <div className="font-bold text-[#1F2937] text-sm group-hover:text-brand-primary transition-colors">{app.name}</div>
                        <div className="text-[10px] text-gray-400 mt-0.5">Applied: {new Date(app.appliedAt).toLocaleDateString()}</div>
                      </button>
                    </td>
                    <td className="px-8 py-6">
                      <div className="font-bold text-gray-700 text-xs">{app.loanType}</div>
                      <div className="text-[10px] text-brand-primary font-black uppercase mt-0.5 tracking-wider">₹{app.salary.toLocaleString()} / MO</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      {app.status === 'Pending' ? (
                        <div className="flex justify-center space-x-2">
                          <button disabled={!!updatingId} onClick={() => updateApplicationStatus(app._id, 'Approved')} className="p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all"><ThumbsUp size={16} /></button>
                          <button disabled={!!updatingId} onClick={() => updateApplicationStatus(app._id, 'Rejected')} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><ThumbsDown size={16} /></button>
                        </div>
                      ) : (
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                          app.status === 'Approved' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
                        }`}>
                          {app.status}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}

                {/* Contacts Views */}
                {(view === 'enquiries' || view === 'suggestions') && filteredContacts.map(c => (
                  <tr key={c._id} className={`hover:bg-gray-50/50 transition-colors ${c.status === 'Resolved' ? 'opacity-50' : ''}`}>
                    <td className="px-8 py-6"><div className="font-bold text-[#1F2937] text-sm">{c.name}</div><div className="text-[10px] text-gray-400">{c.email}</div></td>
                    <td className="px-8 py-6"><p className="text-gray-600 text-xs line-clamp-2 max-w-md">{c.message}</p></td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                          c.status === 'Resolved' ? 'bg-green-100 text-green-700' : c.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                        }`}>{c.status}</span>
                        <button 
                          onClick={() => updateContactStatus(c._id, c.status === 'Resolved' ? 'New' : 'Resolved')} 
                          className="p-1.5 text-gray-400 hover:text-brand-primary transition-colors"
                        >
                          {c.status === 'Resolved' ? <RefreshCcw size={14} /> : <MailCheck size={14} />}
                        </button>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right text-[10px] font-bold text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}

                {/* Empty State */}
                {((view === 'staff' && filteredStaff.length === 0) || 
                  (view === 'apps' && pendingApplications.length === 0) ||
                  (view === 'history' && filteredApplications.length === 0) ||
                  (view === 'audit' && data.auditLogs.length === 0)) && (
                  <tr><td colSpan={4} className="px-8 py-32 text-center text-gray-400 text-xs font-bold uppercase tracking-[0.3em]">No records found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Staff Management Modal */}
      {isStaffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
            <div className="brand-bg-primary p-8 text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black tracking-tight">{isEditingStaff ? 'Edit Profile' : 'New Member'}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mt-1">Staff Access Credentials</p>
              </div>
              <button onClick={() => setIsStaffModalOpen(false)} className="p-3 hover:bg-white/10 rounded-2xl transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleStaffSubmit} className="p-10 space-y-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input type="text" required value={staffForm.name} onChange={e => setStaffForm({...staffForm, name: e.target.value})} className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm" placeholder="Johnathan Doe" />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Work Email</label>
                <div className="relative">
                  <MailQuestion className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input type="email" required value={staffForm.email} onChange={e => setStaffForm({...staffForm, email: e.target.value})} className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm" placeholder="john@anyloans.com" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Assigned Role</label>
                <div className="relative">
                  <ShieldAlert className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <select className="w-full pl-12 pr-10 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 outline-none transition-all text-sm appearance-none cursor-pointer" value={staffForm.role} onChange={e => setStaffForm({...staffForm, role: e.target.value})}>
                    <option value="Loan Officer">Loan Officer</option>
                    <option value="Support Agent">Support Agent</option>
                    <option value="Manager">Manager</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 flex space-x-4">
                <button type="button" onClick={() => setIsStaffModalOpen(false)} className="flex-1 px-6 py-4 bg-gray-50 text-gray-500 rounded-2xl font-bold hover:bg-gray-100 transition-all text-sm">Cancel</button>
                <button type="submit" disabled={loading} className="flex-[2] px-6 py-4 brand-bg-primary text-white rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-sm uppercase tracking-widest">
                  {loading ? 'Processing...' : (isEditingStaff ? 'Save Changes' : 'Register Member')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Applicant Details Modal */}
      {isAppModalOpen && selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-3xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
            <div className="brand-bg-primary p-10 text-white flex-shrink-0">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-6">
                  <div className="p-5 bg-white/20 rounded-3xl shadow-inner"><User size={40} /></div>
                  <div>
                    <h3 className="text-3xl font-black tracking-tight">{selectedApp.name}</h3>
                    <div className="flex items-center space-x-3 mt-2">
                      <span className="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-white/20 border border-white/10">{selectedApp.status}</span>
                      <span className="text-[11px] text-white/60 font-medium">Modified: {new Date(selectedApp.updatedAt || selectedApp.appliedAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsAppModalOpen(false)} className="p-3 hover:bg-white/10 rounded-2xl transition-colors"><X size={24} /></button>
              </div>
            </div>
            
            <div className="p-12 overflow-y-auto space-y-12 custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b pb-3">Identity Check</h4>
                  <div className="flex items-center space-x-4"><CreditCard size={20} className="text-brand-primary" /> <div><p className="text-[9px] text-gray-400 font-bold uppercase mb-0.5">PAN Card</p><p className="font-bold text-gray-700 uppercase tracking-widest text-lg">{selectedApp.pan}</p></div></div>
                  <div className="flex items-center space-x-4"><ShieldCheck size={20} className="text-brand-primary" /> <div><p className="text-[9px] text-gray-400 font-bold uppercase mb-0.5">Aadhar Number</p><p className="font-bold text-gray-700 text-lg">{selectedApp.aadhar}</p></div></div>
                </div>
                <div className="space-y-8">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b pb-3">Credit Request</h4>
                  <div className="flex items-center space-x-4"><Briefcase size={20} className="text-brand-primary" /> <div><p className="text-[9px] text-gray-400 font-bold uppercase mb-0.5">Product Type</p><p className="font-bold text-[#A34D2F] text-lg">{selectedApp.loanType}</p></div></div>
                  <div className="flex items-center space-x-4"><FileText size={20} className="text-brand-primary" /> <div><p className="text-[9px] text-gray-400 font-bold uppercase mb-0.5">Reported Income</p><p className="font-bold text-gray-700 text-lg">₹{selectedApp.salary.toLocaleString()}</p></div></div>
                </div>
              </div>

              {selectedApp.attachmentUrl && (
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b pb-3">Identity Document</h4>
                  <a 
                    href={selectedApp.attachmentUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-5 bg-gray-50 border border-gray-100 rounded-2xl hover:bg-gray-100 transition-colors group"
                  >
                    <div className="p-3 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform"><FileText size={20} className="text-brand-primary" /></div>
                    <div>
                      <p className="text-xs font-bold text-gray-700">View Applicant Proof</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">Google Drive Link</p>
                    </div>
                    <div className="ml-auto"><ArrowRight size={16} className="text-gray-300" /></div>
                  </a>
                </div>
              )}

              <div className="bg-[#F9FAFB] rounded-[2rem] p-8 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center"><StickyNote size={14} className="mr-2" /> Verification Remarks</h4>
                  {noteDraft !== selectedApp.notes && (
                    <button onClick={saveApplicationNote} disabled={isSavingNote} className="text-[10px] font-black uppercase tracking-widest text-brand-primary hover:underline underline-offset-4 decoration-2 disabled:opacity-50"> {isSavingNote ? 'Syncing...' : 'Save Notes'} </button>
                  )}
                </div>
                <textarea value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} placeholder="Type internal verification status or auditor remarks..." className="w-full bg-white border border-gray-200 rounded-2xl p-5 text-sm outline-none focus:ring-4 focus:ring-brand-primary/5 transition-all min-h-[140px] shadow-sm resize-none" />
                <p className="text-[10px] text-gray-400 mt-4 italic font-medium">Internal remarks are only visible to administrators.</p>
              </div>

              {selectedApp.status === 'Pending' && (
                <div className="pt-8 border-t flex space-x-6">
                  <button onClick={() => updateApplicationStatus(selectedApp._id, 'Rejected')} className="flex-1 px-8 py-5 bg-red-50 text-red-600 rounded-2xl font-black hover:bg-red-100 transition-all uppercase tracking-widest text-xs">Reject</button>
                  <button onClick={() => updateApplicationStatus(selectedApp._id, 'Approved')} className="flex-[2] px-8 py-5 brand-bg-primary text-white rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-xs">Approve</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;


import React, { useState } from 'react';
import { Lock, User, Loader2, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config';

interface AdminLoginProps {
  onLoginSuccess: (token: string) => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFallbackMode, setIsFallbackMode] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const hardcodedUsername = 'admin';
    const hardcodedPassword = 'admin123';
    const isHardcodedValid = username === hardcodedUsername && password === hardcodedPassword;

    try {
      // Tier 1: Standard API Call
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        onLoginSuccess(data.token);
      } else {
        // Tier 2 Fallback: If in Dev Mode and API says no, check hardcoded
        if (SITE_CONFIG.devMode && isHardcodedValid) {
          onLoginSuccess('dev-session-token');
        } else {
          setError(data.error || 'Login failed. Please try again.');
        }
      }
    } catch (err) {
      // Tier 2 Fallback: If API is down (Connection Error)
      if (SITE_CONFIG.devMode && isHardcodedValid) {
        setIsFallbackMode(true);
        onLoginSuccess('standalone-session-token');
      } else {
        setError('Server is offline. Standalone check failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-[#FDFBF7]">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
        <div className="text-center mb-10">
          <div className="w-16 h-16 brand-bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Lock size={32} />
          </div>
          <h2 className="text-3xl font-bold text-[#2D2926]">Admin Access</h2>
          <p className="text-gray-500 mt-2">Secure portal for authorized personnel</p>
          
          {SITE_CONFIG.devMode && (
            <div className="mt-4 flex items-center justify-center space-x-1.5 px-3 py-1 bg-amber-50 text-amber-700 rounded-lg text-[10px] font-bold uppercase border border-amber-100 w-fit mx-auto">
              <AlertCircle size={10} />
              <span>Dev Mode: Fallback Active</span>
            </div>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-medium text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="password"
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full brand-bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 disabled:opacity-50 transition-all shadow-lg flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} />
                Authenticating...
              </>
            ) : (
              'Verify Identity'
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-400">
          System managed by {SITE_CONFIG.brandName} Operations Team
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;

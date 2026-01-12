
import React, { useState } from 'react';
import { MOCK_USERS } from '../constants';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulated auth logic
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.email === email);
      // For demo, passwords are 'role123' (e.g., admin123)
      const expectedPassword = email.split('@')[0].replace('finance', 'accountant') + '123';
      
      if (user) {
        onLogin(user);
      } else {
        setError('Invalid email or password. Try admin@elimusmart.edu.ke');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-emerald-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-800 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-emerald-700 rounded-full translate-x-1/3 translate-y-1/3 opacity-10"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-white mb-2">ElimuSmart</h1>
          <p className="text-emerald-200">School Management Terminal</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-emerald-800/20">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Staff Login</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-sm font-medium border border-rose-100">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2">Email Address</label>
              <input
                type="email"
                required
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="e.g. admin@elimusmart.edu.ke"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2">Password</label>
              <input
                type="password"
                required
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 text-slate-500 cursor-pointer">
                <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-emerald-600 font-semibold hover:underline">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200 transition-all flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <span>➜</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Authorized Personnel Only</p>
          </div>
        </div>
        
        <p className="text-center mt-8 text-emerald-200/50 text-sm">
          &copy; 2024 ElimuSmart Systems. Nairobi, Kenya.
        </p>
      </div>
    </div>
  );
};

export default Auth;

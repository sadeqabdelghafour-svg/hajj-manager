
import React, { useState } from 'react';
import { Lock, User, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLogin: (user: string, pass: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative bg-[#042f2e]">
      {/* Background Image: Holy Kaaba */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[30000ms] scale-110 hover:scale-100"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2070&auto=format&fit=crop")',
          filter: 'brightness(0.25) contrast(1.1)'
        }}
      ></div>
      
      {/* Decorative Golden Elements */}
      <div className="absolute inset-0 z-1 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#d97706 0.8px, transparent 0.8px)', backgroundSize: '32px 32px' }}></div>

      <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden relative z-10 animate-fade-in border border-amber-500/20">
        <div className="bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-900 p-10 text-white text-center relative overflow-hidden">
          {/* Animated Shine Effect */}
          <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-30deg] animate-[shine_8s_infinite]"></div>
          
          <div className="w-24 h-24 bg-gradient-to-tr from-amber-600 to-amber-400 rounded-3xl flex items-center justify-center mx-auto mb-6 border-4 border-white/20 shadow-2xl relative z-10 transform rotate-3">
            <ShieldCheck className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tight mb-2">نظام إدارة الحجاج</h1>
          <div className="h-1 w-20 bg-amber-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-emerald-100 text-sm font-bold bg-white/10 py-2 px-4 rounded-full inline-block">المؤطر المرافق: عبد الغفور صادق</p>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8">
          <div className="space-y-3">
            <label className="text-xs font-black text-emerald-900 mr-2 uppercase tracking-widest flex items-center gap-1">
              <User size={14} className="text-amber-600" /> اسم المستخدم
            </label>
            <div className="relative group">
              <User className="absolute right-4 top-4 text-emerald-700 transition-colors group-focus-within:text-amber-600" size={20} />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 pr-12 pl-4 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-700 transition-all outline-none font-bold text-gray-800"
                placeholder="أدخل اسم المستخدم"
                required
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-emerald-900 mr-2 uppercase tracking-widest flex items-center gap-1">
              <Lock size={14} className="text-amber-600" /> كلمة المرور
            </label>
            <div className="relative group">
              <Lock className="absolute right-4 top-4 text-emerald-700 transition-colors group-focus-within:text-amber-600" size={20} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 pr-12 pl-4 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-700 transition-all outline-none font-bold text-gray-800"
                placeholder="أدخل كلمة المرور"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-800 to-emerald-700 hover:from-emerald-900 hover:to-emerald-800 text-white font-black py-6 rounded-2xl shadow-2xl shadow-emerald-900/30 transform transition hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 text-xl mt-8 border-b-4 border-emerald-950"
          >
            دخول النظام
          </button>
        </form>
        
        <div className="p-8 bg-gray-50/50 border-t border-gray-100 text-center">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">تحت إشراف المؤطر عبد الغفور صادق &copy; 2025</p>
        </div>
      </div>
      
      <style>{`
        @keyframes shine {
          0% { left: -100%; }
          25% { left: 100%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Login;

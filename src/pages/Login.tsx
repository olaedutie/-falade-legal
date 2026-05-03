import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Gavel, Chrome } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const redirectPath = new URLSearchParams(location.search).get('redirect') || '/dashboard';

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setError('');
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate(redirectPath);
    } catch (e: any) {
      console.error(e);
      if (e.code === 'auth/popup-closed-by-user') {
        setError('The login window was closed before completion. Please try again.');
      } else if (e.code === 'auth/popup-blocked') {
        setError('The login popup was blocked by your browser. Please allow popups for this site.');
      } else {
        setError(e.message || 'Failed to authenticate.');
      }
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-12"
      >
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 bg-[#0F172A] rounded-[2rem] flex items-center justify-center text-[#C5A059] shadow-2xl shadow-slate-900/30">
            <Gavel className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Kola Falade Esq</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Institutional Grade Legal Portal</p>
          </div>
        </div>

        <div className="bg-[#F8FAFC] p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
           <div className="space-y-2 text-center">
              <h2 className="text-xl font-bold text-slate-800">Welcome Back</h2>
              <p className="text-sm text-slate-500 font-medium">Verify your identity to access secured legal documents.</p>
           </div>

           {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-xs font-bold animate-shake">
                {error}
              </div>
           )}

           <button
             onClick={handleGoogleLogin}
             disabled={isLoggingIn}
             className="w-full py-5 bg-white border-2 border-slate-200 rounded-2xl font-bold text-slate-700 flex items-center justify-center gap-4 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
           >
             <Chrome className="w-6 h-6 text-[#4285F4]" />
             {isLoggingIn ? 'Establishing Secure Hash...' : 'Continue with Google Account'}
           </button>

           <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#F8FAFC] px-4 text-slate-400 font-bold tracking-widest leading-none">Secured by Biometrics</span>
              </div>
           </div>

           <p className="text-[10px] text-slate-400 text-center leading-relaxed font-bold uppercase tracking-widest">
              Authorized access only. All activities <br />
              within this terminal are logged and audited.
           </p>
        </div>

        <div className="text-center">
           <button onClick={() => navigate('/')} className="text-sm font-bold text-slate-400 hover:text-[#C5A059] transition-colors uppercase tracking-widest py-4">
              Return to Public Site
           </button>
        </div>
      </motion.div>
    </div>
  );
}

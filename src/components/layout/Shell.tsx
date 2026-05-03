import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Calendar, 
  Users, 
  CreditCard, 
  LogOut, 
  Bell, 
  Search,
  ChevronRight,
  Gavel
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { auth } from '../../lib/firebase';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface ShellProps {
  children: React.ReactNode;
}

export function Shell({ children }: ShellProps) {
  const { profile, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: isAdmin ? '/admin' : '/dashboard' },
    { name: 'Cases', icon: Briefcase, path: isAdmin ? '/admin/cases' : '/cases' },
    { name: 'Bookings', icon: Calendar, path: isAdmin ? '/admin/bookings' : '/bookings' },
    ...(isAdmin ? [{ name: 'Clients', icon: Users, path: '/admin/clients' }] : []),
    { name: 'Financials', icon: CreditCard, path: '/financials' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0F172A] text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#C5A059] rounded-lg flex items-center justify-center font-bold text-white uppercase shadow-lg shadow-gold/20">
              <Gavel className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight tracking-tight text-white">Kola Falade</span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">Law Firm</span>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 py-8 px-4 space-y-1 overflow-y-auto">
          <div className="px-4 mb-4 text-[10px] font-bold text-slate-500 uppercase tracking-[2px]">Core Platform</div>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center px-4 py-3 rounded-lg transition-all duration-200 group relative",
                isActive 
                  ? "bg-[#C5A059]/15 text-[#C5A059]" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              )}
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn("w-5 h-5 mr-3 transition-colors", isActive ? "text-[#C5A059]" : "group-hover:text-white")} />
                  <span className="text-sm font-medium">{item.name}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="sidebar-accent"
                      className="absolute right-0 top-2 bottom-2 w-1 bg-[#C5A059] rounded-l-full shadow-[0_0_10px_#C5A059]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className="bg-[#C5A059]/5 rounded-xl p-4 border border-[#C5A059]/10">
            <p className="text-[10px] text-[#C5A059] font-bold mb-1 uppercase tracking-wider">System Info</p>
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400 font-medium">Status: Optimal</p>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full mt-4 flex items-center px-4 py-3 text-slate-400 hover:text-white hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors group"
          >
            <LogOut className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
            <span className="text-sm font-medium">Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0 sticky top-0 z-10 shadow-sm shadow-slate-100/50">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              {navItems.find(i => i.path === location.pathname)?.name || 'Platform'}
            </h1>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative group hidden md:block">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#C5A059] transition-colors" />
              <input 
                type="text" 
                placeholder="Search legal records..." 
                className="bg-slate-50 border-slate-200 border rounded-full py-2.5 pl-10 pr-6 text-sm w-80 focus:ring-2 focus:ring-[#C5A059]/30 focus:border-[#C5A059]/50 transition-all outline-none"
              />
            </div>
            
            <button className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors">
              <Bell className="w-5 h-5 text-slate-500" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center space-x-3 border-l border-slate-200 pl-6">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800 leading-none">{profile?.displayName || 'User'}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-wider">{profile?.role || 'Guest'}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[#C5A059] font-bold text-lg shadow-sm">
                {(profile?.displayName || profile?.email || '?').charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 relative scroll-smooth bg-[#F8FAFC]">
          {children}
        </div>

        {/* Footer */}
        <footer className="h-10 bg-white border-t border-slate-200 px-8 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest shrink-0">
          <div>&copy; 2024 Kola Falade Esq. Platinum Suite</div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 shadow-[0_0_5px_#22c55e]"></span>
              Paystack Live
            </span>
            <span>Security: 256-bit AES</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

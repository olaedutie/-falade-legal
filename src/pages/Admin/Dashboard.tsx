import React, { useEffect, useState } from 'react';
import { collection, query, getDocs, orderBy, limit, where } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion } from 'motion/react';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreVertical,
  Gavel,
  Scale
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';

interface StatCardProps {
  label: string;
  value: string | number;
  subtext: string;
  icon: any;
  color: string;
}

function StatCard({ label, value, subtext, icon: Icon, color }: StatCardProps) {
  return (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm shadow-slate-100 space-y-4">
      <div className="flex items-center justify-between">
        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", color)}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
          <p className="text-3xl font-black text-slate-900 tracking-tighter">{value}</p>
        </div>
      </div>
      <p className="text-xs text-slate-500 font-medium">{subtext}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    revenue: 0,
    activeCases: 0,
    pendingBookings: 0,
    clients: 0
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [activeCases, setActiveCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch stats
        const bookingsSnap = await getDocs(collection(db, 'bookings'));
        const casesSnap = await getDocs(query(collection(db, 'cases'), where('status', '==', 'ongoing')));
        const usersSnap = await getDocs(query(collection(db, 'users'), where('role', '==', 'client')));
        
        let totalRevenue = 0;
        let pendingCount = 0;
        const bookingsList: any[] = [];
        
        // Fetch recent bookings
        const recentSnap = await getDocs(query(collection(db, 'bookings'), orderBy('createdAt', 'desc'), limit(5)));
        recentSnap.forEach(doc => bookingsList.push({ id: doc.id, ...doc.data() }));

        bookingsSnap.forEach(doc => {
          const data = doc.data();
          if (data.status === 'paid' || data.status === 'confirmed' || data.status === 'completed') {
            totalRevenue += data.amount || 0;
          }
          if (data.status === 'pending') pendingCount++;
        });

        // Fetch active cases
        const casesList: any[] = [];
        const activeCasesSnap = await getDocs(query(collection(db, 'cases'), limit(4)));
        activeCasesSnap.forEach(doc => casesList.push({ id: doc.id, ...doc.data() }));

        setStats({
          revenue: totalRevenue,
          activeCases: casesSnap.size,
          pendingBookings: pendingCount,
          clients: usersSnap.size
        });
        setRecentBookings(bookingsList);
        setActiveCases(casesList);
      } catch (e) {
        console.error("Error fetching admin stats", e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-full text-slate-400 font-bold uppercase tracking-widest text-xs animate-pulse">Loading Platform Intelligence...</div>;

  return (
    <div className="space-y-8">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard 
          label="Total Revenue" 
          value={`₦${stats.revenue.toLocaleString()}`} 
          subtext="Processed via Paystack" 
          icon={TrendingUp} 
          color="bg-green-50 text-green-600"
        />
        <StatCard 
          label="Ongoing Cases" 
          value={stats.activeCases} 
          subtext="Requires strategic attention" 
          icon={Scale} 
          color="bg-blue-50 text-blue-600"
        />
        <StatCard 
          label="Open Bookings" 
          value={stats.pendingBookings} 
          subtext="Awaiting coordination" 
          icon={Calendar} 
          color="bg-orange-50 text-orange-600"
        />
        <StatCard 
          label="Total Clients" 
          value={stats.clients} 
          subtext="Retained portfolio" 
          icon={Users} 
          color="bg-purple-50 text-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Bookings Table */}
        <div className="xl:col-span-2 bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-black text-slate-800 tracking-tight text-lg uppercase">Consultation Ledger</h3>
            <button className="text-[#C5A059] text-xs font-bold uppercase tracking-widest hover:underline">Full Audit</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#F8FAFC] text-[10px] uppercase text-slate-400 font-bold tracking-[0.15em]">
                <tr>
                  <th className="px-8 py-4">Beneficiary</th>
                  <th className="px-8 py-4">Service Class</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Transaction</th>
                  <th className="px-8 py-4">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50 transition-colors group cursor-default">
                    <td className="px-8 py-6">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold mr-4 group-hover:bg-[#C5A059] group-hover:text-white transition-colors">
                          {(booking.clientName || 'C').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{booking.clientName}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{booking.clientEmail}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-medium text-slate-600 italic serif">{booking.serviceType}</td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                        booking.status === 'paid' ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-700"
                      )}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase font-mono tracking-tighter">
                      {booking.paymentRef || 'REF-N/A'}
                    </td>
                    <td className="px-8 py-6 text-sm font-black text-slate-800 tabular-nums">
                      ₦{booking.amount?.toLocaleString()}
                    </td>
                  </tr>
                ))}
                {recentBookings.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs italic">
                      Zero transactions recorded in the current cycle.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Case Activity */}
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-black text-slate-800 tracking-tight text-lg uppercase">System Trajectory</h3>
            <Gavel className="w-5 h-5 text-[#C5A059]" />
          </div>
          
          <div className="space-y-8 flex-1">
            {activeCases.map((c, idx) => (
              <div key={c.id} className="relative pl-10">
                <div className={cn(
                  "absolute left-0 top-1 w-4 h-4 rounded-full border-4 border-white shadow-xl z-10",
                  c.status === 'ongoing' ? "bg-[#C5A059] shadow-[#C5A059]/20" : 
                  c.status === 'pending' ? "bg-blue-500 shadow-blue-500/20" : "bg-green-500"
                )} />
                {idx < activeCases.length - 1 && (
                   <div className="absolute left-2 top-5 bottom-[-2rem] w-[2px] bg-slate-100" />
                )}
                <p className={cn(
                  "text-[10px] font-black uppercase tracking-widest mb-1 outline-none",
                  c.status === 'ongoing' ? "text-[#C5A059]" : "text-slate-400"
                )}>
                  {c.status}
                </p>
                <h4 className="text-sm font-bold text-slate-800 leading-tight mb-1">{c.title}</h4>
                <p className="text-[10px] text-slate-400 font-medium">Updated {c.updatedAt ? format(new Date(c.updatedAt), 'MMM d, h:mm a') : 'Recently'}</p>
              </div>
            ))}
            {activeCases.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                 <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-200">
                    <Scale className="w-8 h-8" />
                 </div>
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed"> No active legal trajectories <br /> currently initialized.</p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-50">
            <button className="group w-full bg-[#0F172A] text-white py-4 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-slate-900/20 hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2">
              <span className="text-xl leading-none">+</span>
              Initialize Legal Case
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

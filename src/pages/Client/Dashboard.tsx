import React, { useEffect, useState } from 'react';
import { collection, query, getDocs, where, orderBy } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  Calendar, 
  CreditCard, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Plus
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

export default function ClientDashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      if (!user) return;
      try {
        const bookingsQuery = query(
          collection(db, 'bookings'), 
          where('clientId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const casesQuery = query(
          collection(db, 'cases'), 
          where('clientId', '==', user.uid),
          orderBy('updatedAt', 'desc')
        );

        const [bookingsSnap, casesSnap] = await Promise.all([
          getDocs(bookingsQuery),
          getDocs(casesQuery)
        ]);

        const bookingsList: any[] = [];
        bookingsSnap.forEach(doc => bookingsList.push({ id: doc.id, ...doc.data() }));
        
        const casesList: any[] = [];
        casesSnap.forEach(doc => casesList.push({ id: doc.id, ...doc.data() }));

        setBookings(bookingsList);
        setCases(casesList);
      } catch (e) {
        console.error("Error fetching client data", e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user]);

  if (loading) return <div className="flex items-center justify-center h-full text-slate-400 font-bold uppercase tracking-widest text-xs animate-pulse">Synchronizing Secure Data...</div>;

  const totalSpent = bookings.reduce((acc, b) => acc + (b.status === 'paid' ? b.amount : 0), 0);

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-gold/10 text-[#C5A059] flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
            <p className="text-3xl font-black text-slate-900 tracking-tighter">{cases.length}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Legal Matters</p>
            <p className="text-xs text-slate-500 mt-1">Ongoing representation</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <p className="text-3xl font-black text-slate-900 tracking-tighter">{bookings.filter(b => b.status === 'paid').length}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Confirmed Sessions</p>
            <p className="text-xs text-slate-500 mt-1">Consultations scheduled</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center">
              <CreditCard className="w-6 h-6" />
            </div>
            <p className="text-3xl font-black text-slate-900 tracking-tighter">₦{totalSpent.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Investment</p>
            <p className="text-xs text-slate-500 mt-1">Paystack verified payments</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bookings */}
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-black text-slate-800 tracking-tight text-lg uppercase">Booking History</h3>
            <Link to="/booking" className="bg-[#0F172A] text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-all">
              <Plus className="w-3 h-3" />
              New Session
            </Link>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[400px]">
             {bookings.length > 0 ? (
               <div className="divide-y divide-slate-50">
                 {bookings.map((booking) => (
                   <div key={booking.id} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[#C5A059]">
                          <Clock className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{booking.serviceType}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{booking.date} at {booking.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-slate-900 mb-1">₦{booking.amount?.toLocaleString()}</p>
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest",
                          booking.status === 'paid' ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-700"
                        )}>
                          {booking.status}
                        </span>
                      </div>
                   </div>
                 ))}
               </div>
             ) : (
               <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
                  <Calendar className="w-12 h-12 text-slate-100" />
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">No previous bookings found.</p>
               </div>
             )}
          </div>
        </div>

        {/* Legal Matters */}
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-8 border-b border-slate-50">
            <h3 className="font-black text-slate-800 tracking-tight text-lg uppercase">Legal Trajectories</h3>
          </div>
          <div className="flex-1 p-8 space-y-6">
            {cases.length > 0 ? (
              cases.map((c) => (
                <div key={c.id} className="p-6 rounded-[1.5rem] border border-slate-100 bg-slate-50/50 space-y-4 hover:border-[#C5A059]/30 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className={cn(
                        "px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest mb-2 inline-block",
                        c.status === 'ongoing' ? "bg-[#C5A059] text-white" : "bg-green-100 text-green-700"
                      )}>
                        {c.status}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 tracking-tight">{c.title}</h4>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium italic serif line-clamp-2">
                    {c.description || 'No detailed brief provided yet.'}
                  </p>
                  <div className="pt-4 border-t border-slate-200/50 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Updated {format(new Date(c.updatedAt), 'MMM d')}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-20">
                 <AlertCircle className="w-12 h-12 text-slate-100" />
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Your representative hasn't <br /> initialized any active cases yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

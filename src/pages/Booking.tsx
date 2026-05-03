import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePaystackPayment } from 'react-paystack';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock, CreditCard, ShieldCheck, MapPin, Scale } from 'lucide-react';
import { cn } from '../lib/utils';
import axios from 'axios';

const SERVICES = [
  { id: 'corp', name: 'Corporate Advisory', fee: 50000 },
  { id: 'prop', name: 'Real Estate / Property', fee: 120000 },
  { id: 'crim', name: 'Criminal Defense', fee: 150000 },
  { id: 'fam', name: 'Family Law / Probate', fee: 75000 },
  { id: 'gen', name: 'General Consultancy', fee: 20000 },
];

export default function Booking() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(SERVICES[4]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  // Paystack Config
  // @ts-ignore
  const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_...';
  
  const config = {
    reference: (new Date()).getTime().toString(),
    email: user?.email || '',
    amount: selectedService.fee * 100, // Kobo
    publicKey: publicKey,
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = async (reference: any) => {
    setIsProcessing(true);
    try {
      // 1. Verify payment on server
      const verifyRes = await axios.post('/api/payments/verify', { reference: reference.reference });
      
      if (verifyRes.data.success) {
        // 2. Save booking to Firestore
        await addDoc(collection(db, 'bookings'), {
          clientId: user?.uid,
          clientName: profile?.displayName || user?.displayName || user?.email,
          clientEmail: user?.email,
          serviceType: selectedService.name,
          amount: selectedService.fee,
          date,
          time,
          status: 'paid',
          paymentRef: reference.reference,
          createdAt: new Date().toISOString(),
        });
        
        navigate('/dashboard', { state: { message: 'Booking confirmed and payment verified.' } });
      } else {
        setError('Payment verification failed. Please contact support.');
      }
    } catch (e: any) {
      console.error(e);
      setError(e.response?.data?.error || 'Error completing booking.');
    } finally {
      setIsProcessing(false);
    }
  };

  const onClose = () => {
    setIsProcessing(false);
  };

  const handleCreateBooking = () => {
    if (!user) {
      navigate('/login?redirect=/booking');
      return;
    }
    if (!date || !time) {
      setError('Please select both date and time.');
      return;
    }
    setError('');
    setIsProcessing(true);
    // @ts-ignore
    initializePayment(onSuccess, onClose);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-32 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
        {/* Booking Form */}
        <div className="md:col-span-3 space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Schedule Consultation</h1>
            <p className="text-slate-500 font-medium">Select a service and secure your time slot.</p>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-bold animate-shake">
              {error}
            </div>
          )}

          <div className="space-y-6">
             <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Choose Service</label>
                <div className="grid grid-cols-1 gap-3">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedService(s)}
                      className={cn(
                        "flex items-center justify-between p-5 rounded-2xl border-2 transition-all text-left",
                        selectedService.id === s.id 
                          ? "border-[#C5A059] bg-[#C5A059]/5 shadow-lg shadow-[#C5A059]/10" 
                          : "border-slate-200 bg-white hover:border-slate-300"
                      )}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                          selectedService.id === s.id ? "bg-[#C5A059] text-white" : "bg-slate-100 text-slate-400"
                        )}>
                          <Scale className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{s.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Premium Legal Advisory</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900">₦{s.fee.toLocaleString()}</span>
                    </button>
                  ))}
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Consultation Date</label>
                  <div className="relative">
                    <CalendarIcon className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="date" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-white border-2 border-slate-200 rounded-2xl py-4 pl-12 pr-4 font-bold text-slate-700 focus:border-[#C5A059] transition-all outline-none" 
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Time Slot</label>
                  <div className="relative">
                    <Clock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select 
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-white border-2 border-slate-200 rounded-2xl py-4 pl-12 pr-4 font-bold text-slate-700 focus:border-[#C5A059] transition-all outline-none appearance-none"
                    >
                      <option value="">Select Time</option>
                      <option value="09:00">09:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                    </select>
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-200 shadow-xl shadow-slate-200/50 sticky top-32 space-y-8">
             <div className="pb-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="font-bold text-xl text-slate-900 tracking-tight">Order Summary</h2>
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
             </div>

             <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400 font-bold uppercase tracking-widest">Service</span>
                  <span className="text-slate-800 font-bold">{selectedService.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400 font-bold uppercase tracking-widest">Subtotal</span>
                  <span className="text-slate-800 font-bold">₦{selectedService.fee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400 font-bold uppercase tracking-widest">VAT (0%)</span>
                  <span className="text-slate-800 font-bold">₦0.00</span>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between">
                  <span className="text-slate-900 font-bold text-lg">Total Amount</span>
                  <span className="text-[#C5A059] font-black text-2xl tracking-tighter">₦{selectedService.fee.toLocaleString()}</span>
                </div>
             </div>

             <div className="pt-6 space-y-4">
                <button
                  onClick={handleCreateBooking}
                  disabled={isProcessing}
                  className={cn(
                    "w-full py-5 rounded-2xl text-lg font-black tracking-tight text-white transition-all flex items-center justify-center gap-3 active:scale-95 shadow-2xl",
                    isProcessing 
                      ? "bg-slate-400 cursor-not-allowed" 
                      : "bg-[#0F172A] hover:bg-slate-800 shadow-slate-900/20"
                  )}
                >
                  <CreditCard className="w-6 h-6" />
                  {isProcessing ? 'Processing Transaction...' : 'Pay with Paystack'}
                </button>
                <div className="flex items-center justify-center space-x-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest grayscale opacity-50">
                  <span>Secured by</span>
                  <span className="text-slate-500">PAYSTACK NIGERIA</span>
                </div>
             </div>

             <div className="p-4 bg-slate-50 rounded-2xl space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-slate-400 mt-1" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Location</p>
                    <p className="text-[10px] text-slate-500 leading-tight">Virtual via Zoom or physical at our Ikeja Office.</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Gavel, Shield, Scale, Clock, Globe, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-[#C5A059]/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Gavel className="w-8 h-8 text-[#C5A059]" />
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-slate-900 leading-none">Kola Falade Esq</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Attorney at Law</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-10 text-sm font-bold text-slate-600 uppercase tracking-widest">
            <a href="#services" className="hover:text-[#C5A059] transition-colors">Services</a>
            <a href="#about" className="hover:text-[#C5A059] transition-colors">About</a>
            <Link to="/login" className="hover:text-[#C5A059] transition-colors">Client Portal</Link>
            <Link 
              to="/booking" 
              className="px-6 py-3 bg-[#0F172A] text-white rounded-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-95"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20">
              <Shield className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Integrity. Excellence. Justice.</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.05] tracking-tight">
              Premium Legal <br />
              <span className="text-[#C5A059] italic serif">Counsel</span> for the <br />
              Nigeria Modern Era.
            </h1>
            
            <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
              Specialized advocacy in commercial litigation, property disputes, and corporate advisory. 
              We blend traditional legal expertise with modern efficiency.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/booking" className="px-8 py-5 bg-[#0F172A] text-white rounded-xl text-lg font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-2xl shadow-slate-900/20 active:scale-95">
                Secure Your Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/login" className="px-8 py-5 border border-slate-200 text-slate-800 rounded-xl text-lg font-bold flex items-center justify-center hover:bg-slate-50 transition-all">
                Access Case Portal
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="aspect-[4/5] bg-slate-100 rounded-[2rem] overflow-hidden shadow-2xl relative border-8 border-white">
               {/* Simplified placeholder representing professional imagery */}
               <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                  <div className="text-6xl text-slate-400 font-serif italic text-center p-12">
                    Professional Legal Representation
                  </div>
               </div>
               <div className="absolute bottom-10 left-10 p-6 bg-white/90 backdrop-blur rounded-2xl shadow-xl max-w-xs border border-white">
                  <p className="text-slate-800 font-bold mb-1 italic serif">"Justice Delayed is Justice Denied"</p>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Kola Falade, Founding Partner</p>
               </div>
            </div>
          </motion.div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -z-10 skew-x-12 transform origin-top" />
      </section>

      {/* Services Table/Grid */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight uppercase tracking-wider">Expertise Areas</h2>
            <div className="w-20 h-1.5 bg-[#C5A059] rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Corporate Law', desc: 'Enterprise registration, CAC compliance, and contract engineering.', price: '₦50,000' },
              { title: 'Property & Real Estate', desc: 'Title verification, deed documentation, and landlord-tenant litigation.', price: '₦120,000' },
              { title: 'Criminal Defense', desc: 'High-stakes advocacy and constitutional rights protection.', price: '₦150,000' },
              { title: 'Family Law', desc: 'Probate, estate planning, and matrimonial cause resolution.', price: '₦75,000' },
              { title: 'Arbitration/ADR', desc: 'Effective dispute resolution outside the conventional courtroom.', price: '₦100,000' },
              { title: 'General Consultancy', desc: 'One-on-one legal strategy and advisory session.', price: '₦20,000' }
            ].map((service, idx) => (
              <motion.div 
                key={service.title}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-2xl transition-all group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-white transition-colors duration-300">
                  <Scale className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#C5A059] transition-colors">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                   <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Base Fee</span>
                      <span className="text-lg font-bold text-slate-900">{service.price}</span>
                   </div>
                   <Link to="/booking" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#0F172A] hover:text-white transition-all">
                      <ChevronRight className="w-5 h-5" />
                   </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="py-12 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Cases Won', value: '450+' },
              { label: 'Years Experience', value: '18' },
              { label: 'Client Satisfaction', value: '98%' },
              { label: 'Lawyers', value: '12' }
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-4xl font-bold text-[#C5A059] mb-1 tracking-tight">{stat.value}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">{stat.label}</p>
              </div>
            ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <Gavel className="w-8 h-8 text-[#C5A059]" />
              <span className="font-bold text-xl text-slate-900">Kola Falade Esq</span>
            </div>
            <p className="text-slate-500 max-w-sm">
              Providing sophisticated legal solutions to individuals and corporate entities across Nigeria. Licensed practitioners with a heritage of success.
            </p>
            <div className="flex space-x-4">
              {/* Social icons placeholder */}
              <div className="w-10 h-10 rounded-lg bg-slate-100 animate-pulse"></div>
              <div className="w-10 h-10 rounded-lg bg-slate-100 animate-pulse"></div>
              <div className="w-10 h-10 rounded-lg bg-slate-100 animate-pulse"></div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Firm Info</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li><Link to="/about" className="hover:text-[#C5A059]">About Us</Link></li>
              <li><Link to="/team" className="hover:text-[#C5A059]">Legal Team</Link></li>
              <li><Link to="/careers" className="hover:text-[#C5A059]">Careers</Link></li>
              <li><Link to="/news" className="hover:text-[#C5A059]">Legal Blog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Ikeja Office</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              12, Adegbola Street (2nd Floor),<br />
              Anifowoshe, Ikeja,<br />
              Lagos State, Nigeria.<br />
              <br />
              <span className="font-bold text-slate-800">Phone:</span> 08023513201; 08034366262<br />
              <span className="font-bold text-slate-800">Email:</span> mkjfaladeesq@gmail.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Award, ShieldCheck, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, 'settings', 'home');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setData(docSnap.data());
        }
      } catch (error) {
        console.error("Error fetching home data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  // Fallbacks if data is missing
  const heroTitle = data?.heroTitle || 'Empowering Minds, Enriching Lives.';
  const heroSubtitle = data?.heroSubtitle || 'Pioneering excellence in education at the heart of Meerut. We blend traditional values with modern innovation to shape the global leaders of tomorrow.';
  const admissionBadge = data?.admissionBadge || 'Admission Open 2026-27';
  const heroImageUrl = data?.heroImageUrl || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop';
  
  const aboutTitle = data?.aboutTitle || 'Welcome to L. S. International School';
  const aboutText = data?.aboutText || 'Located on Pachgaon Garh Road, Meerut, we are dedicated to providing a holistic educational experience that empowers students to reach their full potential.';
  const aboutImageUrl = data?.aboutImageUrl || 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop';
  
  const statLegacy = data?.statLegacy || '15+';
  const statResult = data?.statResult || '100%';
  const statClasses = data?.statClasses || '50+';
  const statSecurity = data?.statSecurity || 'Secure';
  
  const chairmanName = data?.chairmanName || 'Mr. Chairman Name';
  const chairmanMessage = data?.chairmanMessage || 'Our mission is to provide an environment that stimulates and challenges each child\'s intellect while nurturing their creativity and character. We prepare our students not just for exams, but for life.';
  const principalName = data?.principalName || 'Mrs. Principal Name';
  const principalMessage = data?.principalMessage || 'Education is a shared commitment between dedicated teachers, motivated students, and enthusiastic parents. Together we create a foundation for lifelong learning.';

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image / Overlay */}
        <div className="absolute inset-0 z-0 opacity-10 blur-xl bg-slate-200">
          <img 
            src={heroImageUrl} 
            alt="School Campus" 
            className="w-full h-full object-cover mix-blend-overlay"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
              {admissionBadge}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
              {heroTitle.split(',').map((part: string, idx: number, arr: string[]) => (
                <React.Fragment key={idx}>
                  {part}{idx < arr.length - 1 ? ',' : ''}
                  {idx === 0 && <br className="hidden md:block" />}
                </React.Fragment>
              ))}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
              {heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/admissions" 
                className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-opacity-90 text-white rounded-full font-semibold text-lg transition-all shadow-lg flex items-center justify-center gap-2 border-none"
              >
                Enroll Now <ArrowRight size={20} />
              </Link>
              <Link 
                to="/about" 
                className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-slate-100 text-slate-900 border border-slate-300 rounded-full font-semibold text-lg transition-all flex items-center justify-center"
              >
                Explore Campus
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats / Features Bar */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="glass-panel p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <BookOpen className="text-primary" size={28} />
            </div>
            <div>
              <h3 className="font-extrabold text-primary text-xl">{statLegacy}</h3>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Years Legacy</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Users className="text-accent" size={28} />
            </div>
            <div>
              <h3 className="font-extrabold text-primary text-xl">{statResult}</h3>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Result</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
              <Award className="text-emerald-600" size={28} />
            </div>
            <div>
              <h3 className="font-extrabold text-primary text-xl">{statClasses}</h3>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Smart Classes</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="text-rose-600" size={28} />
            </div>
            <div>
              <h3 className="font-extrabold text-primary text-xl">{statSecurity}</h3>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">CCTV in Campus</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-slate-200">
                <img 
                  src={aboutImageUrl} 
                  alt="About Campus" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-2xl shadow-xl hidden md:block max-w-xs">
                <p className="text-white font-extrabold text-3xl mb-2">{statLegacy}</p>
                <p className="text-white/80 text-sm font-medium">Of Educational Excellence</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                {aboutTitle}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">
                {aboutText}
              </p>
              <ul className="space-y-4 pt-2">
                {[
                  "Focus on Spoken English and Communication",
                  "Dedicated and highly experienced teaching staff",
                  "Modern infrastructure with CCTV surveillance",
                  "Comprehensive focus on sports and co-curricular activities"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1 bg-accent/10 p-1 rounded-full shrink-0">
                      <ShieldCheck size={16} className="text-accent" />
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link to="/about" className="text-primary font-bold hover:text-opacity-80 flex items-center gap-2">
                  Read Our Full Story <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Messages */}
      <section className="py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Leadership Messages</h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="glass-panel p-8 relative">
              <div className="flex items-center gap-6 mb-6">
                <div className="h-20 w-20 rounded-xl overflow-hidden shadow-sm shrink-0">
                   <div className="w-full h-full bg-emerald-500/10 flex items-center justify-center">
                     <Users className="text-emerald-600" size={32} />
                   </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Chairman's Message</h3>
                  <p className="text-emerald-600 font-bold text-sm">{chairmanName}</p>
                </div>
              </div>
              <p className="text-slate-600 italic relative z-10 font-medium whitespace-pre-line">
                "{chairmanMessage}"
              </p>
            </div>
            
            <div className="glass-panel p-8 relative">
              <div className="flex items-center gap-6 mb-6">
                <div className="h-20 w-20 rounded-xl overflow-hidden shadow-sm shrink-0">
                   <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                     <Users className="text-primary" size={32} />
                   </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Principal's Message</h3>
                  <p className="text-primary font-bold text-sm">{principalName}</p>
                </div>
              </div>
              <p className="text-slate-600 italic relative z-10 font-medium whitespace-pre-line">
                "{principalMessage}"
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

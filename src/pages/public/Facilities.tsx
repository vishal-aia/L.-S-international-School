import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Monitor, BookOpen, Music, Microscope, Gamepad2, Bus, Star, Shield, Heart, Loader2 } from 'lucide-react';

interface Facility {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

const AVAILABLE_ICONS: Record<string, any> = {
  Monitor, Microscope, BookOpen, Gamepad2, Music, Bus, Star, Shield, Heart
};

export default function Facilities() { 
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'facilities'));
        const fetched: Facility[] = [];
        querySnapshot.forEach((doc) => {
          fetched.push({ id: doc.id, ...doc.data() } as Facility);
        });
        setFacilities(fetched);
      } catch (error) {
        console.error("Error fetching facilities:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFacilities();
  }, []);

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">World-Class Facilities</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            We provide a modern, safe, and stimulating environment to support the holistic development of our students.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={48} /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac) => {
              const Icon = AVAILABLE_ICONS[fac.iconName] || Star;
              return (
                <div key={fac.id} className="glass-panel p-8 text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="h-20 w-20 mx-auto rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6">
                    <Icon size={40} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{fac.title}</h3>
                  <p className="text-slate-600 font-medium">{fac.desc}</p>
                </div>
              );
            })}

            {facilities.length === 0 && (
              <div className="col-span-full py-20 text-center glass-panel">
                <Star size={48} className="mx-auto text-slate-400 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">Facilities</h3>
                <p className="text-slate-600">We are currently updating our facilities list. Check back soon.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  ); 
}

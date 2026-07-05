import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Users, Loader2 } from 'lucide-react';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export default function Faculty() { 
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'staff'));
        const fetched: StaffMember[] = [];
        querySnapshot.forEach((doc) => {
          fetched.push({ id: doc.id, ...doc.data() } as StaffMember);
        });
        setStaff(fetched);
      } catch (error) {
        console.error("Error fetching staff:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStaff();
  }, []);

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Our Faculty</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Meet our dedicated and experienced teaching staff.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={48} /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {staff.map((member) => (
              <div key={member.id} className="glass-panel p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border-4 border-white shadow-md bg-slate-100">
                  <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
              </div>
            ))}

            {staff.length === 0 && (
              <div className="col-span-full py-20 text-center glass-panel">
                <Users size={48} className="mx-auto text-slate-400 mb-4" />
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Dedicated Educators</h2>
                <p className="text-slate-600 font-medium max-w-2xl mx-auto">
                  Our faculty consists of highly qualified professionals dedicated to nurturing the potential of every student. We are updating this section.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  ); 
}

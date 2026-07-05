import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Clock } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Topbar() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, 'settings', 'home');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setData(docSnap.data());
        }
      } catch (error) {
        console.error("Error fetching topbar data:", error);
      }
    };
    fetchData();
  }, []);

  const admissionBadge = data?.admissionBadge || 'Admissions Open 2026-27';
  const contactPhone = data?.contactPhone || '+91 8218782517';
  const contactEmail = data?.contactEmail || 'info@lsinternational.edu';

  return (
    <div className="bg-primary/95 text-white/90 text-xs py-2 hidden md:block border-b border-white/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-12 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Phone size={14} className="text-accent" />
            <span className="font-medium">{contactPhone}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail size={14} className="text-accent" />
            <span className="font-medium">{contactEmail}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock size={14} className="text-accent" />
            <span className="font-medium">Mon - Sat: 8:00 AM - 3:00 PM</span>
          </div>
        </div>
        <div className="flex items-center space-x-6 font-medium">
          <Link to="/admissions" className="hover:text-white transition-colors">{admissionBadge}</Link>
          <Link to="/career" className="hover:text-white transition-colors">Careers</Link>
        </div>
      </div>
    </div>
  );
}

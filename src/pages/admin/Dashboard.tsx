import { useState, useEffect } from 'react';
import { collection, getCountFromServer } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Users, BookOpen, MessageSquare, Image as ImageIcon } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    students: 1250,
    faculty: 85,
    enquiries: 0,
    gallery: 0
  });

  useEffect(() => {
    // In a real app, we would fetch actual counts from Firestore
    // For now, using mock data for the first two and trying to fetch for the others if they exist
    const fetchStats = async () => {
      try {
        const enquiriesSnap = await getCountFromServer(collection(db, 'messages'));
        const gallerySnap = await getCountFromServer(collection(db, 'gallery'));
        
        setStats(prev => ({
          ...prev,
          enquiries: enquiriesSnap.data().count,
          gallery: gallerySnap.data().count
        }));
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    
    fetchStats();
  }, []);

  const statCards = [
    { name: 'Total Students', value: stats.students, icon: Users, color: 'bg-blue-500' },
    { name: 'Faculty Members', value: stats.faculty, icon: BookOpen, color: 'bg-emerald-500' },
    { name: 'New Enquiries', value: stats.enquiries, icon: MessageSquare, color: 'bg-amber-500' },
    { name: 'Gallery Items', value: stats.gallery, icon: ImageIcon, color: 'bg-indigo-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.color} text-white`}>
                  <Icon size={24} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-500">{stat.name}</p>
                  <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Recent Enquiries */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Enquiries</h3>
          <div className="text-center py-10 text-slate-500">
            No recent enquiries found.
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 border border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors">
              <ImageIcon className="mb-2" size={24} />
              <span className="text-sm font-medium">Upload Image</span>
            </button>
            <button className="p-4 border border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors">
              <MessageSquare className="mb-2" size={24} />
              <span className="text-sm font-medium">View Messages</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

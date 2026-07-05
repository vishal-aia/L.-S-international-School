import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Save, Plus, Trash2, Loader2, Monitor, BookOpen, Music, Microscope, Gamepad2, Bus, Star, Shield, Heart } from 'lucide-react';

interface Facility {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

const AVAILABLE_ICONS = [
  { name: 'Monitor', icon: Monitor },
  { name: 'Microscope', icon: Microscope },
  { name: 'BookOpen', icon: BookOpen },
  { name: 'Gamepad2', icon: Gamepad2 },
  { name: 'Music', icon: Music },
  { name: 'Bus', icon: Bus },
  { name: 'Star', icon: Star },
  { name: 'Shield', icon: Shield },
  { name: 'Heart', icon: Heart },
];

export default function ManageFacilities() {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({ title: '', desc: '', iconName: 'Monitor' });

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

  useEffect(() => {
    fetchFacilities();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      await addDoc(collection(db, 'facilities'), {
        title: formData.title,
        desc: formData.desc,
        iconName: formData.iconName,
        createdAt: new Date()
      });
      
      setFormData({ title: '', desc: '', iconName: 'Monitor' });
      fetchFacilities();
    } catch (error) {
      console.error("Error adding facility:", error);
      alert('Failed to add facility');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this facility?')) return;
    try {
      await deleteDoc(doc(db, 'facilities', id));
      fetchFacilities();
    } catch (error) {
      console.error("Error deleting facility:", error);
      alert('Failed to delete facility');
    }
  };

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800">Manage Facilities</h2>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Add New Facility</h3>
        <form onSubmit={handleAdd} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Facility Title</label>
              <input type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Select Icon</label>
              <select value={formData.iconName} onChange={(e) => setFormData({...formData, iconName: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none">
                {AVAILABLE_ICONS.map(icon => (
                  <option key={icon.name} value={icon.name}>{icon.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
            <textarea value={formData.desc} onChange={(e) => setFormData({...formData, desc: e.target.value})} rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none resize-none" required></textarea>
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="flex items-center gap-2 bg-primary hover:bg-opacity-90 text-white px-6 py-2 rounded-xl font-bold transition-colors disabled:opacity-70">
              {saving ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
              Add Facility
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Current Facilities</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((fac) => {
            const IconData = AVAILABLE_ICONS.find(i => i.name === fac.iconName) || AVAILABLE_ICONS[0];
            const Icon = IconData.icon;
            
            return (
              <div key={fac.id} className="border border-slate-200 rounded-xl p-6 text-center hover:shadow-md transition-shadow relative">
                <button onClick={() => handleDelete(fac.id)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors">
                  <Trash2 size={16} />
                </button>
                <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon size={32} className="text-primary" />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{fac.title}</h4>
                <p className="text-slate-500 text-sm">{fac.desc}</p>
              </div>
            );
          })}
          {facilities.length === 0 && <p className="text-slate-500 col-span-full">No facilities added yet.</p>}
        </div>
      </div>
    </div>
  );
}

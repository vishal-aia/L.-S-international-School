import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../lib/firebase';
import { Save, Plus, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export default function ManageStaff() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({ name: '', role: '' });
  const [imageFile, setImageFile] = useState<File | null>(null);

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

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) return alert('Please select an image');
    setSaving(true);
    
    try {
      const imageRef = ref(storage, `staff/${Date.now()}_${imageFile.name}`);
      await uploadBytes(imageRef, imageFile);
      const imageUrl = await getDownloadURL(imageRef);

      await addDoc(collection(db, 'staff'), {
        name: formData.name,
        role: formData.role,
        imageUrl,
        createdAt: new Date()
      });
      
      setFormData({ name: '', role: '' });
      setImageFile(null);
      fetchStaff();
    } catch (error) {
      console.error("Error adding staff:", error);
      alert('Failed to add staff member');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this staff member?')) return;
    try {
      await deleteDoc(doc(db, 'staff', id));
      fetchStaff();
    } catch (error) {
      console.error("Error deleting staff:", error);
      alert('Failed to delete staff member');
    }
  };

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800">Manage Faculty & Staff</h2>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Add New Staff Member</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Designation / Role</label>
            <input type="text" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-slate-700 mb-2">Photo</label>
            <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-colors" required />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button type="submit" disabled={saving || !imageFile} className="flex items-center gap-2 bg-primary hover:bg-opacity-90 text-white px-6 py-2 rounded-xl font-bold transition-colors disabled:opacity-70">
              {saving ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
              Add Staff
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Current Staff</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {staff.map((s) => (
            <div key={s.id} className="border border-slate-200 rounded-xl p-4 flex flex-col items-center text-center">
              <img src={s.imageUrl} alt={s.name} className="w-24 h-24 rounded-full object-cover mb-4 shadow-sm bg-slate-100" />
              <h4 className="font-bold text-slate-900">{s.name}</h4>
              <p className="text-slate-500 text-sm mb-4">{s.role}</p>
              <button onClick={() => handleDelete(s.id)} className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors mt-auto">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {staff.length === 0 && <p className="text-slate-500 col-span-full">No staff members found.</p>}
        </div>
      </div>
    </div>
  );
}

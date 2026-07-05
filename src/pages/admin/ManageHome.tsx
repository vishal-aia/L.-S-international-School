import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../lib/firebase';
import { Save, Image as ImageIcon, Loader2 } from 'lucide-react';

export default function ManageHome() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  const [formData, setFormData] = useState({
    heroTitle: 'Empowering Minds, Enriching Lives.',
    heroSubtitle: 'Pioneering excellence in education at the heart of Meerut. We blend traditional values with modern innovation to shape the global leaders of tomorrow.',
    admissionBadge: 'Admission Open 2026-27',
    aboutTitle: 'Welcome to L. S. International School',
    aboutText: 'Located on Pachgaon Garh Road, Meerut, we are dedicated to providing a holistic educational experience that empowers students to reach their full potential.',
    chairmanName: 'Mr. Chairman Name',
    chairmanMessage: 'Our mission is to provide an environment that stimulates and challenges each child\'s intellect while nurturing their creativity and character. We prepare our students not just for exams, but for life.',
    principalName: 'Mrs. Principal Name',
    principalMessage: 'Education is a shared commitment between dedicated teachers, motivated students, and enthusiastic parents. Together we create a foundation for lifelong learning.',
    statLegacy: '15+',
    statResult: '100%',
    statClasses: '50+',
    statSecurity: 'Secure',
    contactPhone: '+91 8218782517',
    contactEmail: 'info@lsinternational.edu',
    contactAddress: 'Pachgaon Garh Road, Meerut, Uttar Pradesh',
    heroImageUrl: '',
    aboutImageUrl: ''
  });

  const [heroImageFile, setHeroImageFile] = useState<File | null>(null);
  const [aboutImageFile, setAboutImageFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const docRef = doc(db, 'settings', 'home');
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setFormData(prev => ({ ...prev, ...docSnap.data() }));
        }
      } catch (error) {
        console.error("Error fetching home data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchHomeData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'hero' | 'about') => {
    if (e.target.files && e.target.files[0]) {
      if (type === 'hero') setHeroImageFile(e.target.files[0]);
      if (type === 'about') setAboutImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: '', type: '' });
    
    try {
      let finalHeroUrl = formData.heroImageUrl;
      let finalAboutUrl = formData.aboutImageUrl;

      // Upload Hero Image if changed
      if (heroImageFile) {
        const heroRef = ref(storage, `home/hero_${Date.now()}`);
        await uploadBytes(heroRef, heroImageFile);
        finalHeroUrl = await getDownloadURL(heroRef);
      }

      // Upload About Image if changed
      if (aboutImageFile) {
        const aboutRef = ref(storage, `home/about_${Date.now()}`);
        await uploadBytes(aboutRef, aboutImageFile);
        finalAboutUrl = await getDownloadURL(aboutRef);
      }

      const dataToSave = {
        ...formData,
        heroImageUrl: finalHeroUrl,
        aboutImageUrl: finalAboutUrl,
        updatedAt: new Date()
      };

      await setDoc(doc(db, 'settings', 'home'), dataToSave);
      
      setFormData(dataToSave as any);
      setHeroImageFile(null);
      setAboutImageFile(null);
      
      setMessage({ text: 'Home page content updated successfully!', type: 'success' });
    } catch (error) {
      console.error("Error updating home data:", error);
      setMessage({ text: 'Failed to update content. Please try again.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>;
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Manage Home Page</h2>
      </div>

      {message.text && (
        <div className={`p-4 rounded-xl font-medium ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Hero Section Edit */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Hero Section</h3>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Admission Badge (e.g. Admission Open 2026-27)</label>
            <input type="text" name="admissionBadge" value={formData.admissionBadge} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Hero Title</label>
            <input type="text" name="heroTitle" value={formData.heroTitle} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Hero Subtitle</label>
            <textarea name="heroSubtitle" value={formData.heroSubtitle} onChange={handleChange} rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none resize-none" required></textarea>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Hero Background Image</label>
            <div className="flex items-center gap-4">
              {formData.heroImageUrl && !heroImageFile && (
                <div className="h-20 w-32 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0">
                  <img src={formData.heroImageUrl} alt="Current Hero" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex-1">
                <input type="file" accept="image/*" onChange={(e) => handleImageChange(e, 'hero')} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-colors" />
                <p className="text-xs text-slate-500 mt-1">Leave empty to keep current image. Upload a high-quality landscape image.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section Edit */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Stats Section</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Years Legacy (e.g. 15+)</label>
              <input type="text" name="statLegacy" value={formData.statLegacy} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Result (e.g. 100%)</label>
              <input type="text" name="statResult" value={formData.statResult} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Smart Classes (e.g. 50+)</label>
              <input type="text" name="statClasses" value={formData.statClasses} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Security (e.g. Secure)</label>
              <input type="text" name="statSecurity" value={formData.statSecurity} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
            </div>
          </div>
        </div>

        {/* About Section Edit */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-2">About Section (Home)</h3>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">About Title</label>
            <input type="text" name="aboutTitle" value={formData.aboutTitle} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">About Text</label>
            <textarea name="aboutText" value={formData.aboutText} onChange={handleChange} rows={4} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none resize-none" required></textarea>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">About Image</label>
            <div className="flex items-center gap-4">
              {formData.aboutImageUrl && !aboutImageFile && (
                <div className="h-20 w-32 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0">
                  <img src={formData.aboutImageUrl} alt="Current About" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex-1">
                <input type="file" accept="image/*" onChange={(e) => handleImageChange(e, 'about')} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-colors" />
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Section Edit */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Leadership Messages</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800">Chairman</h4>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Name</label>
                <input type="text" name="chairmanName" value={formData.chairmanName} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none text-sm" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
                <textarea name="chairmanMessage" value={formData.chairmanMessage} onChange={handleChange} rows={5} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none resize-none text-sm" required></textarea>
              </div>
            </div>

            <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800">Principal</h4>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Name</label>
                <input type="text" name="principalName" value={formData.principalName} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none text-sm" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
                <textarea name="principalMessage" value={formData.principalMessage} onChange={handleChange} rows={5} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none resize-none text-sm" required></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information Edit */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Contact Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Contact Phone</label>
              <input type="text" name="contactPhone" value={formData.contactPhone} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Contact Email</label>
              <input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-slate-700 mb-2">Contact Address</label>
              <input type="text" name="contactAddress" value={formData.contactAddress} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary outline-none" required />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-primary hover:bg-opacity-90 text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-md disabled:opacity-70"
          >
            {saving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
            {saving ? 'Saving Changes...' : 'Save All Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}

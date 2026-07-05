import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, Loader2 } from 'lucide-react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../lib/firebase';

interface GalleryImage {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export default function Gallery() { 
  const [activeTab, setActiveTab] = useState('All');
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetched: GalleryImage[] = [];
        querySnapshot.forEach((doc) => {
          fetched.push({ id: doc.id, ...doc.data() } as GalleryImage);
        });
        setImages(fetched);
      } catch (error) {
        console.error("Error fetching images:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchImages();
  }, []);

  const filteredImages = activeTab === 'All' ? images : images.filter(img => img.category === activeTab);
  
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Photo Gallery</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Take a glimpse into the vibrant life, events, and modern infrastructure of L. S. International School.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Campus', 'Events', 'Sports', 'Academics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeTab === tab 
                  ? 'bg-primary text-white shadow-md border-none' 
                  : 'glass-panel text-slate-600 hover:text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={48} /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((img) => (
              <div key={img.id} className="glass-panel group overflow-hidden p-2">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-200">
                  <img 
                    src={img.imageUrl} 
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                    <ImageIcon size={32} className="mb-2" />
                    <span className="font-bold text-lg">{img.title}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredImages.length === 0 && (
              <div className="col-span-full py-20 text-center glass-panel">
                <ImageIcon size={48} className="mx-auto text-slate-400 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">No Images Found</h3>
                <p className="text-slate-600">We are updating our gallery. Please check back later.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  ); 
}

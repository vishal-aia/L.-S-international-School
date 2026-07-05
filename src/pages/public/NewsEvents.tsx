import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Calendar, Clock, ChevronRight } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  imageUrl?: string;
}

export default function NewsEvents() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedNews: NewsItem[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          fetchedNews.push({
            id: doc.id,
            title: data.title,
            content: data.content,
            date: data.date,
            imageUrl: data.imageUrl || null,
          });
        });
        setNews(fetchedNews);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">News & Events</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Stay updated with the latest happenings, announcements, and upcoming events at L. S. International School.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item) => (
              <div key={item.id} className="glass-panel group overflow-hidden flex flex-col">
                <div className="relative aspect-video bg-slate-200 overflow-hidden rounded-t-xl">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary/10">
                      <Calendar size={48} className="text-primary/50" />
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-sm text-primary font-bold mb-3">
                    <Clock size={16} />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">{item.title}</h3>
                  <p className="text-slate-600 font-medium mb-6 line-clamp-3 flex-grow">{item.content}</p>
                  <button className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all mt-auto w-max">
                    Read More <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}

            {news.length === 0 && (
              <div className="col-span-full text-center py-20 glass-panel">
                <Calendar size={48} className="mx-auto text-slate-400 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">No News Found</h3>
                <p className="text-slate-600">Check back later for updates and announcements.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

import { BookOpen } from 'lucide-react';
export default function Career() { 
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Career</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Join our team of passionate educators and professionals.
          </p>
        </div>
        <div className="glass-panel p-12 text-center">
          <BookOpen size={48} className="mx-auto text-emerald-500 mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Current Openings</h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto">
            There are currently no open positions. Please check back later or drop your resume at our email.
          </p>
        </div>
      </div>
    </div>
  ); 
}

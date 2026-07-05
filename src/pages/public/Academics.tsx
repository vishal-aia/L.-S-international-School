import { BookOpen } from 'lucide-react';
export default function Academics() { 
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Academics</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            A comprehensive curriculum designed to build a strong foundation for future success.
          </p>
        </div>
        <div className="glass-panel p-12 text-center">
          <BookOpen size={48} className="mx-auto text-primary mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Curriculum Details</h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto">
            Following the CBSE pattern, our academics focus on experiential learning and holistic development.
            More details will be updated here shortly.
          </p>
        </div>
      </div>
    </div>
  ); 
}

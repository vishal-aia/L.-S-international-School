import { Award } from 'lucide-react';
export default function Achievements() { 
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Achievements</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Celebrating the success and accolades of our students and staff.
          </p>
        </div>
        <div className="glass-panel p-12 text-center">
          <Award size={48} className="mx-auto text-accent mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Excellence Awarded</h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto">
            Our students consistently excel in academics, sports, and co-curricular activities at district and state levels.
          </p>
        </div>
      </div>
    </div>
  ); 
}

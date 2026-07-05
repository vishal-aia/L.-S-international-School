import { Users } from 'lucide-react';
export default function StudentCorner() { 
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Student Corner</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Resources and updates for our students.
          </p>
        </div>
        <div className="glass-panel p-12 text-center">
          <Users size={48} className="mx-auto text-accent mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Student Resources</h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto">
            Assignments, syllabus updates, and important announcements will be posted here.
          </p>
        </div>
      </div>
    </div>
  ); 
}

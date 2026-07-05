import { BookOpen, Users, ShieldCheck, Target } from 'lucide-react';

export default function About() { 
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">About Us</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Discover our mission, vision, and the core values that drive educational excellence at L. S. International School.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="glass-panel p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="text-primary" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Our Mission</h2>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed">
              To provide a nurturing, activity-based learning environment that challenges students intellectually while fostering strong character, creativity, and a sense of global responsibility. We are committed to developing confident, independent thinkers prepared for the future.
            </p>
          </div>

          <div className="glass-panel p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <BookOpen className="text-accent" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Our Vision</h2>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed">
              To be the premier educational institution in Meerut, recognized for our commitment to holistic development, innovative teaching methodologies, and a deep-rooted respect for traditional values blended with modern advancements.
            </p>
          </div>
        </div>

        <div className="glass-panel p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8 tracking-tight text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 mx-auto rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                <ShieldCheck className="text-emerald-600" size={32} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Safe Campus</h3>
              <p className="text-sm text-slate-600 font-medium">100% CCTV surveillance across the entire premises for complete peace of mind.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Users className="text-primary" size={32} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Expert Faculty</h3>
              <p className="text-sm text-slate-600 font-medium">Highly qualified and experienced teachers dedicated to student success.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Target className="text-accent" size={32} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Spoken English</h3>
              <p className="text-sm text-slate-600 font-medium">Special emphasis on communication skills and fluent English speaking.</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 mx-auto rounded-full bg-rose-500/10 flex items-center justify-center mb-4">
                <BookOpen className="text-rose-600" size={32} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">CBSE Pattern</h3>
              <p className="text-sm text-slate-600 font-medium">Curriculum strictly following CBSE guidelines and modern pedagogy.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  ); 
}

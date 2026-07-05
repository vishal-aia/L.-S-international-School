import { FileText, CalendarCheck, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Admissions() { 
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Admissions Open 2024-25</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Join the L. S. International School family. We are now accepting applications for the upcoming academic session.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-panel p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight flex items-center gap-2">
                <FileText className="text-primary" /> Admission Process
              </h2>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Registration</h3>
                    <p className="text-slate-600 font-medium">Fill out the registration form available at the school office or submit an enquiry online.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Interaction / Test</h3>
                    <p className="text-slate-600 font-medium">Registered candidates will be called for an informal interaction or a written test depending on the class applied for.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Document Submission</h3>
                    <p className="text-slate-600 font-medium">Submit required documents including Date of Birth certificate, previous school marksheet, and photographs.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold">4</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Fee Payment</h3>
                    <p className="text-slate-600 font-medium">Complete the admission process by submitting the admission fee and first quarter fees.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="glass-panel p-8 bg-primary/5 border-primary/20">
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">Need Help?</h3>
              <p className="text-slate-600 font-medium mb-6">
                Our admission counselors are ready to help you with any queries regarding the admission process.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <MapPin className="text-accent" size={20} />
                  <span className="text-slate-700 font-medium">School Reception, Meerut</span>
                </div>
                <div className="flex items-center gap-3">
                  <CalendarCheck className="text-accent" size={20} />
                  <span className="text-slate-700 font-medium">Mon-Sat, 8:00 AM to 2:00 PM</span>
                </div>
              </div>
              <Link to="/contact" className="block w-full text-center bg-primary text-white font-medium py-3 rounded-xl hover:bg-opacity-90 transition-colors">
                Contact Us Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  ); 
}

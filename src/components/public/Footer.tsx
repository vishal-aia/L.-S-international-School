import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-md text-slate-600 pt-16 pb-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & About */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl text-primary tracking-tight">L. S. International</span>
              <span className="text-sm text-accent font-bold tracking-wider">SCHOOL</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500 font-medium">
              Empowering students with quality education, modern facilities, and a holistic approach to foster future leaders in a dynamic world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                <Facebook size={18} />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                <Twitter size={18} />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                <Instagram size={18} />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Admissions', path: '/admissions' },
                { name: 'Academics', path: '/academics' },
                { name: 'Facilities', path: '/facilities' },
                { name: 'Gallery', path: '/gallery' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2">
                    <ArrowRight size={14} className="text-accent" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm font-medium">
                <MapPin className="text-primary shrink-0 mt-0.5" size={18} />
                <span>Pachgaon, Garh Road, Meerut, Uttar Pradesh, India.</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-medium">
                <Phone className="text-primary shrink-0" size={18} />
                <span>+91 8218782517</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-medium">
                <Mail className="text-primary shrink-0" size={18} />
                <span>info@lsinternational.edu</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Newsletter</h3>
            <p className="text-sm text-slate-500 mb-4 font-medium">
              Subscribe to our newsletter to get the latest updates and news.
            </p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-primary w-full"
                required
              />
              <button 
                type="submit" 
                className="bg-primary hover:bg-opacity-90 text-white font-medium rounded-lg px-4 py-3 text-sm transition-colors w-full border-none"
              >
                Subscribe Now
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-medium text-slate-400">
            &copy; {new Date().getFullYear()} L. S. International School. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs font-medium text-slate-400">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

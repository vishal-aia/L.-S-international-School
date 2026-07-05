import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-transparent min-h-[80vh] flex items-center justify-center py-16 px-4">
      <div className="glass-panel p-12 md:p-16 max-w-xl text-center w-full">
        <h1 className="text-8xl font-extrabold text-primary mb-6">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Page Not Found</h2>
        <p className="text-slate-600 font-medium mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-xl font-bold transition-colors shadow-md border-none"
        >
          <Home size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}

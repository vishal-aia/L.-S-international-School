import { Outlet } from 'react-router-dom';
import Navbar from '../public/Navbar';
import Footer from '../public/Footer';
import Topbar from '../public/Topbar';

export function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800 font-sans">
      <Topbar />
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

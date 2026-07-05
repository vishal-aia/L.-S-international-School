import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Settings, 
  Image as ImageIcon, 
  FileText, 
  LogOut, 
  Users, 
  Calendar,
  MessageSquare,
  Award,
  BookOpen,
  ShieldCheck
} from 'lucide-react';
import { cn } from '../../lib/utils';

const sidebarLinks = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Home Page', path: '/admin/home', icon: Settings },
  { name: 'Facilities', path: '/admin/facilities', icon: ShieldCheck },
  { name: 'Gallery', path: '/admin/gallery', icon: ImageIcon },
  { name: 'News & Events', path: '/admin/news', icon: FileText },
  { name: 'Faculty', path: '/admin/faculty', icon: Users },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="h-16 flex items-center justify-center bg-slate-950 font-bold text-white text-lg px-4 border-b border-slate-800">
          LS International Admin
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-2">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname.startsWith(link.path);
              
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                    isActive 
                      ? "bg-indigo-600 text-white" 
                      : "hover:bg-slate-800 hover:text-white"
                  )}
                >
                  <Icon size={18} />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full text-left rounded-md transition-colors text-sm font-medium hover:bg-slate-800 text-red-400 hover:text-red-300"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200">
          <h1 className="text-xl font-semibold text-slate-800">Admin Panel</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">Welcome, Administrator</span>
            <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

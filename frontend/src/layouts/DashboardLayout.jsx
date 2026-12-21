import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import Sidebar from '../components/navigation/Sidebar.jsx';
import { useApp } from '../context/AppContext.jsx';

function titleFor(path) {
  if (path.startsWith('/events/')) return 'Event Details';
  if (path === '/events') return 'Explore Events';
  if (path === '/dashboard') return 'Student Dashboard';
  if (path.startsWith('/tickets/')) return 'My Digital Ticket';
  if (path === '/tickets') return 'My Tickets';
  if (path === '/societies') return 'Societies';
  if (path === '/certificates') return 'Certificates';
  if (path === '/organizer/create-event') return 'Create Event';
  if (path.startsWith('/organizer/edit-event')) return 'Edit Event';
  if (path.startsWith('/organizer')) return 'Organizer Dashboard';
  return 'SocietySync';
}

export default function DashboardLayout() {
  const [drawer, setDrawer] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { toast, user, logout } = useApp();

  useEffect(() => {
    setDrawer(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const signOut = () => {
    logout();
    toast('You have been logged out.', 'info');
    navigate('/');
  };

  const roleLabel = user.role === 'organizer' ? `Organizer · ${user.society}` : 'Student';

  return (
    <div className="app-shell">
      <Sidebar open={drawer} onClose={() => setDrawer(false)} />

      <div className="app-main">
        <header className="topbar">
          <button className="icon-btn topbar__menu" onClick={() => setDrawer(true)} aria-label="Open navigation">
            <Menu size={22} />
          </button>
          <h1 className="topbar__title">{titleFor(pathname)}</h1>

          <div className="user-chip" title={user.email}>
            <span className="user-chip__avatar">{user.name.charAt(0).toUpperCase()}</span>
            <span className="user-chip__email">
              <strong>{user.name}</strong>
              <small>{roleLabel}</small>
            </span>
            <button className="icon-btn" onClick={signOut} aria-label="Log out" title="Log out">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

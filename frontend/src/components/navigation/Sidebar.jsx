import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Compass, Ticket, Users, Award, PlusCircle, RotateCcw } from 'lucide-react';
import Logo from './Logo.jsx';
import { useApp } from '../../context/AppContext.jsx';

const STUDENT_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/events', label: 'Explore Events', icon: Compass },
  { to: '/tickets', label: 'My Tickets', icon: Ticket },
  { to: '/societies', label: 'Societies', icon: Users },
  { to: '/certificates', label: 'Certificates', icon: Award },
];

const ORGANIZER_ITEMS = [
  { to: '/organizer', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/organizer/create-event', label: 'Create Event', icon: PlusCircle },
  { to: '/events', label: 'Browse Events', icon: Compass },
];

export default function Sidebar({ open, onClose }) {
  const { role, resetDemo, toast } = useApp();
  const items = role === 'organizer' ? ORGANIZER_ITEMS : STUDENT_ITEMS;

  const reset = async () => {
    if (!(await resetDemo()).ok) return;
    onClose();
    toast('Demo events and tickets have been reset.', 'info');
  };

  return (
    <>
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="sidebar__brand">
          <Logo onDark tagline onClick={onClose} />
        </div>

        <nav className="sidebar__nav" aria-label="Dashboard">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) => `sidebar__link ${isActive ? 'is-active' : ''}`}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button className="sidebar__reset" onClick={reset}>
          <RotateCcw size={15} /> Reset demo data
        </button>
      </aside>
      {open && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
    </>
  );
}

import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import RoleGuard from './routes/guards/RoleGuard.jsx';
import RequireAuth from './routes/guards/RequireAuth.jsx';
import ToastContainer from './components/ui/Toast.jsx';

import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Events from './pages/Events.jsx';
import EventDetails from './pages/EventDetails.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import MyTickets from './pages/MyTickets.jsx';
import Ticket from './pages/Ticket.jsx';
import Societies from './pages/Societies.jsx';
import Certificates from './pages/Certificates.jsx';
import OrganizerDashboard from './pages/OrganizerDashboard.jsx';
import CreateEvent from './pages/CreateEvent.jsx';
import NotFound from './pages/NotFound.jsx';

/** Scrolls to #anchors (e.g. /#about) after navigation. */
function HashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (hash) {
      window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [hash, pathname]);
  return null;
}

const student = (el) => <RoleGuard role="student">{el}</RoleGuard>;
const organizer = (el) => <RoleGuard role="organizer">{el}</RoleGuard>;

export default function App() {
  return (
    <>
      <HashScroll />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
        </Route>

        <Route
          element={
            <RequireAuth>
              <DashboardLayout />
            </RequireAuth>
          }
        >
          {/* shared */}
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />

          {/* students only */}
          <Route path="/dashboard" element={student(<StudentDashboard />)} />
          <Route path="/tickets" element={student(<MyTickets />)} />
          <Route path="/tickets/:id" element={student(<Ticket />)} />
          <Route path="/societies" element={student(<Societies />)} />
          <Route path="/certificates" element={student(<Certificates />)} />

          {/* organizers only */}
          <Route path="/organizer" element={organizer(<OrganizerDashboard />)} />
          <Route path="/organizer/create-event" element={organizer(<CreateEvent />)} />
          <Route path="/organizer/edit-event/:id" element={organizer(<CreateEvent />)} />
        </Route>

        <Route element={<PublicLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <ToastContainer />
    </>
  );
}

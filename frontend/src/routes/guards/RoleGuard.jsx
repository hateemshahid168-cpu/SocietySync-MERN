import { Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { homeFor } from '../../utils/auth.js';

/** Lets a route through only for the given role; everyone else is sent to their own home screen. */
export default function RoleGuard({ role: required, children }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== required) return <Navigate to={homeFor(user.role)} replace />;
  return children;
}

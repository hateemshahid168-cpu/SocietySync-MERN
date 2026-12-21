import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import EmptyState from '../components/ui/EmptyState.jsx';

export default function NotFound() {
  return (
    <div className="container section">
      <EmptyState
        icon={Compass}
        title="Page not found"
        text="The page you're looking for doesn't exist."
        action={<Link to="/" className="btn btn--primary">Back to home</Link>}
      />
    </div>
  );
}

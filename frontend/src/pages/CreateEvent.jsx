import { Link, useNavigate, useParams } from 'react-router-dom';
import { CalendarX, Lock } from 'lucide-react';
import EventForm from '../components/events/EventForm.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function CreateEvent() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { events, addEvent, updateEvent, toast, user } = useApp();
  const existing = isEdit ? events.find((e) => e.id === id) : null;

  if (isEdit && !existing) {
    return (
      <EmptyState
        icon={CalendarX}
        title="Event not found"
        text="It may have been deleted."
        action={<Link to="/organizer" className="btn btn--primary">Back to dashboard</Link>}
      />
    );
  }

  if (existing && existing.society !== user.society) {
    return (
      <EmptyState
        icon={Lock}
        title="You can only edit your own society's events"
        text={`This event belongs to ${existing.society}. You organize ${user.society}.`}
        action={<Link to="/organizer" className="btn btn--primary">Back to dashboard</Link>}
      />
    );
  }

  const handleSubmit = async (values) => {
    const data = { ...values, society: user.society };
    if (isEdit) {
      if (!(await updateEvent(id, data)).ok) return;
      toast(`"${data.title}" was updated.`);
    } else {
      if (!(await addEvent(data)).ok) return;
      toast(`"${data.title}" is now published!`);
    }
    navigate('/organizer');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h2>{isEdit ? 'Edit event' : 'Create a New Event'}</h2>
          <p>
            {isEdit
              ? 'Update the details below and save your changes.'
              : 'Add event details and publish to your campus community.'}
          </p>
        </div>
      </div>

      <EventForm
        initial={existing}
        isEdit={isEdit}
        lockedSociety={user.society}
        minCapacity={existing ? existing.registered : 1}
        submitLabel={isEdit ? 'Save changes' : 'Publish Event'}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/organizer')}
      />
    </>
  );
}

import { useState } from 'react';
import { Award, Printer } from 'lucide-react';
import Modal from '../components/ui/Modal.jsx';
import { useApp } from '../context/AppContext.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { DEMO_STUDENT_EMAIL } from '../data/accounts.js';
import { buildCertificates } from '../utils/certificates.js';
import { formatDate } from '../utils/format.js';

export default function Certificates() {
  const { events, registrations, profile, user } = useApp();
  const [selected, setSelected] = useState(null);
  const list = buildCertificates(registrations, events, user.email === DEMO_STUDENT_EMAIL);
  const holder = profile.name === 'Student' ? 'Registered Student' : profile.name;

  return (
    <>
      <div className="page-head">
        <div>
          <h2>Certificates</h2>
          <p>Proof of participation for the events you&apos;ve attended.</p>
        </div>
      </div>

      {list.length === 0 && (
        <EmptyState
          icon={Award}
          title="No certificates yet"
          text="Certificates appear here after you attend an event you registered for."
        />
      )}

      <div className="card-grid">
        {list.map((c) => (
          <div key={c.id} className="cert-card">
            <span className="cert-card__icon"><Award size={22} /></span>
            <h4>{c.title}</h4>
            <p>{c.society}</p>
            <p className="muted">{formatDate(c.date)}</p>
            <button className="btn btn--ghost btn--block" onClick={() => setSelected(c)}>
              View certificate
            </button>
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Certificate of participation"
        size="lg"
        footer={
          <button className="btn btn--primary" onClick={() => window.print()}>
            <Printer size={16} /> Print certificate
          </button>
        }
      >
        {selected && (
          <div className="certificate print-area">
            <span className="certificate__brand">SocietySync</span>
            <p className="certificate__small">CERTIFICATE OF PARTICIPATION</p>
            <p>This is to certify that</p>
            <h2>{selected.holder || holder}</h2>
            <p>
              participated in <strong>{selected.title}</strong>
              <br />
              organized by {selected.society} on {formatDate(selected.date)}.
            </p>
            <p className="certificate__id">Certificate ID {selected.id} · Demo certificate</p>
          </div>
        )}
      </Modal>
    </>
  );
}

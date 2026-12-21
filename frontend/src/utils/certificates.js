import { seedCertificates } from '../data/events.js';
import { isPast } from './format.js';

/** Certificates = sample history + one for every completed event the student registered for. */
export function buildCertificates(registrations, events, includeSample = false) {
  const earned = registrations
    .map((r) => ({ r, e: events.find((ev) => ev.id === r.eventId) }))
    .filter(({ e }) => e && isPast(e))
    .map(({ r, e }) => ({
      id: `CERT-${r.id.slice(3)}`,
      title: e.title,
      society: e.society,
      date: e.date,
      holder: r.studentName,
    }));
  return includeSample ? [...earned, ...seedCertificates] : earned;
}

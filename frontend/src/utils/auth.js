// Accepts uol.edu.pk and its sub-domains (e.g. student.uol.edu.pk).
// Look-alikes such as notuol.edu.pk or uol.edu.pk.evil.com are rejected.
export const UOL_EMAIL = /^[a-z0-9._%+-]+@([a-z0-9-]+\.)*uol\.edu\.pk$/i;

export function isUolEmail(email) {
  return UOL_EMAIL.test(String(email).trim());
}

/** ayesha.khan@uol.edu.pk -> Ayesha Khan (falls back to "Student" for numeric IDs). */
export function nameFromEmail(email) {
  const local = String(email).split('@')[0];
  const words = local
    .split(/[._-]+/)
    .map((w) => w.replace(/\d+/g, ''))
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  return words.length ? words.join(' ') : 'Student';
}

export function homeFor(role) {
  return role === 'organizer' ? '/organizer' : '/dashboard';
}

/** SHA-256 of "email:password" (hex). Needs https or localhost (secure context). */
export async function hashPassword(email, password) {
  if (!window.crypto?.subtle) throw new Error('crypto unavailable');
  const data = new TextEncoder().encode(`${String(email).trim().toLowerCase()}:${password}`);
  const buf = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

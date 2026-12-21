// Demo accounts so the app can be shown without signing up first (password for both: password123).
// Passwords are stored as SHA-256 hashes of "email:password". Frontend-only demo – use a real backend later.
export const DEMO_STUDENT_EMAIL = 'student@uol.edu.pk';

export const seedAccounts = [
  {
    email: 'student@uol.edu.pk',
    name: 'Demo Student',
    role: 'student',
    society: null,
    passwordHash: '963db50935461f01d2187cdf164c1d0d996f86fdac144be9210eacd4d7737ec8',
  },
  {
    email: 'organizer@uol.edu.pk',
    name: 'Demo Organizer',
    role: 'organizer',
    society: 'Robotech Society',
    passwordHash: '300d7c1900ba15c4e1a5bc543995776a2203d8f26ca1dbb49d486a56e2ab26f3',
  },
];

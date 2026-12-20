import type { PolicySection } from '../types';

/** Where privacy requests go. Must be a monitored mailbox before this page is published. */
export const PRIVACY_CONTACT_EMAIL = 'REPLACE_WITH_SUPPORT_EMAIL';

export const PRIVACY_META = {
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  effectiveDate: 'December 21, 2026',
  lead: 'This policy explains what personal information ScopeIQ collects when you use our website, web app and Android app, why we collect it, who we share it with and what you can ask us to do with it.',
} as const;

export const PRIVACY_SECTIONS: readonly PolicySection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    paragraphs: [
      'ScopeIQ is a shared workspace where project managers and clients agree the scope of a project, price every change and see delivery risk early. In this policy, "ScopeIQ", "we" and "us" mean the team that runs the ScopeIQ website, web app and Android app.',
    ],
  },
  {
    id: 'what-we-collect',
    title: 'Information we collect',
    items: [
      'Account details: your email address, full name, username, role (client or project manager) and profile photo. Your password is stored only as a one-way hash, so we cannot read it.',
      'Optional profile details: phone number, company, job title and a short bio, only if you add them.',
      'Google sign-in: if you sign in with Google, we receive your Google account ID, email address, name and profile photo address. We never see your Google password.',
      'Work you create: proposals, milestones, scope items, projects, tickets, chat messages, notifications and any files or images you upload.',
      'Technical data: standard server logs such as request times and errors, kept to run and secure the service.',
    ],
  },
  {
    id: 'how-we-use',
    title: 'How we use it',
    items: [
      'To create your account, sign you in and keep your session secure.',
      'To run the product: show proposals, projects and messages to the people who are part of them.',
      'To send emails you need: verification codes, password resets, proposal invitations and notices about your account.',
      'To protect the service, investigate problems and prevent misuse.',
      'To answer your questions and requests.',
    ],
    paragraphs: ['We do not sell your personal information and we do not show advertising.'],
  },
  {
    id: 'google',
    title: 'Google sign-in and Google user data',
    paragraphs: [
      'We use Google sign-in only to identify you and create or open your ScopeIQ account. We use the email address, name and profile photo Google provides for that purpose and for nothing else.',
      "ScopeIQ's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    paragraphs: [
      'Inside ScopeIQ, the project manager and client on a proposal or project can see its content, along with the name and photo of the people involved.',
      'We use these service providers to run ScopeIQ. They process data only to provide their service to us:',
    ],
    items: [
      'Amazon Web Services: hosting, file storage and database backups. Our servers run in the Asia Pacific (Mumbai) region.',
      'Cloudflare: secure network access to our servers and delivery of this website.',
      'Resend: delivery of the emails we send you.',
      'Google: sign-in with your Google account.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and device storage',
    items: [
      'On the web we use a secure, httpOnly cookie to keep you signed in, and your browser stores your light or dark theme choice.',
      'In the Android app, your sign-in token is kept in the app’s private storage on your device and removed when you sign out.',
      'We do not use advertising cookies or third-party tracking.',
    ],
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    paragraphs: [
      'We keep your information while your account is active. If you ask us to delete your account, we delete your personal information and the content you created. Encrypted database backups are kept for up to 30 days and then expire automatically.',
    ],
  },
  {
    id: 'security',
    title: 'Security',
    paragraphs: [
      'Data travels over HTTPS, passwords are hashed, and access to our servers is restricted. No online service can promise perfect security, so please use a strong, unique password.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your choices and deletion requests',
    paragraphs: [
      'You can see and edit your profile details in the app settings. You can also ask us to give you a copy of your information, correct it or delete your account and data.',
      'To make a request, email us at the address below from the email you use for ScopeIQ. We reply within 30 days.',
    ],
  },
  {
    id: 'children',
    title: 'Children',
    paragraphs: ['ScopeIQ is for working professionals and is not directed to anyone under 16. We do not knowingly collect information from children.'],
  },
  {
    id: 'transfers',
    title: 'Where data is processed',
    paragraphs: [
      'Your information is stored in India and may be processed in other countries where our service providers operate. We rely on those providers to protect it.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    paragraphs: ['If we change this policy, we will update the date at the top of this page. For significant changes we will also tell you in the app or by email.'],
  },
];

/** Origin of the authenticated app (../app). Auth and dashboards live there, not in this marketing site. */
export const APP_URL: string = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:5173';

export const APP_SIGNIN_URL: string = `${APP_URL}/signin`;

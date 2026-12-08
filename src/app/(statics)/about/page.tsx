import type { Metadata } from 'next';

import { AboutModule } from '@/modules/about';

export const metadata: Metadata = {
  title: 'About | ScopeIQ',
  description: 'ScopeIQ is built by a small team led by founder and software engineer Hamiz Muzaffer. Meet the team and see what is live today.',
};

export default function About() {
  return <AboutModule />;
}

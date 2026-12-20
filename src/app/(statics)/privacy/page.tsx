import type { Metadata } from 'next';

import { PrivacyModule } from '@/modules/privacy';

export const metadata: Metadata = {
  title: 'Privacy Policy | ScopeIQ',
  description: 'What personal information ScopeIQ collects, why, who it is shared with and how to ask us to delete it.',
};

export default function Privacy() {
  return <PrivacyModule />;
}

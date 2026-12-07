import type { Metadata } from 'next';
import { LegalPlaceholder } from '@/components/LegalPlaceholder';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Which cookies and similar technologies the Tradecare Africa website uses, and how to control them.',
};

export default function CookiesPage() {
  return <LegalPlaceholder title="Cookie Policy" sections={['What cookies are', 'Cookies we use', 'Analytics (Google Analytics 4)', 'Your language preference', 'How to manage cookies']} />;
}

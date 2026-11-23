import type { Metadata } from 'next';
import { LegalPlaceholder } from '@/components/LegalPlaceholder';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Tradecare Africa collects, uses and protects personal data submitted through this website.',
};

export default function PrivacyPage() {
  return <LegalPlaceholder title="Privacy Policy" sections={['Who we are', 'What data we collect', 'How we use your data', 'Sharing and transfers', 'How long we keep data', 'Your rights', 'Contact']} />;
}

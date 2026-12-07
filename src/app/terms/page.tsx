import type { Metadata } from 'next';
import { LegalPlaceholder } from '@/components/LegalPlaceholder';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms that apply when you use the Tradecare Africa website.',
};

export default function TermsPage() {
  return <LegalPlaceholder title="Terms of Use" sections={['Using this website', 'Intellectual property', 'Links to product websites', 'Limitation of liability', 'Governing law', 'Changes to these terms']} />;
}

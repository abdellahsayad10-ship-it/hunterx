import { MarketingNavbar } from '@/components/marketing/marketing-navbar';
import { LandingPage } from '@/components/marketing/landing-page';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'hunterx',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  inLanguage: 'ar',
  description: 'منصة SaaS لإدارة وكيل ذكي شامل مع Workspace وTasks وMemory وBilling وSettings.',
  offers: {
    '@type': 'Offer',
    price: '29',
    priceCurrency: 'USD',
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <MarketingNavbar />
      <LandingPage />
    </>
  );
}

import type { Metadata } from 'next';
import HomeView from '@/components/home/HomePage';
// Previous homepage implementation is preserved in:
// import LegacyHomePage from '@/components/home/LegacyHomePage';

export const metadata: Metadata = {
  title: 'DigitalRakshak | Digital Trust, Verification & Technology',
  description:
    "Explore DigitalRakshak's digital verification, KYC, background verification, API, and technology solutions for modern businesses.",
  keywords: [
    'Digital Verification and Technology Solutions',
    'Digital Trust Solutions',
    'KYC Verification Services',
    'Background Verification Services',
    'Identity Verification API',
    'Business Verification Services',
    'Verification API Marketplace',
    'Digital Transformation Services',
  ],
};

export default function HomePage() {
  return <HomeView />;
}
import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { FeatureGrid } from '@/components/feature-grid';
import { SnowEffect } from '@/components/snow-effect';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Specialized solutions for diverse industry verticals',
};

export default function IndustriesPage() {
  const industries = [
    {
      icon: 'Building2',
      title: 'Finance & Banking',
      description: 'Secure financial technology solutions',
    },
    {
      icon: 'ShoppingCart',
      title: 'E-Commerce',
      description: 'Powerful online retail platforms',
    },
    {
      icon: 'GraduationCap',
      title: 'Education',
      description: 'Innovative learning management systems',
    },
    {
      icon: 'Heart',
      title: 'Healthcare',
      description: 'HIPAA-compliant healthcare solutions',
    },
    {
      icon: 'Factory',
      title: 'Manufacturing',
      description: 'Industry 4.0 and IoT integration',
    },
    {
      icon: 'Plane',
      title: 'Travel & Hospitality',
      description: 'Seamless booking and management systems',
    },
  ];

  return (
    <>
      <SnowEffect />
      <Hero
        title="Industries We Serve"
        subtitle="Specialized solutions for diverse industry verticals"
      />
      <FeatureGrid features={industries} />
    </>
  );
}


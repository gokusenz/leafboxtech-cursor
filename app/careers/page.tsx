import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { FeatureGrid } from '@/components/feature-grid';
import { SnowEffect } from '@/components/snow-effect';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Build the future with us',
};

export default function CareersPage() {
  const positions = [
    {
      icon: 'Code',
      title: 'Software Engineer',
      description: 'Build innovative solutions with cutting-edge technologies',
    },
    {
      icon: 'Palette',
      title: 'UX Designer',
      description: 'Create beautiful and intuitive user experiences',
    },
    {
      icon: 'Megaphone',
      title: 'Marketing Specialist',
      description: 'Drive growth and brand awareness',
    },
    {
      icon: 'Briefcase',
      title: 'Business Analyst',
      description: 'Bridge the gap between business and technology',
    },
  ];

  return (
    <>
      <SnowEffect />
      <Hero
        title="Join Our Team"
        subtitle="Build the future with us"
      />
      <FeatureGrid features={positions} />
    </>
  );
}


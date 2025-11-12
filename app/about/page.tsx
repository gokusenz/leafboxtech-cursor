import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { FeatureGrid } from '@/components/feature-grid';
import { SnowEffect } from '@/components/snow-effect';

export const metadata: Metadata = {
  title: 'About',
  description: 'Leading the way in digital transformation',
};

export default function AboutPage() {
  const values = [
    {
      icon: 'Target',
      title: 'Our Mission',
      description: 'To empower businesses with cutting-edge technology solutions',
    },
    {
      icon: 'Users',
      title: 'Our Team',
      description: 'Experienced professionals dedicated to your success',
    },
    {
      icon: 'Award',
      title: 'Excellence',
      description: 'Committed to delivering the highest quality solutions',
    },
    {
      icon: 'Heart',
      title: 'Innovation',
      description: 'Continuously pushing the boundaries of what is possible',
    },
  ];

  return (
    <>
      <SnowEffect />
      <Hero
        title="About LeafBox Technologies"
        subtitle="Leading the way in digital transformation"
      />
      <FeatureGrid features={values} />
    </>
  );
}


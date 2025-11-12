import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Timeline } from '@/components/timeline';
import { SnowEffect } from '@/components/snow-effect';

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Real-world success stories from our clients',
};

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      title: 'E-Commerce Platform Transformation',
      description:
        'Helped a leading retailer migrate to a modern e-commerce platform, resulting in 300% increase in online sales.',
      date: '2024',
    },
    {
      title: 'Cloud Infrastructure Migration',
      description:
        'Migrated enterprise applications to cloud, reducing infrastructure costs by 40% while improving performance.',
      date: '2023',
    },
    {
      title: 'Mobile App Development',
      description:
        'Developed a mobile application that reached 1M+ downloads within 6 months of launch.',
      date: '2023',
    },
    {
      title: 'Data Analytics Implementation',
      description:
        'Implemented business intelligence solutions that provided real-time insights and improved decision-making.',
      date: '2022',
    },
  ];

  return (
    <>
      <SnowEffect />
      <Hero
        title="Case Studies"
        subtitle="Real-world success stories from our clients"
      />
      <Timeline items={caseStudies} />
    </>
  );
}


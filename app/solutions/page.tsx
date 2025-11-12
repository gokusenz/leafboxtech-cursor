import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { FeatureGrid } from '@/components/feature-grid';
import { SnowEffect } from '@/components/snow-effect';

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Comprehensive digital solutions tailored to your business needs',
};

export default function SolutionsPage() {
  const solutions = [
    {
      icon: 'Cloud',
      title: 'Cloud Infrastructure',
      description: 'Scalable cloud solutions for businesses of all sizes',
    },
    {
      icon: 'Database',
      title: 'Data Management',
      description: 'Secure and efficient data storage and processing',
    },
    {
      icon: 'Smartphone',
      title: 'Mobile Applications',
      description: 'Native and cross-platform mobile app development',
    },
    {
      icon: 'Lock',
      title: 'Security Solutions',
      description: 'Enterprise-grade security and compliance',
    },
    {
      icon: 'BarChart',
      title: 'Business Intelligence',
      description: 'Data analytics and insights for informed decisions',
    },
    {
      icon: 'Headphones',
      title: 'Support & Maintenance',
      description: '24/7 technical support and ongoing maintenance',
    },
  ];

  return (
    <>
      <SnowEffect />
      <Hero
        title="Our Solutions"
        subtitle="Comprehensive digital solutions tailored to your business needs"
      />
      <FeatureGrid features={solutions} />
    </>
  );
}


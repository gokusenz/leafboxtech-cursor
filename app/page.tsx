import { Hero } from '@/components/hero';
import { FeatureGrid } from '@/components/feature-grid';
import { Testimonial } from '@/components/testimonial';
import { Pricing } from '@/components/pricing';
import { SnowEffect } from '@/components/snow-effect';

export default function HomePage() {
  const features = [
    {
      icon: 'Zap',
      title: 'Fast Performance',
      description: 'Lightning-fast applications built with modern technologies',
    },
    {
      icon: 'Shield',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and 99.9% uptime guarantee',
    },
    {
      icon: 'Globe',
      title: 'Global Scale',
      description: 'Deploy anywhere, scale globally with our cloud infrastructure',
    },
    {
      icon: 'Code',
      title: 'Developer Friendly',
      description: 'Clean APIs and comprehensive documentation for developers',
    },
    {
      icon: 'BarChart',
      title: 'Analytics & Insights',
      description: 'Real-time analytics and actionable insights for your business',
    },
    {
      icon: 'Users',
      title: '24/7 Support',
      description: 'Round-the-clock support from our expert team',
    },
  ];

  const testimonials = [
    {
      quote: 'LeafBox Technologies transformed our digital infrastructure. Highly recommended!',
      author: 'John Doe',
      role: 'CTO',
      company: 'Tech Corp',
    },
    {
      quote: 'Outstanding service and support. They truly understand our business needs.',
      author: 'Jane Smith',
      role: 'CEO',
      company: 'Innovate Ltd',
    },
    {
      quote: 'The best technology partner we have worked with. Professional and reliable.',
      author: 'Mike Johnson',
      role: 'Director',
      company: 'Global Solutions',
    },
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses',
      price: '฿9,999',
      period: 'month',
      features: [
        'Up to 10 users',
        'Basic features',
        'Email support',
        '5GB storage',
      ],
      ctaText: 'Get Started',
      ctaHref: '/contact',
    },
    {
      name: 'Professional',
      description: 'For growing companies',
      price: '฿29,999',
      period: 'month',
      features: [
        'Up to 50 users',
        'Advanced features',
        'Priority support',
        '50GB storage',
        'Custom integrations',
      ],
      ctaText: 'Get Started',
      ctaHref: '/contact',
      popular: true,
      discount: '20% OFF',
    },
    {
      name: 'Enterprise',
      description: 'For large organizations',
      price: 'Custom',
      features: [
        'Unlimited users',
        'All features',
        '24/7 dedicated support',
        'Unlimited storage',
        'Custom development',
        'SLA guarantee',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact',
    },
  ];

  return (
    <>
      <SnowEffect />
      <Hero />
      <FeatureGrid features={features} />
      <Testimonial testimonials={testimonials} />
      <Pricing plans={pricingPlans} />
    </>
  );
}


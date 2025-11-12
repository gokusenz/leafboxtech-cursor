'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguageContext } from './language-provider';
import { useChristmasTheme } from './christmas-theme-provider';
import { getTranslation } from '@/lib/i18n';
import { trackCTA } from '@/lib/analytics';

export interface PricingPlan {
  name: string;
  description: string;
  price: string;
  period?: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  popular?: boolean;
  discount?: string;
}

interface PricingProps {
  plans: PricingPlan[];
  title?: string;
  subtitle?: string;
}

export function Pricing({ plans, title, subtitle }: PricingProps) {
  const { language } = useLanguageContext();
  const { isChristmasActive } = useChristmasTheme();
  const [mounted, setMounted] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    setPrefersReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }, []);

  const containerVariants = !mounted || prefersReducedMotion
    ? {}
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1,
          },
        },
      };

  const itemVariants = !mounted || prefersReducedMotion
    ? {}
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
          },
        },
      };

  const handleCTAClick = (planName: string) => {
    trackCTA(`Pricing - ${planName}`, 'Pricing Section');
  };

  return (
    <section className="bg-muted/50 py-20 md:py-32">
      <div className="container mx-auto px-4">
        {(title || subtitle) && (
          <div className="mb-12 text-center">
            {title && (
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
            )}
            {subtitle && (
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{subtitle}</p>
            )}
          </div>
        )}
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`relative rounded-lg border bg-card p-8 shadow-sm ${
                plan.popular ? 'border-primary shadow-lg md:scale-105' : ''
              }`}
              variants={itemVariants}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                    {isChristmasActive ? '🎁 Popular' : 'Popular'}
                  </span>
                </div>
              )}
              {plan.discount && isChristmasActive && (
                <div className="absolute -top-2 -right-2 rounded-full bg-christmas-red px-3 py-1 text-sm font-bold text-white">
                  {plan.discount}
                </div>
              )}
              <div className="mb-6">
                <h3 className="mb-2 text-2xl font-bold">{plan.name}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{plan.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground">/{plan.period}</span>
                  )}
                </div>
              </div>
              <ul className="mb-8 space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.popular && isChristmasActive ? 'christmas' : plan.popular ? 'default' : 'outline'}
                onClick={() => handleCTAClick(plan.name)}
                asChild
              >
                <a href={plan.ctaHref}>{plan.ctaText}</a>
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguageContext } from './language-provider';
import { useChristmasTheme } from './christmas-theme-provider';
import { getTranslation } from '@/lib/i18n';
import { trackCTA } from '@/lib/analytics';

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function Hero({ title, subtitle, ctaText, ctaHref = '/contact' }: HeroProps) {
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

  const displayTitle = title || getTranslation('hero.title', language);
  const displaySubtitle = subtitle || getTranslation('hero.subtitle', language);
  const displayCTA = ctaText || getTranslation('common.get-started', language);

  const handleCTAClick = () => {
    trackCTA('Hero CTA', 'Hero Section');
  };

  const animationProps = !mounted || prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
      };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          {...animationProps}
        >
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance md:text-6xl lg:text-7xl">
            {displayTitle}
          </h1>
          <p className="mb-8 text-lg text-muted-foreground text-balance md:text-xl">
            {displaySubtitle}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              variant={isChristmasActive ? 'christmas' : 'default'}
              onClick={handleCTAClick}
              asChild
            >
              <a href={ctaHref}>
                {displayCTA}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/solutions">{getTranslation('common.learn-more', language)}</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


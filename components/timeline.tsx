'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export interface TimelineItem {
  title: string;
  description: string;
  date?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  title?: string;
}

export function Timeline({ items, title }: TimelineProps) {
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
        hidden: { opacity: 0, x: -20 },
        visible: {
          opacity: 1,
          x: 0,
          transition: {
            duration: 0.5,
          },
        },
      };

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {title && (
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            {title}
          </h2>
        )}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-0.5" />
          <div className="space-y-12">
            {items.map((item, index) => (
              <motion.div
                key={index}
                className="relative flex items-start gap-6 md:items-center"
                variants={itemVariants}
              >
                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground md:absolute md:left-1/2 md:-translate-x-1/2">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:pl-8'}`}>
                  {item.date && (
                    <p className="mb-2 text-sm font-medium text-muted-foreground">{item.date}</p>
                  )}
                  <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}


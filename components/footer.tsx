'use client';

import * as React from 'react';
import { useLanguageContext } from './language-provider';
import { getTranslation } from '@/lib/i18n';

const MODEL_NAME = process.env.NEXT_PUBLIC_MODEL_NAME || 'claude-sonnet-4-20250514';
const MODEL_LINK = process.env.NEXT_PUBLIC_MODEL_LINK || 'https://www.anthropic.com/claude';

export function Footer() {
  const { language } = useLanguageContext();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background" role="contentinfo">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="mb-4 text-lg font-semibold">LeafBox Technologies</h3>
            <p className="text-sm text-muted-foreground">
              {getTranslation('hero.subtitle', language)}
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold">{getTranslation('nav.solutions', language)}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/solutions" className="hover:text-foreground transition-colors">
                  {getTranslation('nav.solutions', language)}
                </a>
              </li>
              <li>
                <a href="/industries" className="hover:text-foreground transition-colors">
                  {getTranslation('nav.industries', language)}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold">{getTranslation('nav.about', language)}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/about" className="hover:text-foreground transition-colors">
                  {getTranslation('nav.about', language)}
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-foreground transition-colors">
                  {getTranslation('nav.contact', language)}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">
              © {currentYear} LeafBox Technologies. {getTranslation('footer.rights', language)}.
            </p>
            <p className="text-sm text-muted-foreground">
              {getTranslation('footer.developed-from', language)}{' '}
              {MODEL_LINK ? (
                <a
                  href={MODEL_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors underline"
                >
                  {MODEL_NAME}
                </a>
              ) : (
                <span>{MODEL_NAME}</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}


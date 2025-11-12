'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Globe, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguageContext } from './language-provider';
import { useChristmasTheme } from './christmas-theme-provider';
import { getTranslation } from '@/lib/i18n';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { trackCTA } from '@/lib/analytics';

const navItems = [
  { href: '/', label: 'nav.home' },
  { href: '/solutions', label: 'nav.solutions' },
  { href: '/industries', label: 'nav.industries' },
  { href: '/case-studies', label: 'nav.case-studies' },
  { href: '/about', label: 'nav.about' },
  { href: '/careers', label: 'nav.careers' },
  { href: '/contact', label: 'nav.contact' },
];

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();
  const { language, setLanguage } = useLanguageContext();
  const { isChristmasActive, preference, setPreference } = useChristmasTheme();

  const handleCTAClick = () => {
    trackCTA('Get Started', 'Navigation');
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold">LeafBox</span>
            {isChristmasActive && <Sparkles className="h-5 w-5 text-christmas-red" />}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === item.href ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {getTranslation(item.label, language)}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center space-x-4 md:flex">
            {/* Christmas Theme Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Sparkles className="h-4 w-4" />
                  <span className="sr-only">Christmas Theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setPreference('auto')}>
                  {getTranslation('theme.auto', language)}
                  {preference === 'auto' && ' ✓'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPreference('on')}>
                  {getTranslation('theme.on', language)}
                  {preference === 'on' && ' ✓'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPreference('off')}>
                  {getTranslation('theme.off', language)}
                  {preference === 'off' && ' ✓'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Language Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Globe className="h-4 w-4" />
                  <span className="sr-only">Language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage('th')}>
                  ไทย {language === 'th' && ' ✓'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('en')}>
                  English {language === 'en' && ' ✓'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button onClick={handleCTAClick} variant={isChristmasActive ? 'christmas' : 'default'}>
              {getTranslation('common.get-started', language)}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t py-4 md:hidden">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium ${
                    pathname === item.href ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {getTranslation(item.label, language)}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLanguage(language === 'th' ? 'en' : 'th')}
                >
                  <Globe className="mr-2 h-4 w-4" />
                  {language === 'th' ? 'English' : 'ไทย'}
                </Button>
                <Button onClick={handleCTAClick} size="sm" variant={isChristmasActive ? 'christmas' : 'default'}>
                  {getTranslation('common.get-started', language)}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}


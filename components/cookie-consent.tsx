'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { useLanguageContext } from './language-provider';
import { getTranslation } from '@/lib/i18n';
import Cookies from 'js-cookie';

const COOKIE_CONSENT_NAME = 'cookie-consent';

export function CookieConsent() {
  const { language } = useLanguageContext();
  const [showConsent, setShowConsent] = React.useState(false);

  React.useEffect(() => {
    const consent = Cookies.get(COOKIE_CONSENT_NAME);
    if (!consent) {
      setShowConsent(true);
    }
  }, []);

  const handleAccept = () => {
    Cookies.set(COOKIE_CONSENT_NAME, 'accepted', {
      expires: 365,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });
    setShowConsent(false);
  };

  const handleDecline = () => {
    Cookies.set(COOKIE_CONSENT_NAME, 'declined', {
      expires: 365,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });
    setShowConsent(false);
  };

  if (!showConsent) {
    return null;
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background p-4 shadow-lg md:px-8"
      role="dialog"
      aria-label="Cookie Consent"
    >
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">
            {language === 'th'
              ? 'เราใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานของคุณ'
              : 'We use cookies to improve your browsing experience'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleDecline}>
            {language === 'th' ? 'ปฏิเสธ' : 'Decline'}
          </Button>
          <Button size="sm" onClick={handleAccept}>
            {language === 'th' ? 'ยอมรับ' : 'Accept'}
          </Button>
        </div>
      </div>
    </div>
  );
}


import { zonedTimeToUtc, utcToZonedTime } from 'date-fns-tz';
import Cookies from 'js-cookie';

const CHRISTMAS_START_MONTH = 12; // December
const CHRISTMAS_START_DAY = 1;
const CHRISTMAS_END_MONTH = 1; // January
const CHRISTMAS_END_DAY = 7;
const TIMEZONE = 'Asia/Bangkok';
const COOKIE_NAME = 'christmas-theme-preference';

export type ChristmasThemePreference = 'auto' | 'on' | 'off';

/**
 * Check if current date is within Christmas season (Dec 1 - Jan 7, Asia/Bangkok)
 */
export function isChristmasSeason(): boolean {
  const now = new Date();
  const zonedDate = utcToZonedTime(now, TIMEZONE);
  const month = zonedDate.getMonth() + 1; // getMonth() returns 0-11
  const day = zonedDate.getDate();

  // December 1-31
  if (month === CHRISTMAS_START_MONTH && day >= CHRISTMAS_START_DAY) {
    return true;
  }

  // January 1-7
  if (month === CHRISTMAS_END_MONTH && day <= CHRISTMAS_END_DAY) {
    return true;
  }

  return false;
}

/**
 * Get user's Christmas theme preference from cookie
 */
export function getChristmasThemePreference(): ChristmasThemePreference {
  if (typeof window === 'undefined') {
    return 'auto';
  }

  const stored = Cookies.get(COOKIE_NAME);
  if (stored === 'on' || stored === 'off' || stored === 'auto') {
    return stored;
  }

  return 'auto';
}

/**
 * Set user's Christmas theme preference
 */
export function setChristmasThemePreference(preference: ChristmasThemePreference): void {
  if (typeof window === 'undefined') {
    return;
  }

  Cookies.set(COOKIE_NAME, preference, {
    expires: 365, // 1 year
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}

/**
 * Determine if Christmas theme should be active based on preference and season
 */
export function shouldShowChristmasTheme(preference?: ChristmasThemePreference): boolean {
  const pref = preference || getChristmasThemePreference();

  if (pref === 'on') {
    return true;
  }

  if (pref === 'off') {
    return false;
  }

  // 'auto' mode - check if it's Christmas season
  return isChristmasSeason();
}


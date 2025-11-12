export type Language = 'th' | 'en';

export const DEFAULT_LANGUAGE: Language = 'th';
export const SUPPORTED_LANGUAGES: Language[] = ['th', 'en'];

export interface Translations {
  [key: string]: {
    th: string;
    en: string;
  };
}

export const translations: Translations = {
  // Navigation
  'nav.home': { th: 'หน้าแรก', en: 'Home' },
  'nav.solutions': { th: 'โซลูชัน', en: 'Solutions' },
  'nav.industries': { th: 'อุตสาหกรรม', en: 'Industries' },
  'nav.case-studies': { th: 'กรณีศึกษา', en: 'Case Studies' },
  'nav.about': { th: 'เกี่ยวกับเรา', en: 'About' },
  'nav.careers': { th: 'ร่วมงานกับเรา', en: 'Careers' },
  'nav.contact': { th: 'ติดต่อ', en: 'Contact' },

  // Common
  'common.learn-more': { th: 'เรียนรู้เพิ่มเติม', en: 'Learn More' },
  'common.get-started': { th: 'เริ่มต้นใช้งาน', en: 'Get Started' },
  'common.read-more': { th: 'อ่านเพิ่มเติม', en: 'Read More' },
  'common.close': { th: 'ปิด', en: 'Close' },
  'common.submit': { th: 'ส่ง', en: 'Submit' },
  'common.loading': { th: 'กำลังโหลด...', en: 'Loading...' },

  // Theme
  'theme.christmas': { th: 'ธีมคริสต์มาส', en: 'Christmas Theme' },
  'theme.auto': { th: 'อัตโนมัติ', en: 'Auto' },
  'theme.on': { th: 'เปิด', en: 'On' },
  'theme.off': { th: 'ปิด', en: 'Off' },

  // Footer
  'footer.developed-from': { th: 'พัฒนาโดยโมเดล', en: 'Developed from Model' },
  'footer.rights': { th: 'สงวนลิขสิทธิ์', en: 'All rights reserved' },

  // Hero
  'hero.title': {
    th: 'เทคโนโลยีที่ขับเคลื่อนอนาคต',
    en: 'Technology That Powers the Future',
  },
  'hero.subtitle': {
    th: 'โซลูชันดิจิทัลที่ยืดหยุ่นและน่าเชื่อถือสำหรับธุรกิจของคุณ',
    en: 'Flexible and reliable digital solutions for your business',
  },

  // Holiday Campaign
  'holiday.title': {
    th: 'ข้อเสนอพิเศษช่วงคริสต์มาส',
    en: 'Special Christmas Offer',
  },
  'holiday.description': {
    th: 'รับส่วนลดพิเศษสำหรับบริการของเรา',
    en: 'Get special discounts on our services',
  },
};

export function getTranslation(key: string, lang: Language = DEFAULT_LANGUAGE): string {
  const translation = translations[key];
  if (!translation) {
    return key;
  }
  return translation[lang] || translation[DEFAULT_LANGUAGE];
}

export function useLanguage(): Language {
  if (typeof window === 'undefined') {
    return DEFAULT_LANGUAGE;
  }

  const stored = localStorage.getItem('language');
  if (stored === 'th' || stored === 'en') {
    return stored;
  }

  return DEFAULT_LANGUAGE;
}

export function setLanguage(lang: Language): void {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.setItem('language', lang);
}


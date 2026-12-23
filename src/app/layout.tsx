import type { Metadata, Viewport } from 'next';
import './globals.css';
import {LocaleProvider} from '@/components/locale-provider';
import {RankingClockProvider} from '@/components/ranking-clock';
import {LanguageSwitcher} from '@/components/language-switcher';

const googleVerification = process.env.GGO_GOOGLE_SITE_VERIFICATION?.trim()
  || 'lqVJttjgAcdwg7MwganzpSY8_jdD7HAdCUv3kjpP7Fs';
const naverVerification = process.env.GGO_NAVER_SITE_VERIFICATION?.trim() || '161f49b663444bbf14bbb2aab389b876432f716a';

export const metadata: Metadata = {
  title: 'GG-O | 이름은 몰라도, 마음은 통하니까.',
  description: '가벼운 일상부터 말하기 어려웠던 고민까지, 편안하게 이야기를 나누는 익명 커뮤니티.',
  manifest: '/manifest.ko.webmanifest',
  robots: { index: false, follow: true },
  verification: {
    google: googleVerification || undefined,
    other: naverVerification ? { 'naver-site-verification': naverVerification } : undefined,
  },
  appleWebApp: { capable: true, title: 'GG-O', statusBarStyle: 'black-translucent' },
  icons: { icon: '/icon.svg', apple: '/icon-192.png' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#101010' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><LocaleProvider><RankingClockProvider initialNow={Date.now()}><LanguageSwitcher/>{children}</RankingClockProvider></LocaleProvider></body></html>;
}

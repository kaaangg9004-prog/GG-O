import type { Metadata, Viewport } from 'next';
import './globals.css';
import {LocaleProvider} from '@/components/locale-provider';
import {RankingClockProvider} from '@/components/ranking-clock';
import {LanguageSwitcher} from '@/components/language-switcher';

const googleVerification = process.env.GGO_GOOGLE_SITE_VERIFICATION?.trim()
  || 'lqVJttjgAcdwg7MwganzpSY8_jdD7HAdCUv3kjpP7Fs';
const naverVerification = process.env.GGO_NAVER_SITE_VERIFICATION?.trim() || '161f49b663444bbf14bbb2aab389b876432f716a';

export const metadata: Metadata = {
  title: 'GG-O | 한국과 베트남의 취향이 만나는 놀이터',
  description: '한국과 베트남의 패션, 뷰티, 음악부터 소소한 일상까지. GG-O에서 좋아하는 것을 익명으로 이야기하고 투표로 서로의 취향을 알아보세요.',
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

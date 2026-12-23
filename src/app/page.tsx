import DemoAccess from '@/components/demo-access';
import type { Metadata } from 'next';

const previewTitle = 'GG-O | 한국과 베트남의 취향이 만나는 놀이터';
const previewDescription = '한국과 베트남의 패션, 뷰티, 음악부터 소소한 일상까지. GG-O에서 좋아하는 것을 익명으로 이야기하고 투표로 서로의 취향을 알아보세요.';

export const metadata: Metadata = {
  title: 'GG-O | 한국과 베트남의 취향이 만나는 놀이터',
  alternates: { canonical: 'https://www.gg-o.net/' },
  description: previewDescription,
  robots: { index: (process.env.VERCEL_ENV ?? process.env.NODE_ENV) === 'production', follow: true },
  twitter: {card:'summary',title:previewTitle,description:previewDescription},
  openGraph: {
    locale:'ko_KR',siteName:'GG-O',url:'https://www.gg-o.net/',
    title: previewTitle,
    description: previewDescription,
    type: 'website',
  },
};

const siteName = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  inLanguage: 'ko-KR',
  url: 'https://www.gg-o.net/',
  name: 'GG-O',
  alternateName: ['GGO', '지지오'],
};

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteName) }} />
    <DemoAccess />
  </>;
}

import DemoAccess from '@/components/demo-access';
import type { Metadata } from 'next';

const previewTitle = 'GG-O | 이름은 몰라도, 마음은 통하니까.';
const previewDescription = '가벼운 일상부터 말하기 어려웠던 고민까지, 편안하게 이야기를 나누는 익명 커뮤니티.';

export const metadata: Metadata = {
  title: 'GG-O | 이름은 몰라도, 마음은 통하니까.',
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

import './globals.css';
import { Sarabun } from 'next/font/google';

export const metadata = {
  metadataBase: new URL('https://theoldnewresource.com'),
  title: {
    default: 'The Old New Resource — เรือนไทยสีขาวติดคลองสระบัว ใกล้วัดหน้าพระเมรุ',
    template: '%s | The Old New Resource',
  },
  description:
    'ที่พักเงียบสงบในอยุธยา เดิน 5 นาทีถึงวัดหน้าพระเมรุ ห้องกว้าง Wi-Fi ฟรี ที่จอดรถฟรี เดินทางสะดวกจากกรุงเทพฯ ประมาณ 2 ชั่วโมง',
  openGraph: {
    title: 'The Old New Resource — เรือนไทยสีขาวติดคลองสระบัว ใกล้วัดหน้าพระเมรุ',
    description:
      'ที่พักเงียบสงบในอยุธยา เดิน 5 นาทีถึงวัดหน้าพระเมรุ ห้องกว้าง Wi-Fi ฟรี ที่จอดรถฟรี เดินทางสะดวกจากกรุงเทพฯ ประมาณ 2 ชั่วโมง',
    url: 'https://theoldnewresource.com',
    images: [
      {
        url: '/images/house-1.jpg',
        width: 1200,
        height: 630,
        alt: 'The Old New Resource',
      },
    ],
    type: 'website',
    locale: 'th_TH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Old New Resource — เรือนไทยสีขาวติดคลองสระบัว ใกล้วัดหน้าพระเมรุ',
    description:
      'ที่พักเงียบสงบในอยุธยา เดิน 5 นาทีถึงวัดหน้าพระเมรุ ห้องกว้าง Wi-Fi ฟรี ที่จอดรถฟรี เดินทางสะดวกจากกรุงเทพฯ ประมาณ 2 ชั่วโมง',
    images: ['/images/house-1.jpg'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

const sarabun = Sarabun({ subsets: ['thai', 'latin'], weight: ['400', '700'] });

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className={`${sarabun.className} bg-stone-100 text-stone-800 antialiased`}>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import InquiryModal from '@/components/InquiryModal';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Susanta Daw | Tech Entrepreneur & Business Consultant',
  description: 'Professional portfolio of Susanta Daw, founder of BongoBiz. Expert in Business Consulting, Web Development, and Automation with 14+ years of experience.',
  keywords: ['Susanta Daw', 'BongoBiz', 'Business Consultant West Bengal', 'Next.js Developer', 'Automation Expert'],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Susanta Daw | Tech Entrepreneur & Business Consultant',
    description: 'Expert in Business Consulting, Web Development, and Automation.',
    url: 'https://pro.bongobiz.com', // Replace with your actual domain later
    siteName: 'Susanta Daw Portfolio',
    images: [
      {
        url: '/profile.jpg', // Pointing to your profile picture in public folder
        width: 800,
        height: 600,
        alt: 'Susanta Daw Profile',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsAppButton />
        <InquiryModal />
      </body>
    </html>
  );
}

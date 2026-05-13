import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import InquiryModal from '@/components/InquiryModal';
import { sharedMetadata } from "./metadata"; // ১. আপনার নতুন ফাইলটি এখানে কানেক্ট করলাম

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ২. এখানে আপনার বিশাল বড় মেটাডেটা বক্সটা সরিয়ে শুধু নিচের এক লাইন করে দিলাম
export const metadata = sharedMetadata;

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
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VRExperience | Next-Generation Virtual Reality Platform",
  description: "Experience the future of virtual reality with our cutting-edge VR platform. Immersive 4K visuals, spatial audio, and intuitive controls for the ultimate VR experience.",
  keywords: "virtual reality, VR, immersive technology, 4K VR, spatial audio, VR platform, virtual worlds, VR experiences",
  authors: [{ name: "VRExperience Team" }],
  creator: "VRExperience",
  publisher: "VRExperience",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://vrexperience.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "VRExperience | Next-Generation Virtual Reality Platform",
    description: "Experience the future of virtual reality with our cutting-edge VR platform. Immersive 4K visuals, spatial audio, and intuitive controls.",
    url: 'https://vrexperience.com',
    siteName: 'VRExperience',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'VRExperience - Virtual Reality Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "VRExperience | Next-Generation Virtual Reality Platform",
    description: "Experience the future of virtual reality with our cutting-edge VR platform.",
    images: ['/twitter-image.jpg'],
    creator: '@vrexperience',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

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
  title: {
    default: "ጥሪ Digital • Wedding Invitations & Events",
    template: "%s | ጥሪ Digital",
  },
  description:
    "Ethiopia's premier digital wedding invitation platform. Beautiful interactive invitations, live RSVP tracking, Google Maps venue navigation, background wedding music, and QR entrance passes.",
  icons: {
    icon: [
      { url: "/icon.svg?v=4", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg?v=4",
    apple: "/icon.svg?v=4",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

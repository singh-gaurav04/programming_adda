import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Programming Adda - Learn Programming, Build Your Future",
  description: "A startup platform dedicated to teaching programming skills and helping developers grow their careers",
  icons: {
    icon: "/LOGO.jpg",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <PageTransition>
        <AnnouncementBanner />
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
        </PageTransition>
      </body>
    </html>
  );
}

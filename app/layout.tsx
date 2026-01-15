import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SessionProvider } from "@/components/providers/SessionProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Do402 - Discover Events in Phoenix, Mesa, Chandler & More",
  description: "Find the best events happening in the Phoenix metropolitan area. Music, food, arts, culture, and more in Phoenix, Mesa, Chandler, Scottsdale, and surrounding areas.",
  keywords: ["Phoenix events", "Mesa events", "Chandler events", "Scottsdale events", "Arizona events", "event discovery"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
              {children}
            </main>
            <Footer />
          </div>
        </SessionProvider>
      </body>
    </html>
  );
}

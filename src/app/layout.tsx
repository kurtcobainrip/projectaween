import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lashes by Ween | Premium Eyelash Salon Malaysia",
  description: "Luxury eyelash services in Malaysia. Book your Classic, Volume, or Hybrid lash extensions online with real-time availability.",
  keywords: ["eyelash extensions malaysia", "lashes by ween", "eyelash booking kl", "beauty salon malaysia"],
  icons: {
    icon: "/logo.png",
  },
};

import { AuthProvider } from "@/components/AuthProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}

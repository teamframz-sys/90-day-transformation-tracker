import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "90-Day Transformation Tracker",
  description: "Your personal fitness and lifestyle transformation companion",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Transform90",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {/* Background gradient mesh */}
        <div className="fixed inset-0 -z-10 bg-gradient-mesh opacity-20 blur-3xl" />

        {/* Main content area */}
        <main className="min-h-screen pb-24">
          {children}
        </main>

        {/* Bottom navigation */}
        <BottomNav />
      </body>
    </html>
  );
}

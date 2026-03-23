import type { Metadata } from "next";
import { Header } from "@/components/header/header";
import { Sidebar } from "@/components/sidebar/sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "MineralVault — Real-Time Mineral Price Tracking & Insights",
  description: "Track mineral prices, market trends, and get expert insights on precious metals, base metals, rare earths, and gemstones.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0a0a0f]" style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
        <Header />
        <div className="flex flex-1 pt-16">
          <Sidebar />
          <main className="flex-1 lg:ml-64 min-h-screen bg-grid-pattern overflow-x-hidden min-w-0">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

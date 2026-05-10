import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SolanaWalletProvider } from "@/providers/WalletProvider";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TipChain — Solana Tip Jar for Creators",
  description: "Support your favorite creators with instant SOL tips on Solana. Fast, cheap, decentralized.",
  openGraph: {
    title: "TipChain",
    description: "Decentralized creator tipping powered by Solana",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        {/* Tailwind CSS Play CDN — full utility class support */}
        <Script
          src="https://cdn.tailwindcss.com"
          strategy="beforeInteractive"
        />
        <Script id="tailwind-config" strategy="beforeInteractive">{`
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  solana: { purple: '#9945FF', green: '#14F195' },
                },
              },
            },
          }
        `}</Script>
      </head>
      <body className="min-h-full flex flex-col bg-[#050510] text-slate-100">
        <SolanaWalletProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#0d0d1a',
                color: '#e2e8f0',
                border: '1px solid rgba(153, 69, 255, 0.3)',
                borderRadius: '12px',
              },
              success: {
                iconTheme: { primary: '#14F195', secondary: '#050510' },
              },
              error: {
                iconTheme: { primary: '#ff4d4d', secondary: '#050510' },
              },
            }}
          />
        </SolanaWalletProvider>
      </body>
    </html>
  );
}

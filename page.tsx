import type { Metadata } from "next";
import "./globals.css";
import { Orbitron, Fira_Code } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const fira = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DNAi Humans – Engineer Your AI Influencer",
  description:
    "DNAi Humans lets you synthesize deployment-ready AI influencer personas with photos, content strategy, and monetization in under 60 seconds.",
  openGraph: {
    title: "DNAi Humans – Engineer Your AI Influencer",
    description:
      "Synthesize fully-fleshed AI influencer personas with DNA-locked visuals, 30-day calendars, and revenue roadmaps.",
    url: "https://yourdomain.com",
    siteName: "DNAi Humans",
    images: [
      {
        url: "https://yourdomain.com/og.png",
        width: 1200,
        height: 630,
        alt: "DNAi Humans",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DNAi Humans – Engineer Your AI Influencer",
    description:
      "SaaS lab for synthesizing AI influencer personas with strategy and visuals.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${fira.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-slate-100 min-h-screen bg-grid relative overflow-x-hidden">
        <div className="fixed inset-0 pointer-events-none scanlines z-10" />
        <div className="fixed inset-0 pointer-events-none opacity-60">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan/10 via-transparent to-pink/10" />
        </div>
        <main className="relative z-20">{children}</main>
      </body>
    </html>
  );
}


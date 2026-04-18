import type { Metadata } from "next";
import { Press_Start_2P, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gowri Preetam Gunisetty — Portfolio",
  description:
    "Research assistant building production-grade RAG systems, geospatial data pipelines, and locally-run LLM tooling at San Jose State University.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Gowri Preetam Gunisetty — Portfolio",
    description:
      "Research assistant building production-grade RAG systems, geospatial data pipelines, and locally-run LLM tooling at San Jose State University.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            background: `
              radial-gradient(2px 2px at 20% 30%, rgba(255,255,255,0.4) 50%, transparent 50%),
              radial-gradient(1px 1px at 60% 70%, rgba(255,255,255,0.3) 50%, transparent 50%),
              radial-gradient(1px 1px at 80% 20%, rgba(251,208,0,0.4) 50%, transparent 50%),
              radial-gradient(2px 2px at 35% 85%, rgba(255,255,255,0.3) 50%, transparent 50%),
              radial-gradient(1px 1px at 90% 60%, rgba(229,37,33,0.3) 50%, transparent 50%),
              radial-gradient(1px 1px at 10% 50%, rgba(255,255,255,0.3) 50%, transparent 50%),
              radial-gradient(1px 1px at 50% 15%, rgba(67,176,71,0.3) 50%, transparent 50%)
            `,
            backgroundSize:
              "600px 600px, 400px 400px, 500px 500px, 300px 300px, 700px 700px, 450px 450px, 350px 350px",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
        {children}
      </body>
    </html>
  );
}

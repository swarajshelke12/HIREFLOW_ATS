import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

function resolveSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "https://hireflow.app";
  try {
    return new URL(raw);
  } catch {
    return new URL("https://hireflow.app");
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f4f4f5",
};

export const metadata: Metadata = {
  metadataBase: resolveSiteUrl(),
  title: {
    default: "HireFlow | Studio Candidate Application Portal",
    template: "%s | HireFlow",
  },
  description: "Studio-minimal candidate intake portal and automated applicant tracking workflow.",
  keywords: ["ATS", "Candidate Portal", "HireFlow", "Recruitment", "Applicant Tracking"],
  authors: [{ name: "HireFlow Studio" }],
  openGraph: {
    type: "website",
    title: "HireFlow | Studio Candidate Application Portal",
    description: "Direct, distraction-free candidate intake built for craftspeople.",
    siteName: "HireFlow",
  },
  twitter: {
    card: "summary_large_image",
    title: "HireFlow | Studio Candidate Application Portal",
    description: "Direct, distraction-free candidate intake built for craftspeople.",
  },
  robots: {
    index: true,
    follow: true,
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
        className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-[#f4f4f5] text-[#111111]`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#111111] focus:text-white focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>
        {children}
        <Toaster
          position="bottom-right"
          theme="light"
          toastOptions={{
            style: {
              background: "#ffffff",
              color: "#111111",
              border: "1px solid rgba(17, 17, 17, 0.08)",
              boxShadow: "0 12px 32px -8px rgba(17, 17, 17, 0.12)",
              borderRadius: "1rem",
              fontFamily: "var(--font-inter), sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}

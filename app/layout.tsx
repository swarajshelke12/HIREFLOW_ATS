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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f4f4f5",
};

export const metadata: Metadata = {
  title: "HireFlow | Studio Candidate Application Portal",
  description: "Studio-minimal candidate intake portal and automated applicant tracking workflow.",
  keywords: ["ATS", "Candidate Portal", "HireFlow", "Recruitment", "Applicant Tracking"],
  authors: [{ name: "HireFlow Studio" }],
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

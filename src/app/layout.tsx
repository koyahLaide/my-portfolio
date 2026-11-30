import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/portfolio/ThemeProvider";
import profile from "@/data/profile.json";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${profile.displayName} | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.portfolio),
  title: {
    default: title,
    template: `%s | ${profile.displayName}`,
  },
  description: profile.seoDescription,
  applicationName: `${profile.displayName} Portfolio`,
  authors: [{ name: profile.displayName, url: profile.portfolio }],
  creator: profile.displayName,
  alternates: { canonical: "/" },
  icons: { icon: "/application.jpg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.portfolio,
    siteName: profile.displayName,
    title,
    description: profile.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.seoDescription,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}>
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}

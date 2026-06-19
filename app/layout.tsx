import type { Metadata, Viewport } from "next";
import { Inter, Vazirmatn } from "next/font/google";
import { ClerkProviderOptional } from "@/components/clerk-provider-optional";
import { TestVersionProvider } from "@/components/test-version-provider";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Citizenship Study — US Naturalization Test",
  description:
    "Bilingual (English/Farsi) study app for the USCIS naturalization civics test.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${vazirmatn.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground min-h-full flex flex-col font-sans">
        <ClerkProviderOptional>
          <TestVersionProvider>
            <SiteHeader />
            <div className="flex-1 flex flex-col">{children}</div>
          </TestVersionProvider>
        </ClerkProviderOptional>
      </body>
    </html>
  );
}

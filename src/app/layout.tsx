import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Hind_Siliguri, Inter } from "next/font/google";
import { FontWrapper } from "@/components/shared/FontWrapper";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { OfflineBanner } from "@/components/pwa/OfflineBanner";
import { PwaRegister } from "@/components/pwa/PwaRegister";
import { AdvisoryProvider } from "@/context/AdvisoryContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { MarketplaceProvider } from "@/context/MarketplaceContext";
import { NotificationsProvider } from "@/context/NotificationsContext";
import { PriceAlertsProvider } from "@/context/PriceAlertsContext";
import { ReviewsProvider } from "@/context/ReviewsContext";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgriSense AI — AI for Farmers",
  description:
    "AI-powered agriculture platform for Bangladeshi farmers — disease detection, weather, crop planning, and marketplace.",
  applicationName: "AgriSense AI",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "AgriSense",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1B4D3E" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1A14" },
  ],
  width: "device-width",
  initialScale: 1,
};

const langInitScript = `(function(){try{var l=localStorage.getItem('agrisense-lang')||localStorage.getItem('krishiai-lang');if(l==='en'||l==='bn'){document.documentElement.lang=l;document.documentElement.dataset.lang=l;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={`${hindSiliguri.variable} ${inter.variable} min-h-full antialiased bg-background text-foreground`}
      >
        <Script
          id="agrisense-lang-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: langInitScript }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <MarketplaceProvider>
              <PriceAlertsProvider>
                <NotificationsProvider>
                  <ReviewsProvider>
                    <AdvisoryProvider>
                      <PwaRegister />
                      <OfflineBanner />
                      <FontWrapper>{children}</FontWrapper>
                    </AdvisoryProvider>
                  </ReviewsProvider>
                </NotificationsProvider>
              </PriceAlertsProvider>
            </MarketplaceProvider>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

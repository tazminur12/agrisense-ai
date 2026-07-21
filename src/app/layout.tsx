import type { Metadata } from "next";
import Script from "next/script";
import { Hind_Siliguri, Inter } from "next/font/google";
import { FontWrapper } from "@/components/shared/FontWrapper";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { LanguageProvider } from "@/context/LanguageContext";
import { MarketplaceProvider } from "@/context/MarketplaceContext";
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
              <FontWrapper>{children}</FontWrapper>
            </MarketplaceProvider>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import MotionProvider from "@/components/MotionProvider";
import ThemeScript from "@/components/ThemeScript";
import ThemeToggle from "@/components/ThemeToggle";
import ScrollBuddy from "@/components/fx/ScrollBuddy";
import PageAtmosphere from "@/components/PageAtmosphere";
import CalendlyLoader from "@/components/CalendlyLoader";
import CookieConsent from "@/components/CookieConsent";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://jta-software.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "JTA Software — AI, Automation & Software Development",
  description:
    "JTA Software builds fast websites, custom web applications, business automation and production AI systems. Simple when it should be, powerful when it needs to be.",
  keywords: [
    "JTA Software",
    "AI development",
    "business automation",
    "custom software",
    "web application development",
    "AI systems",
  ],
  openGraph: {
    title: "JTA Software — AI, Automation & Software Development",
    description:
      "From fast, polished websites to custom AI systems and business automation, JTA Software turns ideas and manual processes into technology that works.",
    url: siteUrl,
    siteName: "JTA Software",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "JTA Software" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JTA Software — AI, Automation & Software Development",
    description:
      "From fast, polished websites to custom AI systems and business automation, JTA Software turns ideas and manual processes into technology that works.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} ${jetbrainsMono.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-surface text-ink">
        <ThemeScript />
        <CalendlyLoader />
        <MotionProvider>
          <PageAtmosphere />
          <div data-jta-app className="relative z-10 flex min-h-full flex-1 flex-col">
            <ScrollProgress />
            <CustomCursor />
            <ScrollBuddy />
            <ThemeToggle />
            <Nav />
            {children}
            <Footer />
          </div>
          <CookieConsent />
        </MotionProvider>
      </body>
    </html>
  );
}

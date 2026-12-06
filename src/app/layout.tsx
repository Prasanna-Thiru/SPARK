import type { Metadata, Viewport } from "next";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProgressBar from "@/components/ui/ProgressBar";
import PageTransition from "@/components/ui/PageTransition";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import FloatingWhatsAppCta from "@/components/mobile/FloatingWhatsAppCta";
import "@/styles/globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0B" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Spark Event Management | Chennai",
    template: "%s | Spark Event Management",
  },
  description:
    "Spark Event Management provides event planning, corporate events, brand activations, digital marketing, promotional campaigns, creative media and manpower solutions in Chennai and across India.",
  keywords: [
    "event management company in Chennai",
    "corporate event organisers in Chennai",
    "brand activation agency Chennai",
    "digital marketing services Chennai",
    "event manpower suppliers Chennai",
    "promotional staffing agency",
    "exhibition management services",
    "marketing and promotional agency",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Spark Event Management",
    title: "Spark Event Management | Event Management & Marketing Company in Chennai",
    description: "Creating Experiences. Connecting Brands. Making Things Happen.",
  },
  robots: { index: true, follow: true },
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('spark-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (stored === 'dark' || stored === 'light') ? stored : (prefersDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-white text-brand-dark dark:bg-[#0B0B0B] dark:text-gray-100">
        <ThemeProvider>
          <ProgressBar />
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 4000,
              style: { fontFamily: "Inter, sans-serif", fontSize: "14px" },
              success: { iconTheme: { primary: "#E8390E", secondary: "#fff" } },
            }}
          />
          <Navbar />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingWhatsAppCta />
        </ThemeProvider>
      </body>
    </html>
  );
}

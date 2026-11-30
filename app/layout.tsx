import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { AppProvider } from "./context/AppContext";
import { AppShell } from "./components/AppShell";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#4F6EF7",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://navigo.dpdns.org"),
  title: {
    default: "Navigo - Bot WhatsApp Multifungsi dengan Fitur Premium",
    template: "%s | Navigo",
  },
  description:
    "Bot WhatsApp multifungsi dengan fitur lengkap: unduhan media sosial, pembuat stiker, manajemen grup, dan berbagai permainan interaktif.",
  openGraph: {
    type: "website",
    url: "https://navigo.dpdns.org",
    siteName: "Navigo",
    title: "Navigo - Bot WhatsApp Multifungsi dengan Fitur Premium",
    description:
      "Unduh media sosial tanpa watermark, buat stiker otomatis, kelola grup WhatsApp, dan nikmati fitur self-host bot.",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Navigo - Bot WhatsApp Multifungsi dengan Fitur Premium",
    description:
      "Bot WhatsApp multifungsi dengan fitur lengkap dan dashboard manajemen mandiri.",
  },
};

const themeInitScript = `
  !function(){try{"light"===localStorage.getItem("theme")?document.documentElement.classList.remove("dark"):document.documentElement.classList.add("dark")}catch(t){}}()
`;

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {adsenseClient && (
          <Script
            id="adsense-script"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </head>
      <body className="font-sans antialiased">
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
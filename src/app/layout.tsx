import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollChoreography } from "@/components/motion/scroll-choreography";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://piipkp.or.id"),
  title: {
    default: "PII Cabang Pangkalpinang — Persatuan Insinyur Indonesia",
    template: "%s | PII Pangkalpinang",
  },
  description:
    "Portal resmi Persatuan Insinyur Indonesia (PII) Cabang Kota Pangkalpinang: panduan sertifikasi IPP/IPM/IPU, registrasi STRI, warta keteknikan, agenda PKB/SKPK, dan repositori hukum keinsinyuran.",
  keywords: [
    "PII Pangkalpinang",
    "Persatuan Insinyur Indonesia",
    "Insinyur Bangka Belitung",
    "Program Profesi Insinyur",
    "Sertifikasi Insinyur",
    "STRI",
    "FAIP",
    "Agenda PII",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://piipkp.or.id",
    title: "PII Cabang Pangkalpinang",
    description:
      "Portal resmi PII Pangkalpinang dengan panduan sertifikasi, warta keteknikan, agenda SKPK, dan jejaring insinyur Bangka Belitung.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PII Pangkalpinang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@pii_pangkalpinang",
    title: "PII Cabang Pangkalpinang",
    description:
      "Portal resmi PII Pangkalpinang dengan berita, agenda, layanan, dan jejaring insinyur Bangka Belitung.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo-pii-black.png", type: "image/png", sizes: "196x196" },
    ],
    apple: "/logo-pii-black.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var s=localStorage.getItem('color-scheme');if(s==='light'||s==='dark'){document.querySelector('meta[name=\"color-scheme\"]').content=s;}}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-folio focus:bg-copper-fill focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-copper-on-fill"
        >
          Lewati ke konten utama
        </a>
        <Header />
        <ScrollChoreography />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex flex-1 flex-col pt-[var(--header-height)] outline-none"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

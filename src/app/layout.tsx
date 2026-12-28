import type { Metadata } from "next";
import { Outfit, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/site-chrome";
import { getCmsSection } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const workSans = Work_Sans({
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

export async function generateMetadata(): Promise<Metadata> {
  const site = await getCmsSection("site");
  let metadataBase: URL | undefined;
  try {
    metadataBase = new URL(site.siteUrl);
  } catch {
    metadataBase = new URL("https://piipkp.or.id");
  }

  return {
    metadataBase,
    title: {
      default: site.seoTitle,
      template: site.seoTitleTemplate,
    },
    description: site.seoDescription,
    keywords: site.seoKeywords,
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: site.siteUrl,
      title: site.brandName,
      description: site.seoDescription,
      images: [
        {
          url: site.ogImageUrl,
          width: 1200,
          height: 630,
          alt: site.brandName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.brandName,
      description: site.seoDescription,
      images: [site.ogImageUrl],
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: site.logoUrl, type: "image/png", sizes: "196x196" },
      ],
      apple: site.logoUrl,
      shortcut: "/favicon.ico",
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [site, navigation] = await Promise.all([
    getCmsSection("site"),
    getCmsSection("navigation"),
  ]);

  return (
    <html
      lang="id"
      className={`${outfit.variable} ${workSans.variable} ${ibmPlexMono.variable}`}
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
        <SiteChrome site={site} navigation={navigation}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}

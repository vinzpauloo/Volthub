import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Orbitron } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatSupport from "@/components/common/ChatSupport";
import GoogleAdsTag from "@/components/marketing/GoogleAdsTag";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { cn } from "@/lib/utils";
import { jsonLd, organizationJsonLd, softwareApplicationJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.volthub.ph";
const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-MHLCDHH4";
const uetId = process.env.NEXT_PUBLIC_UET_ID || "187244204";
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1668104927560679";
const openAiPixelId =
  process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID || "LH84vHvLftHqmCFWgaQzU3";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "EV Charging Stations & Solar Carports Philippines | VoltHub",
    template: "%s | VoltHub",
  },
  description: "DOE-accredited EV charging station provider in the Philippines: solar carports with EV chargers, AC/DC chargers, and a charging platform that helps site owners run stations, plus solar and battery storage.",
  keywords: [
    "EV charging company Philippines",
    "EV charging station provider Philippines",
    "EV charging station business Philippines",
    "DOE accredited EVCS provider",
    "solar carport Philippines",
    "solar carport EV charging station",
    "energy storage",
    "EV charging",
    "solar energy",
    "battery storage",
    "renewable energy",
    "commercial energy solutions",
    "residential solar",
    "smart grid",
    "Philippines energy",
    "VoltHub",
  ],
  authors: [{ name: "VoltHub Energy" }],
  creator: "VoltHub Energy",
  publisher: "VoltHub Energy",
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "VoltHub Energy",
    title: "EV Charging Stations & Solar Carports Philippines",
    description: "DOE-accredited EV charging station provider in the Philippines: solar carports with EV chargers, AC/DC chargers, and a charging platform that helps site owners run stations, plus solar and battery storage.",
    images: [
      {
        url: "/HomeBanner/banner1.png",
        width: 1200,
        height: 630,
        alt: "VoltHub solar, battery storage and EV charging solutions in the Philippines",
      },
      {
        url: "/volthub-logo-black-text.png",
        width: 1200,
        height: 630,
        alt: "VoltHub Energy Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EV Charging Stations & Solar Carports Philippines",
    description: "DOE-accredited EV charging station provider in the Philippines: solar carports with EV chargers, charging platform, solar and battery storage.",
    images: ["/HomeBanner/banner1.png"],
    creator: "@VoltHubEnergy",
  },
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  verification: {
    google: [
      "CrBtAsNq6snaLeauSnsf3wI2UlYZOqfebnS4sxiWPbc",
      "xUQ9e4WRH2-sfDZCvzNVX55tfDotk5pPjeJ3jUMRfIo",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning={true}>
      <head>
        <script
          id="openai-measurement-pixel"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,u){
if(w.oaiq)return;
var q=function(){q.q.push(arguments)};
q.q=[];w.oaiq=q;
var js=d.createElement(s);js.async=true;js.src=u;
var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(js,f);
})(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
oaiq("init",{pixelId:${JSON.stringify(openAiPixelId)}});`,
          }}
        />
      </head>
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          orbitron.variable,
          "antialiased"
        )}
      >
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />
        <GoogleAdsTag />
        <Script
          id="bing-uet-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,t,u,o){w[u]=w[u]||[];o.ts=(new Date).getTime();var n=d.createElement(t);
n.src="https://bat.bing.net/bat.js?ti="+o.ti+("uetq"!=u?"&q="+u:"");n.async=1;
n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&"loaded"!==s&&"complete"!==s||(
o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad"),n.onload=n.onreadystatechange=null)};
var i=d.getElementsByTagName(t)[0];i.parentNode.insertBefore(n,i);
})(window,document,"script","uetq",{ti:"${uetId}",enableAutoSpaTracking:true});`,
          }}
        />
        <Script
          id="meta-pixel-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{ display: "none", visibility: "hidden" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: jsonLd(organizationJsonLd) }}
          />
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: jsonLd(softwareApplicationJsonLd) }}
          />
          <Header />
          {children}
          <Footer />
          <ChatSupport />
        </ThemeProvider>
      </body>
    </html>
  );
}

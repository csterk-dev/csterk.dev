import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import "../styles/site.css";
import { Provider } from "../components/ui/provider";
import { SiteLayout } from "../components/layout/SiteLayout";
import { GA_STREAM_ID } from "../constants/api";
import { BASE_URL, DEFAULT_SEO_CONFIG, SITE_NAME, SITE_NAME_TEMPLATE, SITE_OWNER } from "../constants/site.config";
import { getSiteNavLinks } from "../content";
import { Anta, OpenSans } from "../fonts";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: SITE_NAME,
    template: SITE_NAME_TEMPLATE
  },
  description: DEFAULT_SEO_CONFIG.description,
  authors: [{ name: SITE_OWNER }],
  alternates: { canonical: "./" },
  icons: {
    icon: [
      { url: "/static/favicons/v3/favicon.ico" },
      {
        url: "/static/favicons/v3/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png"
      },
      {
        url: "/static/favicons/v3/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png"
      }
    ],
    apple: [
      {
        url: "/static/favicons/v3/apple-touch-icon.png",
        sizes: "180x180"
      }
    ]
  },
  manifest: "/static/favicons/v3/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "./",
    siteName: SITE_NAME,
    title: DEFAULT_SEO_CONFIG.title,
    description: DEFAULT_SEO_CONFIG.description,
    images: [
      {
        url: DEFAULT_SEO_CONFIG.ogImage.url,
        width: DEFAULT_SEO_CONFIG.ogImage.width,
        height: DEFAULT_SEO_CONFIG.ogImage.height,
        alt: DEFAULT_SEO_CONFIG.title
      }
    ]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Prevents zooming behaviour on mobile devices when focusing a field.
  maximumScale: 1,
  userScalable: false,
  // brand.900. The theme cannot be imported into a server component.
  themeColor: "#043C3B",
  // The site is dark only. Declared up front so a light browser setting cannot flash native light UI or trigger auto-dark.
  colorScheme: "dark"
};

const RootLayout = ({ children }: { children: ReactNode; }) => {
  return (
    // suppressHydrationWarning is required by next-themes, which sets the theme class on <html>. It only applies one level deep.
    <html
      className={`${OpenSans.variable} ${Anta.variable}`} data-scroll-behavior="smooth" lang="en-AU"
      suppressHydrationWarning>
      <body>
        {GA_STREAM_ID ? <GoogleAnalytics gaId={GA_STREAM_ID} /> : null}
        <Provider>
          <SiteLayout navLinks={getSiteNavLinks()}>
            {children}
          </SiteLayout>
        </Provider>
      </body>
    </html>
  );
};

export default RootLayout;

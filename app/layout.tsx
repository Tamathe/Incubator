import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ukyincubator.com",
  ),
  title: "AI Incubator at UK",
  description:
    "UK students, faculty and staff share their AI projects on Fridays at noon Eastern on Microsoft Teams.",
  icons: {
    icon: {
      url: "/ai-at-uk-incubator-logo-favicon.png",
      type: "image/png",
    },
  },
  openGraph: {
    title: "AI Incubator at UK",
    description:
      "UK students, faculty and staff share their AI projects on Fridays at noon Eastern on Microsoft Teams.",
    type: "website",
    siteName: "AI Incubator @ University of Kentucky",
    url: "/",
    images: [
      {
        url: "/media/incubator-commercial-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "AI Incubator members at a University of Kentucky showcase above the Incubator logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Incubator at UK",
    description:
      "UK students, faculty and staff share their AI projects on Fridays at noon Eastern on Microsoft Teams.",
    images: ["/media/incubator-commercial-poster.jpg"],
  },
};

// Inline script: apply persisted theme/accent/density BEFORE first paint to avoid flash.
const themeInitScript = `(function(){
  try {
    var raw = localStorage.getItem('aiincubator.settings.v2');
    var s = raw ? JSON.parse(raw) : null;
    var theme   = (s && s.theme)   || 'dark';
    var accent  = (s && s.accent)  || 'blue';
    var density = (s && s.density) || 'default';
    var r = document.documentElement;
    r.setAttribute('data-theme', theme);
    r.setAttribute('data-accent', accent);
    r.setAttribute('data-density', density);
  } catch(e) {}
})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" data-accent="blue" data-density="default">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

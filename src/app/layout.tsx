import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/geist-mono";
import "@/styles/globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ClarityInit } from "@/components/ClarityInit";
import { AppShell } from "@/components/AppShell";
import { CopyGuard } from "@/components/CopyGuard";
import { LinkTracker } from "@/components/LinkTracker";
import { pageMetadata, SITE_URL } from "@/lib/seo";

const GA_MEASUREMENT_ID = "G-WFJZZFCV16";
const CLARITY_PROJECT_ID = "zfut5gvumc";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ path: "/" }),
  applicationName: "Fret Quest",
  manifest: "/manifest.webmanifest",
  icons: { icon: { url: "/icons/quest-mark.svg", type: "image/svg+xml" }, apple: "/icons/icon-192.png" },
  appleWebApp: { capable: true, title: "FretQuest" },
};

export const viewport: Viewport = { themeColor: "#111111", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es">
    <body className="font-sans antialiased">
      <AppShell>{children}</AppShell>
      <CopyGuard/>
      <LinkTracker/>
      {process.env.NODE_ENV === "production" && (
          <>
            <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
            <ClarityInit projectId={CLARITY_PROJECT_ID} />
          </>
        )}
    </body>
  </html>;
}

import { awdsColors } from "@andrewwestling/tailwind-config";
import { Metadata, Viewport } from "next";
import { Suspense } from "react";

import { Footer } from "@components/Footer";
import { GoatCounter } from "@components/GoatCounter";
import { Header } from "@components/Header";
import { PostHogProvider } from "@components/PostHogProvider";

import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: awdsColors.primary.DEFAULT,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://andrewwestling.com"),
  title: {
    template: "%s | andrewwestling.com",
    default: "andrewwestling.com",
  },
  description:
    "Andrew M Westling is a design engineer in New York City building web products, design systems, frontend platforms, and a software factory for agent-assisted product development.",
  icons: {
    icon: "/assets/favicon/favicon-32x32.png",
    shortcut: "/assets/favicon/favicon.ico",
    apple: "/assets/favicon/apple-touch-icon.png",
  },
  manifest: "/assets/favicon/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // Relative to metadataBase + the current route, so each page is its own canonical
    canonical: "./",
  },
  openGraph: {
    siteName: "andrewwestling.com",
    type: "website",
    url: "./",
  },
};

export default function App({
  children,
  breadcrumbs,
}: {
  children: React.ReactNode;
  breadcrumbs: React.ReactNode;
}) {
  return (
    <html>
      <body className="bg-background dark:bg-background-dark text-text dark:text-text-dark">
        <PostHogProvider>
          <Suspense>
            <GoatCounter />
          </Suspense>
          <div className="flex flex-col min-h-screen">
            <Header>{breadcrumbs}</Header>
            <main className="flex-1">
              <div className="max-w-container mx-auto w-full px-4">
                {children}
              </div>
            </main>
            <Footer />
          </div>
        </PostHogProvider>
      </body>
    </html>
  );
}

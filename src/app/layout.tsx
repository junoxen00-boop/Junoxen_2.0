import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { RegionProvider } from "@/components/providers/RegionProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingUtilities } from "@/components/layout/FloatingUtilities";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { buildMetadata, getOrganizationJsonLd } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Junoxen | Premium Digital Marketing, Web & IT Growth Agency",
    description:
      "Full-stack digital marketing, SEO, Google & Meta Ads, Next.js web & app development, branding, virtual admin, and UAE company formation across India, Australia, and the UAE.",
    path: "/",
  }),
  icons: {
    icon: "/images/junoxen-icon.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgJsonLd = getOrganizationJsonLd();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0b172a]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <RegionProvider>
          <MotionProvider>
            <ScrollProgress />
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingUtilities />
            <CookieBanner />
          </MotionProvider>
        </RegionProvider>
      </body>
    </html>
  );
}

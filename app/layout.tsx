import type { Metadata } from "next";
import { Space_Grotesk, Newsreader, Baloo_2, Caveat } from "next/font/google";
import Nav from "@/components/Nav";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sejal Vijay | Technical Content Writer",
    template: "%s | Sejal Vijay",
  },
  description:
    "Four years (and counting) turning dense technical detail into content people actually want to read. Technical content writer based in Bengaluru, India.",
  keywords: [
    "technical content writer",
    "content writing",
    "B2B blogging",
    "thought leadership",
    "documentation",
    "portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${newsreader.variable} ${baloo.variable} ${caveat.variable}`}
    >
      <body className="antialiased">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <Nav />
        {children}
        <ContactSection />
        <Footer />
      </body>
    </html>
  );
}

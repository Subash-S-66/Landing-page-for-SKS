import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PageTransition } from "@/components/PageTransition";
import { FloatingWidgets } from "@/components/widgets/FloatingWidgets";
import Link from "next/link";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: '--font-space',
});

export const metadata: Metadata = {
  title: "SKS Services | Digital Experiences that Convert",
  description: "High-end cinematic portfolio for SKS Services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{ __html: `
          :root {
            --font-clash: 'Clash Display', sans-serif;
          }
        `}} />
      </head>
      <body className={`${spaceGrotesk.variable} antialiased bg-background text-primary overflow-x-hidden`}>
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <FloatingWidgets />
        </SmoothScroll>
      </body>
    </html>
  );
}

// Temporary Navbar component for structure
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 px-4 md:py-6 md:px-8 flex flex-col md:flex-row justify-between items-center backdrop-blur-md bg-background/80 border-b border-border transition-all duration-300 gap-4 md:gap-0">
      <Link href="/" className="font-clash font-bold text-xl tracking-wider uppercase text-primary hover:text-aurora-cyan transition-colors">
        SKS Services
      </Link>
      <div className="flex gap-4 md:gap-8 text-xs md:text-sm font-medium text-muted">
        <Link href="/#home" className="hover:text-primary transition-colors hover:glow">Home</Link>
        <Link href="/#services" className="hover:text-primary transition-colors hover:glow">Services</Link>
        <Link href="/#portfolio" className="hover:text-primary transition-colors hover:glow">Portfolio</Link>
        <Link href="/#contact" className="hover:text-primary transition-colors hover:glow">Contact</Link>
      </div>
    </nav>
  )
}

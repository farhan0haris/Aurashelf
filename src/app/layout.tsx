import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { SiteMeadow } from "@/components/site-meadow";

const geistSans = Manrope({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const display = Cormorant_Garamond({variable:"--font-lotus-display",subsets:["latin"],weight:["400","500","600","700"],style:["normal","italic"]});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AuraShelf",
    template: "%s · AuraShelf",
  },
  description:
    "A minimal, mood-based shelf for the books and movies you love.",
};

const THEME_SCRIPT = `(function(){var t=null;try{t=localStorage.getItem('theme')}catch(e){}var dark=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',dark);document.documentElement.style.colorScheme=dark?'dark':'light';})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <SiteMeadow />
        <Nav />
        <main className="lotus-main anim-main">
          {children}
        </main>
        <footer className="lotus-footer"><span>AURASHELF / THE PERSONAL CULTURE JOURNAL</span><span>BOOKS · FILMS · FEELINGS</span></footer>
      </body>
    </html>
  );
}
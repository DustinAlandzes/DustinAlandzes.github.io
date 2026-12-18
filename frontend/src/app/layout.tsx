import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader } from "next/font/google";
import { Footer, Header } from "@/components/SiteChrome";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Dustin Alandzes",
  description: "Dustin Alandzes",
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { type: "website", siteName: "Dustin Alandzes", title: "Dustin Alandzes", description: "Dustin Alandzes", url: "/" },
  twitter: { card: "summary", title: "Dustin Alandzes", description: "Dustin Alandzes" },
  authors: { name: "Dustin Alandzes" },
  keywords: ["Dustin", "Alandzes", "AWS", "Terraform", "Python", "React"]
};

// Runs before first paint: stored choice, else the system scheme (and follows it until a choice is stored).
const themeScript = `(function(){try{var d=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)');function a(){var s=localStorage.getItem('theme');d.dataset.theme=s==='light'||s==='dark'?s:(m.matches?'dark':'light')}a();m.addEventListener('change',a)}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className={"skip"} href={"#main"}>{"Skip to content"}</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

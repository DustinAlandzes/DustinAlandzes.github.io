import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader } from "next/font/google";
import { Footer, Header } from "@/components/SiteChrome";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  // Italic is used only in some post text, so do not preload the fonts on every page; they load when used.
  preload: false,
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Dustin Alandzes",
  description: "Dustin Alandzes",
  authors: { name: "Dustin Alandzes" },
  keywords: ["Dustin", "Alandzes", "AWS", "Terraform", "Python", "React"]
};

// Runs before first paint: stored choice, else the system scheme (and follows it until a choice is stored).
// Reading storage has its own try, so blocked storage still sets the theme and shows the toggle.
const themeScript = `(function(){try{var d=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)');function a(){var s=null;try{s=localStorage.getItem('theme')}catch(e){}d.dataset.theme=s==='light'||s==='dark'?s:(m.matches?'dark':'light')}a();m.addEventListener('change',a)}catch(e){}})()`;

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

import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { NoiseOverlay } from "@/components/noise-overlay";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Renan Pamplona",
  description:
    "Renan Pamplona — faço coisas na web, de apps úteis a ideias zoeiras.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceff4" },
    { media: "(prefers-color-scheme: dark)", color: "#2e3440" },
  ],
};

// Aplica o tema antes do paint pra não dar flash. Default: dark.
const themeInitScript = `
(function(){try{
  var t = localStorage.getItem('theme');
  var dark = t ? t === 'dark' : true;
  if (dark) document.documentElement.classList.add('dark');
}catch(e){}})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <ThemeProvider>
          {children}
          <NoiseOverlay intensity={0.15} fps={60} />
        </ThemeProvider>
      </body>
    </html>
  );
}

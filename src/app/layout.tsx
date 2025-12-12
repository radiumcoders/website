import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const Satoshi = localFont({
  src: "../../public/font/Satoshi-Variable.ttf",
  variable: "--font-satoshi",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  variable: "--font-instrument-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Radium Coders",
  description: "get high quality web development services at a minimal price.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`antialiased ${Satoshi.variable} ${instrumentSerif.variable} overflow-hidden`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

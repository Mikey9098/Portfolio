import type { Metadata } from "next";
import { Geist_Mono, Tiny5 } from "next/font/google";
import "./globals.css";
import { PreventZoom } from "./(components)/PreventZoom";

const tiny5Sans = Tiny5({
  variable: "--font-tiny",
  weight: ["400"],
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Welcome to my portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
      </head>
      <body
        className={`${tiny5Sans.className} ${geistMono.variable} antialiased`}
      >
        <PreventZoom />
        {children}
      </body>
    </html>
  );
}

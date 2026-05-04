import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const nominee = localFont({
  src: [
    { path: "../fonts/Nominee-Medium.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Nominee-ExtraBold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-nominee",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GIS Centro Fresaggio | Fresatura Dentale CAD/CAM · Lecce",
    template: "%s | GIS Centro Fresaggio",
  },
  description:
    "GIS Centro Fresaggio è il centro di fresatura dentale digitale a Lecce specializzato in protesi CAD/CAM, stampa 3D e restauri di precisione per studi dentistici e laboratori odontotecnici.",
  keywords: [
    "fresatura dentale CAD/CAM",
    "centro fresaggio dentale Lecce",
    "protesi dentali digitali",
    "restauri dentali zirconio",
    "stampa 3D dentale",
    "laboratorio odontotecnico digitale",
    "protesi su impianti",
    "ortodonzia digitale Lecce",
    "GIS Centro Fresaggio",
  ],
  authors: [{ name: "GIS Centro Fresaggio" }],
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "GIS Centro Fresaggio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${nominee.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FörderPilot – KI-Assistent für die Forschungszulage",
  description:
    "Erstellen Sie optimale BSFZ-Anträge mit KI-Unterstützung. Förderfähigkeit prüfen, Antragstexte generieren und bis zu 4,2 Mio. € Forschungszulage sichern.",
  keywords: [
    "Forschungszulage",
    "BSFZ",
    "Fördermittel",
    "FuE-Förderung",
    "Steuerliche Forschungsförderung",
    "KMU Förderung",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

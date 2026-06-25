import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MetroVerse İstanbul // HIZRAY",
  description: "İstanbul 2050 Fütüristik Transit Yönlendirici",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}

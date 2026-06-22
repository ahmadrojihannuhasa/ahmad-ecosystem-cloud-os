import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ahmad Ecosystem Control OS",
  description: "Pusat komando bisnis, musik, event, konten, dan klien untuk ekosistem kreatif Ahmad.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

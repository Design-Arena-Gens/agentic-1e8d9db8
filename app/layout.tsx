import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CS2 Case Hype Simulator",
  description: "Cinematic CS2 case opening simulator with immersive animations and inventory management."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-case-bg text-slate-100">{children}</body>
    </html>
  );
}

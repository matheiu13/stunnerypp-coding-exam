import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "ViewTube",
  description: "A mini YouTube clone",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
          {children}
        </main>
      </body>
    </html>
  );
}

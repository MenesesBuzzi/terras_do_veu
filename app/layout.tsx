import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/src/components/Navbar";

export const metadata: Metadata = {
  title: "Terras do Véu",
  description: "RPG Roblox inspirado no folclore brasileiro.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-black text-white">

        <Navbar />

        <main className="pt-20">
          {children}
        </main>

      </body>
    </html>
  );
}


"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";

const links = [
  { nome: "Início", href: "/" },
  { nome: "Biomas", href: "/biomas" },
  { nome: "Criaturas", href: "/criaturas" },
  { nome: "Facções", href: "/faccoes" },
  { nome: "Emissário", href: "/emissario" },
  { nome: "Armas", href: "/armas" },
  { nome: "Devlog", href: "/devlog" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-zinc-800 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center">
            <Leaf className="w-5 h-5 text-emerald-300" />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Terras do
            </p>

            <p className="font-black text-lg">Véu</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.nome}
              href={link.href}
              className="text-zinc-400 hover:text-emerald-300 transition font-medium"
            >
              {link.nome}
            </Link>
          ))}
        </nav>

        <button className="px-5 py-2 rounded-2xl bg-emerald-400 text-black font-bold hover:bg-emerald-300 transition">
          Jogar
        </button>
      </div>
    </header>
  );
}
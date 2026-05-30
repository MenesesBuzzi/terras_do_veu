
"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  Flame,
  Shield,
  Skull,
  Map,
  Sword,
  Users,
  Eye,
} from "lucide-react";

const biomas = [
  {
    nome: "Pantanal",
    texto: "Águas sagradas, névoa espiritual e santuários do Boitatá.",
    cor: "from-cyan-900/60 to-emerald-950/60",
  },
  {
    nome: "Amazônia",
    texto: "Floresta viva, rios antigos, espíritos e segredos do Véu.",
    cor: "from-emerald-900/70 to-green-950/60",
  },
  {
    nome: "Cerrado",
    texto: "Terra seca, fogo espiritual e criaturas resistentes.",
    cor: "from-yellow-900/50 to-orange-950/60",
  },
  {
    nome: "Mata das Sombras",
    texto: "Região corrompida onde o Véu está se rompendo.",
    cor: "from-purple-950/70 to-red-950/50",
  },
];

const sistemas = [
  {
    icon: Leaf,
    titulo: "Biomas Vivos",
    texto: "O mapa reage às ações dos jogadores.",
  },
  {
    icon: Sword,
    titulo: "Armas Vivas",
    texto: "Armas evoluem e aprendem com o jogador.",
  },
  {
    icon: Users,
    titulo: "Facções",
    texto: "Guardiões, Corporação e caminhos híbridos.",
  },
  {
    icon: Eye,
    titulo: "Emissário do Véu",
    texto: "A entidade que reporta o estado do mundo.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070907] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden flex items-center px-6">

        {/* BACKGROUND */}
        <div className="absolute inset-0 bg-[#050805]" />

        {/* GLOW */}
        <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="absolute bottom-[-200px] right-[-150px] w-[500px] h-[500px] rounded-full bg-red-500/20 blur-3xl" />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-emerald-300 font-bold">
              RPG Roblox • Mundo Vivo
            </p>

            <h1 className="mt-6 text-6xl md:text-8xl font-black leading-none">
              TERRAS
              <br />
              DO <span className="text-emerald-300">VÉU</span>
            </h1>

            <p className="mt-8 text-xl text-zinc-300 max-w-2xl leading-relaxed">
              Um universo inspirado no folclore brasileiro onde
              biomas conscientes, espíritos ancestrais, armas vivas
              e facções disputam o destino do mundo.
            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="px-7 py-4 rounded-2xl bg-emerald-400 text-black font-black text-lg hover:bg-emerald-300 transition shadow-[0_0_40px_rgba(52,211,153,0.35)]">
                Entrar no Roblox
              </button>

              <button className="px-7 py-4 rounded-2xl border border-zinc-600 hover:border-emerald-300 transition text-lg">
                Explorar o Véu
              </button>
            </div>

            {/* STATUS */}
            <div className="mt-14 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-sm text-zinc-500">
                  Saúde Natural
                </p>

                <div className="mt-2 h-2 rounded-full bg-zinc-800 overflow-hidden">
                  <div className="w-[72%] h-full bg-emerald-400" />
                </div>

                <p className="mt-2 text-xs text-emerald-300">
                  As raízes ainda respiram.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-sm text-zinc-500">
                  Corrupção
                </p>

                <div className="mt-2 h-2 rounded-full bg-zinc-800 overflow-hidden">
                  <div className="w-[31%] h-full bg-red-500" />
                </div>

                <p className="mt-2 text-xs text-red-300">
                  O fogo cresce em silêncio.
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative flex items-center justify-center"
          >

            {/* CIRCLES */}
            <div className="absolute w-[500px] h-[500px] rounded-full border border-emerald-400/20" />

            <div className="absolute w-[650px] h-[650px] rounded-full border border-red-500/10" />

            {/* CARD */}
            <div className="relative rounded-[2rem] border border-emerald-400/20 bg-black/50 backdrop-blur-xl p-8 shadow-[0_0_80px_rgba(52,211,153,0.15)]">

              <div className="aspect-[4/5] w-[320px] rounded-3xl bg-gradient-to-b from-emerald-950 via-zinc-950 to-red-950 flex flex-col items-center justify-center text-center p-8">

                <Eye className="w-20 h-20 text-emerald-300" />

                <h2 className="mt-6 text-4xl font-black">
                  Emissário
                  <br />
                  do Véu
                </h2>

                <p className="mt-4 text-zinc-400">
                  O observador do equilíbrio entre
                  natureza, corrupção e humanidade.
                </p>

                <div className="mt-8 flex gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-400 animate-pulse" />
                  <div className="w-4 h-4 rounded-full bg-yellow-400 animate-pulse delay-100" />
                  <div className="w-4 h-4 rounded-full bg-red-500 animate-pulse delay-200" />
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SISTEMAS */}
      <section className="px-6 py-24 max-w-7xl mx-auto">

        <h2 className="text-4xl font-black mb-10">
          Sistemas do Mundo
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

          {sistemas.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.titulo}
                className="rounded-3xl bg-zinc-900/80 border border-zinc-800 p-6 hover:border-emerald-400 transition"
              >
                <Icon className="w-10 h-10 text-emerald-300" />

                <h3 className="mt-4 text-xl font-bold">
                  {item.titulo}
                </h3>

                <p className="mt-2 text-zinc-400">
                  {item.texto}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* BIOMAS */}
      <section className="px-6 py-24 bg-zinc-950 border-y border-zinc-800">

        <div className="max-w-7xl mx-auto">

          <div className="flex items-center gap-3 text-emerald-300 mb-4">
            <Map />
            <span>Mapa Vivo</span>
          </div>

          <h2 className="text-4xl font-black mb-10">
            Biomas Principais
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            {biomas.map((b) => (
              <div
                key={b.nome}
                className={`group rounded-3xl p-[1px] min-h-[320px] bg-gradient-to-br ${b.cor} border border-zinc-800 hover:border-emerald-400/50 transition-all duration-300 overflow-hidden`}
              >

                <div className="relative h-full rounded-[1.4rem] bg-black/60 backdrop-blur-xl overflow-hidden flex flex-col justify-end p-6">

                  {/* GLOW */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_40%)]" />

                  {/* ORB */}
                  <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-emerald-400/10 blur-3xl group-hover:bg-emerald-400/20 transition-all duration-500" />

                  {/* TOP EFFECT */}
                  <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/5 to-transparent" />

                  {/* CONTENT */}
                  <div className="relative z-10">

                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                      Bioma
                    </p>

                    <h3 className="mt-3 text-3xl font-black text-emerald-200">
                      {b.nome}
                    </h3>

                    <p className="mt-4 text-zinc-300 leading-relaxed">
                      {b.texto}
                    </p>

                    <button className="mt-8 text-sm font-bold text-emerald-300 group-hover:text-emerald-200 transition">
                      Explorar região →
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>
        </div>
      </section>
      {/* EMISSÁRIO DO VÉU */}
<section className="px-6 py-24 max-w-7xl mx-auto">

  <div className="grid lg:grid-cols-2 gap-12 items-center">

    {/* LEFT CARD */}
    <div className="relative rounded-[2rem] border border-emerald-400/20 bg-zinc-950 p-8 overflow-hidden">

      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-emerald-400/20 blur-3xl" />

      <p className="relative uppercase tracking-[0.3em] text-emerald-300 font-bold text-sm">
        Entidade do Mundo
      </p>

      <h2 className="relative mt-4 text-4xl md:text-5xl font-black">
        Emissário do Véu
      </h2>

      <p className="relative mt-6 text-zinc-300 leading-relaxed text-lg">
        O Emissário é a voz espiritual do mundo. Ele não revela números exatos,
        mas interpreta os sinais dos biomas, das nascentes, das criaturas e das
        ações dos jogadores.
      </p>

      <p className="relative mt-4 text-zinc-400 leading-relaxed">
        Quando o mundo está saudável, sua presença se torna clara, suave e viva.
        Quando a corrupção cresce, sua forma escurece, sua voz falha e cinzas
        começam a cair ao seu redor.
      </p>

      <div className="relative mt-8 grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5">
          <p className="text-emerald-300 font-bold">Face da Vida</p>
          <p className="mt-2 text-sm text-zinc-400">
            Aparece quando rios, florestas e santuários estão protegidos.
          </p>
        </div>

        <div className="rounded-2xl border border-red-400/20 bg-red-400/10 p-5">
          <p className="text-red-300 font-bold">Face da Dor</p>
          <p className="mt-2 text-sm text-zinc-400">
            Surge quando poluição, queimadas e corrupção dominam o bioma.
          </p>
        </div>
      </div>
    </div>

    {/* RIGHT VISUAL */}
    <div className="grid md:grid-cols-2 gap-5">

      <div className="group relative min-h-[420px] rounded-[2rem] border border-emerald-400/20 bg-gradient-to-b from-emerald-900/60 to-black p-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(110,231,183,0.35),transparent_45%)]" />

        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="mx-auto mb-10 w-32 h-32 rounded-full bg-emerald-300/20 border border-emerald-200/30 flex items-center justify-center shadow-[0_0_60px_rgba(110,231,183,0.4)]">
            <Leaf className="w-16 h-16 text-emerald-200" />
          </div>

          <h3 className="text-3xl font-black text-emerald-100">
            Mundo Saudável
          </h3>

          <p className="mt-3 text-zinc-300">
            “As raízes ainda respiram. A água canta sob a névoa.”
          </p>
        </div>
      </div>

      <div className="group relative min-h-[420px] rounded-[2rem] border border-red-400/20 bg-gradient-to-b from-red-950/70 to-black p-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.35),transparent_45%)]" />

        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="mx-auto mb-10 w-32 h-32 rounded-full bg-red-500/20 border border-red-300/30 flex items-center justify-center shadow-[0_0_60px_rgba(239,68,68,0.35)]">
            <Flame className="w-16 h-16 text-red-300" />
          </div>

          <h3 className="text-3xl font-black text-red-100">
            Mundo Poluído
          </h3>

          <p className="mt-3 text-zinc-300">
            “O fogo desperta onde o rio deveria descansar.”
          </p>
        </div>
      </div>

    </div>

  </div>
</section>

      {/* FACÇÕES */}
      <section className="px-6 py-24 max-w-7xl mx-auto">

        <h2 className="text-4xl font-black mb-10">
          Facções
        </h2>

        <div className="grid lg:grid-cols-3 gap-6">

          <div className="rounded-3xl p-8 bg-emerald-950/40 border border-emerald-400/30">
            <Shield className="w-12 h-12 text-emerald-300" />

            <h3 className="mt-4 text-2xl font-black">
              Guardiões do Véu
            </h3>

            <p className="mt-3 text-zinc-300">
              Protegem nascentes, animais, espíritos e o equilíbrio natural.
            </p>
          </div>

          <div className="rounded-3xl p-8 bg-red-950/40 border border-red-400/30">
            <Flame className="w-12 h-12 text-red-300" />

            <h3 className="mt-4 text-2xl font-black">
              Corporação Sombra
            </h3>

            <p className="mt-3 text-zinc-300">
              Explora recursos, minera territórios e expande tecnologia.
            </p>
          </div>

          <div className="rounded-3xl p-8 bg-zinc-900 border border-zinc-700">
            <Skull className="w-12 h-12 text-zinc-300" />

            <h3 className="mt-4 text-2xl font-black">
              Caminho Híbrido
            </h3>

            <p className="mt-3 text-zinc-300">
              Alguns jogadores buscam equilíbrio entre progresso e natureza.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 border-t border-zinc-800 text-center text-zinc-500">
        Terras do Véu © Projeto Roblox RPG
      </footer>

    </main>
  );
}


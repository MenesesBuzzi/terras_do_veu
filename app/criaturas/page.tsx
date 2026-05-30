
import {
  Flame,
  Leaf,
  Eye,
  Skull,
} from "lucide-react";

const criaturas = [
  {
    nome: "Boitatá",
    titulo: "Guardião do Fogo",
    descricao:
      "A serpente espiritual que percorre rios e queimadas protegendo as nascentes do Véu.",
    icon: Flame,
    cor: "from-orange-950/80 to-black",
    glow: "border-orange-500/20",
    iconColor: "text-orange-300",
  },
  {
    nome: "Curupira",
    titulo: "Espírito da Floresta",
    descricao:
      "Protege criaturas e pune aqueles que destroem a floresta.",
    icon: Leaf,
    cor: "from-emerald-950/80 to-black",
    glow: "border-emerald-500/20",
    iconColor: "text-emerald-300",
  },
  {
    nome: "Iara",
    titulo: "Voz das Águas",
    descricao:
      "Surge entre rios e névoas observando viajantes e guiando almas perdidas.",
    icon: Eye,
    cor: "from-cyan-950/80 to-black",
    glow: "border-cyan-500/20",
    iconColor: "text-cyan-300",
  },
  {
    nome: "Corpo-Seco",
    titulo: "Entidade Corrompida",
    descricao:
      "Uma criatura consumida pela corrupção espiritual do Véu.",
    icon: Skull,
    cor: "from-red-950/80 to-black",
    glow: "border-red-500/20",
    iconColor: "text-red-300",
  },
];

export default function CriaturasPage() {
  return (
    <main className="min-h-screen bg-[#060806] text-white">

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-32 border-b border-zinc-800">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.15),transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-emerald-300 font-bold text-sm">
            Entidades do Véu
          </p>

          <h1 className="mt-6 text-6xl md:text-8xl font-black leading-none">
            Criaturas
            <br />
            do Folclore
          </h1>

          <p className="mt-8 max-w-3xl text-zinc-400 text-xl leading-relaxed">
            Espíritos ancestrais, guardiões naturais e entidades corrompidas
            vagam pelos biomas observando o destino do mundo.
          </p>

        </div>
      </section>

      {/* GRID */}
      <section className="px-6 py-24">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 xl:grid-cols-4 gap-6">

          {criaturas.map((criatura) => {
            const Icon = criatura.icon;

            return (
              <div
                key={criatura.nome}
                className={`group relative overflow-hidden rounded-[2rem] border ${criatura.glow} bg-gradient-to-b ${criatura.cor} min-h-[420px] p-6`}
              >

                {/* GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_45%)]" />

                {/* CONTENT */}
                <div className="relative z-10 flex flex-col h-full justify-end">

                  <div className={`mb-8 w-24 h-24 rounded-full border flex items-center justify-center bg-white/5 ${criatura.glow}`}>
                    <Icon className={`w-12 h-12 ${criatura.iconColor}`} />
                  </div>

                  <p className={`text-xs uppercase tracking-[0.3em] ${criatura.iconColor}`}>
                    {criatura.titulo}
                  </p>

                  <h2 className="mt-3 text-4xl font-black">
                    {criatura.nome}
                  </h2>

                  <p className="mt-5 text-zinc-400 leading-relaxed">
                    {criatura.descricao}
                  </p>

                  <button className="mt-8 text-sm font-bold text-white/80 hover:text-white transition text-left">
                    Explorar criatura →
                  </button>

                </div>
              </div>
            );
          })}

        </div>

      </section>
    </main>
  );
}


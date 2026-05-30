import { CalendarDays, Hammer, Map, Eye, Sword, Sparkles } from "lucide-react";

const posts = [
  {
    titulo: "Nascimento do Mundo Vivo",
    data: "Devlog 01",
    descricao:
      "Definimos a base do universo: biomas conscientes, facções, armas vivas e o Emissário do Véu como narrador espiritual.",
    icon: Sparkles,
    cor: "text-emerald-300",
  },
  {
    titulo: "Primeiro Bioma: Pantanal",
    data: "Devlog 02",
    descricao:
      "O Pantanal será o primeiro mapa jogável, com rios, névoa, nascentes sagradas e presença do Boitatá.",
    icon: Map,
    cor: "text-cyan-300",
  },
  {
    titulo: "Sistema de Armas Vivas",
    data: "Devlog 03",
    descricao:
      "As armas poderão evoluir, aprender com o jogador e mudar de aparência conforme escolhas e ações.",
    icon: Sword,
    cor: "text-yellow-300",
  },
  {
    titulo: "O Emissário do Véu",
    data: "Devlog 04",
    descricao:
      "A entidade do mundo terá duas faces: clara quando o mundo respira e sombria quando a corrupção avança.",
    icon: Eye,
    cor: "text-purple-300",
  },
];

export default function DevlogPage() {
  return (
    <main className="min-h-screen bg-[#060806] text-white">
      <section className="relative overflow-hidden px-6 py-32 border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.15),transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto">
          <div className="flex items-center gap-3 text-emerald-300 mb-5">
            <Hammer />
            <span className="uppercase tracking-[0.3em] text-sm font-bold">
              Diário de Desenvolvimento
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-none">
            Devlog
            <br />
            do Projeto
          </h1>

          <p className="mt-8 max-w-3xl text-zinc-400 text-xl leading-relaxed">
            Acompanhe a evolução de Terras do Véu: conceitos, protótipos,
            sistemas, criaturas, mapas e atualizações do desenvolvimento.
          </p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          {posts.map((post) => {
            const Icon = post.icon;

            return (
              <article
                key={post.titulo}
                className="group relative overflow-hidden rounded-[2rem] border border-zinc-800 bg-zinc-950 p-8 min-h-[320px] hover:border-emerald-400/40 transition"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_45%)]" />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <Icon className={`w-10 h-10 ${post.cor}`} />
                      </div>

                      <div className="flex items-center gap-2 text-zinc-500 text-sm">
                        <CalendarDays className="w-4 h-4" />
                        {post.data}
                      </div>
                    </div>

                    <h2 className="mt-8 text-3xl font-black">
                      {post.titulo}
                    </h2>

                    <p className="mt-5 text-zinc-400 leading-relaxed">
                      {post.descricao}
                    </p>
                  </div>

                  <button className="mt-8 text-sm font-bold text-emerald-300 text-left">
                    Ler atualização →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
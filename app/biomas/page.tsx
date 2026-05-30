import { Map, Droplets, Trees, Flame, Skull } from "lucide-react";

const biomas = [
  {
    nome: "Pantanal",
    tipo: "Santuário das Águas",
    descricao:
      "Região de rios, névoa espiritual e nascentes sagradas protegidas pelo Boitatá.",
    icon: Droplets,
    cor: "from-cyan-950/80 to-emerald-950/40",
    texto: "text-cyan-300",
  },
  {
    nome: "Amazônia",
    tipo: "Floresta Viva",
    descricao:
      "Bioma ancestral onde árvores, espíritos e criaturas observam cada escolha dos jogadores.",
    icon: Trees,
    cor: "from-emerald-950/90 to-green-950/40",
    texto: "text-emerald-300",
  },
  {
    nome: "Cerrado",
    tipo: "Terra do Fogo Espiritual",
    descricao:
      "Terra seca, resistente e instável, onde o fogo pode destruir ou renovar o mundo.",
    icon: Flame,
    cor: "from-yellow-950/80 to-orange-950/50",
    texto: "text-yellow-300",
  },
  {
    nome: "Mata das Sombras",
    tipo: "Região Corrompida",
    descricao:
      "Área onde o Véu se rompeu. Criaturas deformadas e cinzas espirituais dominam o ambiente.",
    icon: Skull,
    cor: "from-red-950/80 to-purple-950/50",
    texto: "text-red-300",
  },
];

export default function BiomasPage() {
  return (
    <main className="min-h-screen bg-[#060806] text-white">
      <section className="relative overflow-hidden px-6 py-32 border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.15),transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto">
          <div className="flex items-center gap-3 text-emerald-300 mb-5">
            <Map />
            <span className="uppercase tracking-[0.3em] text-sm font-bold">
              Mapa Vivo
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-none">
            Biomas
            <br />
            Conscientes
          </h1>

          <p className="mt-8 max-w-3xl text-zinc-400 text-xl leading-relaxed">
            Cada bioma possui saúde natural, corrupção, recursos, criaturas,
            clima e reações próprias. O equilíbrio não é exibido diretamente:
            ele é sentido pelo estado do mundo.
          </p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          {biomas.map((bioma) => {
            const Icon = bioma.icon;

            return (
              <div
                key={bioma.nome}
                className={`relative overflow-hidden rounded-[2rem] border border-zinc-800 bg-gradient-to-br ${bioma.cor} min-h-[360px] p-8 group`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_45%)]" />

                <div className="relative z-10 h-full flex flex-col justify-end">
                  <div className="mb-8 w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <Icon className={`w-12 h-12 ${bioma.texto}`} />
                  </div>

                  <p className={`text-xs uppercase tracking-[0.3em] ${bioma.texto}`}>
                    {bioma.tipo}
                  </p>

                  <h2 className="mt-3 text-5xl font-black">{bioma.nome}</h2>

                  <p className="mt-5 text-zinc-300 leading-relaxed max-w-xl">
                    {bioma.descricao}
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-black/30 border border-zinc-800 p-4">
                      Saúde Natural
                      <div className="mt-2 h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full w-[70%] bg-emerald-400" />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-black/30 border border-zinc-800 p-4">
                      Corrupção
                      <div className="mt-2 h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full w-[35%] bg-red-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
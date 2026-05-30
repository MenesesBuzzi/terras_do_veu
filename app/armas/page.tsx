import { Sword, Gem, Sparkles, Hammer, Eye, Flame } from "lucide-react";

const raridades = [
  {
    nome: "Comum",
    descricao: "Dano base, sem eco e sem personalidade.",
    cor: "from-zinc-800 to-black",
    texto: "text-zinc-300",
  },
  {
    nome: "Incomum",
    descricao: "Recebe bônus simples e pequenos efeitos.",
    cor: "from-emerald-950 to-black",
    texto: "text-emerald-300",
  },
  {
    nome: "Rara",
    descricao: "Possui soquetes para pedras espirituais.",
    cor: "from-blue-950 to-black",
    texto: "text-blue-300",
  },
  {
    nome: "Única",
    descricao: "Começa a criar vínculo com o jogador.",
    cor: "from-purple-950 to-black",
    texto: "text-purple-300",
  },
  {
    nome: "Épica",
    descricao: "A arma escolhe seu portador pelo status e ações.",
    cor: "from-red-950 to-black",
    texto: "text-red-300",
  },
  {
    nome: "Lendária",
    descricao: "Pode alterar eventos, biomas e ecos do Véu.",
    cor: "from-yellow-950 to-black",
    texto: "text-yellow-300",
  },
];

const pecas = [
  "Corpo da Arma",
  "Núcleo Espiritual",
  "Pedra do Véu",
  "Fragmentos de Bioma",
  "Eco Desperto",
  "Memória da Arma",
];

export default function ArmasPage() {
  return (
    <main className="min-h-screen bg-[#060806] text-white">
      <section className="relative overflow-hidden px-6 py-32 border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(234,179,8,0.15),transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto">
          <div className="flex items-center gap-3 text-yellow-300 mb-5">
            <Sword />
            <span className="uppercase tracking-[0.3em] text-sm font-bold">
              Armas Vivas
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-none">
            Arsenal
            <br />
            do Véu
          </h1>

          <p className="mt-8 max-w-3xl text-zinc-400 text-xl leading-relaxed">
            As armas não são apenas equipamentos. Elas aprendem com o jogador,
            evoluem com peças, criam vínculo, aceitam ou rejeitam seu portador.
          </p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black mb-12">
            Raridades
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {raridades.map((r) => (
              <div
                key={r.nome}
                className={`rounded-[2rem] border border-zinc-800 bg-gradient-to-b ${r.cor} p-8 min-h-[280px]`}
              >
                <Gem className={`w-12 h-12 ${r.texto}`} />

                <h3 className={`mt-8 text-4xl font-black ${r.texto}`}>
                  {r.nome}
                </h3>

                <p className="mt-5 text-zinc-400 leading-relaxed">
                  {r.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 bg-zinc-950 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 text-emerald-300 mb-5">
              <Hammer />
              <span className="uppercase tracking-[0.3em] text-sm font-bold">
                Evolução por Peças
              </span>
            </div>

            <h2 className="text-5xl font-black">
              Do comum ao lendário
            </h2>

            <p className="mt-6 text-zinc-400 text-lg leading-relaxed">
              O jogador pode aprimorar a arma favorita ao longo da jornada.
              Em vez de jogar fora uma arma antiga, ele pode transformá-la,
              inserir pedras, despertar ecos e mudar seu visual.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {pecas.map((p) => (
              <div
                key={p}
                className="rounded-2xl border border-zinc-800 bg-black/40 p-5 flex items-center gap-3"
              >
                <Sparkles className="w-5 h-5 text-emerald-300" />
                <span className="text-zinc-300">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-6">
          <div className="rounded-[2rem] border border-emerald-400/20 bg-emerald-950/30 p-8">
            <Eye className="w-12 h-12 text-emerald-300" />
            <h2 className="mt-6 text-4xl font-black">
              A arma aprende
            </h2>
            <p className="mt-5 text-zinc-400 leading-relaxed">
              A arma observa ações do jogador: reflorestamento, mineração,
              caça, escolhas morais, bosses derrotados e facções apoiadas.
            </p>
          </div>

          <div className="rounded-[2rem] border border-red-400/20 bg-red-950/30 p-8">
            <Flame className="w-12 h-12 text-red-300" />
            <h2 className="mt-6 text-4xl font-black">
              A arma reage
            </h2>
            <p className="mt-5 text-zinc-400 leading-relaxed">
              Ela pode mudar aparência, liberar ecos, criar personalidade,
              aceitar o vínculo ou rejeitar o jogador.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
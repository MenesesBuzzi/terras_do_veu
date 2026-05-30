import { Leaf, Flame, Scale, Users, Hammer, Shield } from "lucide-react";

const faccoes = [
  {
    nome: "Guardiões do Véu",
    subtitulo: "Protetores da Natureza",
    descricao:
      "Defendem nascentes, animais, espíritos e santuários. Acreditam que o mundo deve respirar antes de crescer.",
    icon: Leaf,
    cor: "from-emerald-950/90 to-black",
    texto: "text-emerald-300",
    pontos: ["Reflorestamento", "Defesa espiritual", "Cura de biomas"],
  },
  {
    nome: "Corporação Sombra",
    subtitulo: "Progresso e Exploração",
    descricao:
      "Expandem tecnologia, mineração, bases industriais e controle territorial. Podem gerar avanço, mas também corrupção.",
    icon: Hammer,
    cor: "from-red-950/90 to-black",
    texto: "text-red-300",
    pontos: ["Mineração", "Forja avançada", "Tecnologia"],
  },
  {
    nome: "Caminho Híbrido",
    subtitulo: "Equilíbrio Instável",
    descricao:
      "Jogadores que tentam salvar a natureza sem abandonar totalmente o progresso humano. Nem sempre são aceitos por todos.",
    icon: Scale,
    cor: "from-yellow-950/80 to-black",
    texto: "text-yellow-300",
    pontos: ["Diplomacia", "Tecnologia natural", "Acordos com NPCs"],
  },
];

export default function FaccoesPage() {
  return (
    <main className="min-h-screen bg-[#060806] text-white">
      <section className="relative overflow-hidden px-6 py-32 border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.15),transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto">
          <div className="flex items-center gap-3 text-emerald-300 mb-5">
            <Users />
            <span className="uppercase tracking-[0.3em] text-sm font-bold">
              Poder e Território
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-none">
            Facções
            <br />
            do Véu
          </h1>

          <p className="mt-8 max-w-3xl text-zinc-400 text-xl leading-relaxed">
            As facções disputam bases, territórios, recursos, NPCs e influência.
            Nenhuma escolha é completamente pura: cada caminho altera o mundo.
          </p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">
          {faccoes.map((faccao) => {
            const Icon = faccao.icon;

            return (
              <div
                key={faccao.nome}
                className={`relative overflow-hidden rounded-[2rem] border border-zinc-800 bg-gradient-to-b ${faccao.cor} min-h-[520px] p-8 group`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_45%)]" />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                      <Icon className={`w-12 h-12 ${faccao.texto}`} />
                    </div>

                    <p className={`mt-8 text-xs uppercase tracking-[0.3em] ${faccao.texto}`}>
                      {faccao.subtitulo}
                    </p>

                    <h2 className="mt-3 text-4xl font-black">
                      {faccao.nome}
                    </h2>

                    <p className="mt-5 text-zinc-300 leading-relaxed">
                      {faccao.descricao}
                    </p>
                  </div>

                  <div className="mt-10 space-y-3">
                    {faccao.pontos.map((ponto) => (
                      <div
                        key={ponto}
                        className="rounded-2xl bg-black/30 border border-zinc-800 p-4 text-sm text-zinc-300 flex items-center gap-3"
                      >
                        <Shield className={`w-4 h-4 ${faccao.texto}`} />
                        {ponto}
                      </div>
                    ))}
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
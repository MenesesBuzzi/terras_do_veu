import { Eye, Leaf, Flame, Moon } from "lucide-react";

export default function EmissarioPage() {
  return (
    <main className="min-h-screen bg-[#050705] text-white">

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-32 border-b border-zinc-800">

        {/* GLOW */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 blur-3xl rounded-full" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-red-500/10 blur-3xl rounded-full" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            <p className="uppercase tracking-[0.3em] text-emerald-300 font-bold text-sm">
              Entidade Viva do Mundo
            </p>

            <h1 className="mt-6 text-6xl md:text-8xl font-black leading-none">
              Emissário
              <br />
              do Véu
            </h1>

            <p className="mt-8 text-zinc-400 text-xl leading-relaxed max-w-2xl">
              O observador espiritual do mundo. Sua aparência muda conforme o
              estado dos biomas, das nascentes e das ações da humanidade.
            </p>

            {/* QUOTES */}
            <div className="mt-10 space-y-4">

              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                <p className="text-emerald-300 italic">
                  “As raízes ainda respiram sob a água.”
                </p>
              </div>

              <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-5">
                <p className="text-red-300 italic">
                  “O fogo desperta onde o rio deveria descansar.”
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="relative flex items-center justify-center">

            {/* OUTER */}
            <div className="absolute w-[500px] h-[500px] rounded-full border border-emerald-400/10" />

            <div className="absolute w-[650px] h-[650px] rounded-full border border-red-500/10" />

            {/* CENTER */}
            <div className="relative rounded-[2rem] overflow-hidden border border-zinc-800 bg-gradient-to-b from-emerald-950/50 via-black to-red-950/40 p-10 shadow-[0_0_100px_rgba(52,211,153,0.1)]">

              <div className="aspect-[4/5] w-[320px] flex flex-col items-center justify-center text-center">

                <div className="w-40 h-40 rounded-full bg-gradient-to-b from-emerald-400/20 to-red-500/20 border border-white/10 flex items-center justify-center">

                  <Eye className="w-24 h-24 text-emerald-200" />

                </div>

                <h2 className="mt-10 text-4xl font-black">
                  O Mundo Observa
                </h2>

                <p className="mt-5 text-zinc-400 leading-relaxed">
                  O Emissário não escolhe lados. Ele apenas interpreta os sinais
                  do Véu.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* STATES */}
      <section className="px-6 py-24">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-black">
            Formas do Emissário
          </h2>

          <div className="mt-16 grid md:grid-cols-3 gap-6">

            {/* VIDA */}
            <div className="rounded-[2rem] overflow-hidden border border-emerald-400/20 bg-gradient-to-b from-emerald-950/70 to-black min-h-[420px] p-8">

              <div className="w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-300/20 flex items-center justify-center">
                <Leaf className="w-12 h-12 text-emerald-300" />
              </div>

              <p className="mt-8 text-xs uppercase tracking-[0.3em] text-emerald-300">
                Mundo Saudável
              </p>

              <h3 className="mt-3 text-4xl font-black">
                Face da Vida
              </h3>

              <p className="mt-5 text-zinc-400 leading-relaxed">
                Surge quando os rios fluem limpos, os animais prosperam e as
                nascentes permanecem protegidas.
              </p>

            </div>

            {/* EQUILIBRIO */}
            <div className="rounded-[2rem] overflow-hidden border border-yellow-400/20 bg-gradient-to-b from-yellow-950/60 to-black min-h-[420px] p-8">

              <div className="w-24 h-24 rounded-full bg-yellow-500/10 border border-yellow-300/20 flex items-center justify-center">
                <Moon className="w-12 h-12 text-yellow-300" />
              </div>

              <p className="mt-8 text-xs uppercase tracking-[0.3em] text-yellow-300">
                Mundo Instável
              </p>

              <h3 className="mt-3 text-4xl font-black">
                Face do Silêncio
              </h3>

              <p className="mt-5 text-zinc-400 leading-relaxed">
                O Véu enfraquece lentamente. Criaturas ficam agitadas e os
                biomas começam a reagir.
              </p>

            </div>

            {/* CORRUPÇÃO */}
            <div className="rounded-[2rem] overflow-hidden border border-red-400/20 bg-gradient-to-b from-red-950/70 to-black min-h-[420px] p-8">

              <div className="w-24 h-24 rounded-full bg-red-500/10 border border-red-300/20 flex items-center justify-center">
                <Flame className="w-12 h-12 text-red-300" />
              </div>

              <p className="mt-8 text-xs uppercase tracking-[0.3em] text-red-300">
                Mundo Corrompido
              </p>

              <h3 className="mt-3 text-4xl font-black">
                Face da Dor
              </h3>

              <p className="mt-5 text-zinc-400 leading-relaxed">
                Cinzas cobrem o céu, rios adoecem e o fogo espiritual desperta
                nos biomas.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
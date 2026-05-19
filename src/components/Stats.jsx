import { stats } from "../data/teamData";

export default function Stats() {
  return (
    <section id="stats" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-t1red/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-t1red" />
            <span className="font-mono text-t1red text-xs tracking-[0.3em]">SECTION 04</span>
          </div>
          <h2 className="font-display text-7xl md:text-9xl text-white leading-none">
            BY THE<br />
            <span className="text-t1red">NUMBERS</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {stats.map((s, i) => (
            <div key={i} className="border-glow p-8 text-center group hover:border-t1red/60 transition-all duration-300">
              <div className="font-display text-5xl md:text-7xl text-t1red group-hover:animate-glow">
                {s.value}<span className="text-white/50">{s.suffix}</span>
              </div>
              <div className="font-body text-gray-500 text-xs tracking-widest uppercase mt-3">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Faker Tribute */}
        <div className="relative border border-t1red/30 p-10 md:p-16 overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-t1red" />
          <div className="absolute inset-0 bg-gradient-to-r from-t1red/10 to-transparent pointer-events-none" />

          <div className="relative z-10">
            <div className="font-mono text-t1red text-xs tracking-[0.3em] mb-6">
              // TRIBUTE TO THE GOAT
            </div>
            <h3 className="font-display text-5xl md:text-7xl text-white mb-6">
              LEE "FAKER" SANG-HYEOK
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <p className="font-body text-gray-300 text-lg leading-relaxed">
                In a world where esports dynasties rise and fall, Faker has remained at the pinnacle for over a decade. His mastery of the game, mental fortitude, and competitive spirit have made him not just a player, but a living legend.
              </p>
              <p className="font-body text-gray-400 text-base leading-relaxed">
                Four World Championships. Countless MVP titles. A generation of players inspired by watching him play. Faker is not just T1's greatest player — he is the greatest to ever play League of Legends, and arguably the greatest esports athlete of all time.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {["The Unkillable Demon King", "The GOAT", "Mid Lane God", "4× World Champion", "Living Legend"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs text-t1red border border-t1red/30 px-4 py-2 tracking-widest hover:bg-t1red/10 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

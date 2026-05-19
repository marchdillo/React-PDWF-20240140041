import { championships } from "../data/teamData";

export default function Champions() {
  return (
    <section id="champions" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-t1red/50 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-t1red" />
            <span className="font-mono text-t1red text-xs tracking-[0.3em]">SECTION 03</span>
          </div>
          <h2 className="font-display text-7xl md:text-9xl text-white leading-none">
            HALL OF<br />
            <span className="text-t1red">CHAMPIONS</span>
          </h2>
        </div>

        {/* Trophy Banner */}
        <div className="border-glow p-8 mb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-t1red/10 via-t1gold/5 to-t1red/10" />
          <div className="relative z-10 text-center">
            <div className="font-display text-[8rem] leading-none text-t1gold opacity-20 absolute inset-0 flex items-center justify-center pointer-events-none">
              🏆
            </div>
            <div className="font-mono text-t1gold text-xs tracking-widest mb-3">WORLD CHAMPIONS</div>
            <div className="font-display text-6xl md:text-8xl text-white">
              4<span className="text-t1red">×</span>
            </div>
            <div className="font-body text-gray-400 mt-2 tracking-wider">
              2013 · 2015 · 2016 · 2023
            </div>
          </div>
        </div>

        {/* Championships Table */}
        <div className="space-y-2">
          {championships.map((c, i) => (
            <div
              key={i}
              className={`group flex items-center gap-6 p-5 border transition-all duration-300 hover:border-t1red/50 ${
                c.result.includes("Champion")
                  ? "border-t1gold/20 bg-t1gold/3"
                  : "border-white/5 bg-white/3"
              }`}
            >
              {/* Year */}
              <div className="font-display text-3xl text-t1red w-20 flex-shrink-0">{c.year}</div>

              {/* Divider */}
              <div className="w-px h-10 bg-white/10" />

              {/* Event Info */}
              <div className="flex-1">
                <div className="font-body font-semibold text-white text-sm">{c.event}</div>
                <div className="font-mono text-gray-500 text-xs tracking-wider">{c.location}</div>
              </div>

              {/* Result */}
              <div
                className={`font-body font-bold text-sm px-4 py-1 border ${
                  c.result.includes("Champion")
                    ? "border-t1gold/50 text-t1gold bg-t1gold/10"
                    : "border-gray-600 text-gray-400"
                }`}
              >
                {c.result}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

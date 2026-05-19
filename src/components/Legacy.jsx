export default function Legacy() {
  const milestones = [
    {
      year: "2013",
      title: "The Birth of a Dynasty",
      desc: "SKT T1 wins the inaugural Season 3 World Championship, introducing Faker to the world as the greatest mid laner ever seen.",
    },
    {
      year: "2015",
      title: "Back to Back Glory",
      desc: "Two consecutive World Championships cement T1's status as the undisputed kings of competitive League of Legends.",
    },
    {
      year: "2016",
      title: "Three-peat Legend",
      desc: "An unprecedented third World Championship. Faker becomes untouchable — the Unkillable Demon King earns his throne.",
    },
    {
      year: "2023",
      title: "The Return of the King",
      desc: "After 7 years, T1 reclaims the Summoner's Cup on home soil in Seoul — the greatest comeback story in esports history.",
    },
  ];

  return (
    <section id="legacy" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-t1red/50 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-t1red" />
            <span className="font-mono text-t1red text-xs tracking-[0.3em]">SECTION 01</span>
          </div>
          <h2 className="font-display text-7xl md:text-9xl text-white leading-none">
            THE<br />
            <span className="text-t1red">LEGACY</span>
          </h2>
        </div>

        {/* Intro Text */}
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          <div>
            <p className="font-body text-gray-300 text-lg leading-relaxed mb-6">
              T1 is not just an esports team — it's a cultural phenomenon. Born from the partnership between SK Telecom and the competitive gaming world, T1 has redefined what it means to dominate a sport.
            </p>
            <p className="font-body text-gray-400 text-base leading-relaxed">
              With Faker at the helm, T1 has won 4 World Championships, making them the most decorated team in League of Legends history. Their journey is a story of excellence, resilience, and an unrelenting will to win.
            </p>
          </div>
          <div className="relative">
            <div className="border-glow p-8 h-full flex flex-col justify-center">
              <div className="font-mono text-t1red text-xs tracking-widest mb-4">// TEAM IDENTITY</div>
              <div className="space-y-3">
                {[
                  ["Founded", "2013"],
                  ["Home City", "Seoul, Korea"],
                  ["Game", "League of Legends"],
                  ["Icon", "Faker — The GOAT"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center border-b border-white/5 pb-3">
                    <span className="font-body text-gray-500 text-sm tracking-wider">{k}</span>
                    <span className="font-body font-semibold text-white text-sm">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-t1red/80 via-t1red/30 to-transparent" />
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className={`relative flex items-start gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-row`}
              >
                {/* Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-t1red glow-red flex-shrink-0 mt-1" />

                {/* Content */}
                <div
                  className={`ml-16 md:ml-0 ${
                    i % 2 === 0 ? "md:pr-16 md:text-right md:w-1/2" : "md:pl-16 md:w-1/2 md:ml-auto"
                  } w-full`}
                >
                  <div className="border-glow p-6 hover:border-t1red/80 transition-colors duration-300">
                    <div className="font-display text-4xl text-t1red mb-1">{m.year}</div>
                    <div className="font-body font-bold text-white text-lg mb-3">{m.title}</div>
                    <div className="font-body text-gray-400 text-sm leading-relaxed">{m.desc}</div>
                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

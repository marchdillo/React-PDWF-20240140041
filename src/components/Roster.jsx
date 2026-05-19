import { useState } from "react";
import { players } from "../data/teamData";

function PlayerCard({ player, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer border transition-all duration-300 p-6 relative overflow-hidden group ${
        isActive
          ? "border-t1red bg-t1red/10"
          : "border-white/10 hover:border-white/30 bg-white/5"
      }`}
    >
      {/* Background glow on active */}
      {isActive && (
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: `radial-gradient(circle at center, ${player.color}, transparent 70%)` }}
        />
      )}

      <div className="relative z-10">
        <div className="text-4xl mb-4">{player.icon}</div>
        <div
          className="font-mono text-xs tracking-widest mb-1"
          style={{ color: player.color }}
        >
          {player.role.toUpperCase()}
        </div>
        <div className="font-display text-3xl text-white mb-1">{player.name}</div>
        <div className="font-body text-gray-500 text-sm">{player.realName}</div>
        <div className="font-body text-gray-600 text-xs mt-2">{player.nationality}</div>
      </div>
    </div>
  );
}

export default function Roster() {
  const [active, setActive] = useState(players[0]);

  return (
    <section id="roster" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-t1red/3 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-t1red" />
            <span className="font-mono text-t1red text-xs tracking-[0.3em]">SECTION 02</span>
          </div>
          <h2 className="font-display text-7xl md:text-9xl text-white leading-none">
            THE<br />
            <span className="text-t1red">ROSTER</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-4 mb-12">
          {players.map((p) => (
            <PlayerCard
              key={p.id}
              player={p}
              isActive={active.id === p.id}
              onClick={() => setActive(p)}
            />
          ))}
        </div>

        {/* Detail Card */}
        <div className="border-glow p-8 md:p-12 relative overflow-hidden">
          <div
            className="absolute right-0 top-0 w-1/3 h-full opacity-5"
            style={{ background: `linear-gradient(to left, ${active.color}, transparent)` }}
          />

          <div className="relative z-10 grid md:grid-cols-2 gap-12">
            <div>
              <div className="text-6xl mb-6">{active.icon}</div>
              <div className="font-mono text-xs tracking-widest mb-2" style={{ color: active.color }}>
                {active.role.toUpperCase()} · {active.nationality}
              </div>
              <div className="font-display text-6xl text-white mb-1">{active.name}</div>
              <div className="font-body text-gray-400 text-lg mb-4">{active.realName}</div>
              <div
                className="inline-block border px-4 py-1 font-mono text-xs tracking-widest"
                style={{ borderColor: active.color, color: active.color }}
              >
                {active.nickname}
              </div>
              <blockquote className="mt-8 border-l-2 pl-6 italic font-body text-gray-400 text-base leading-relaxed" style={{ borderColor: active.color }}>
                "{active.quote}"
              </blockquote>
            </div>

            <div>
              <div className="font-mono text-t1red text-xs tracking-widest mb-6">// ACHIEVEMENTS</div>
              <div className="space-y-3">
                {active.titles.map((title, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 border-b border-white/5 pb-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-t1gold flex-shrink-0" />
                    <span className="font-body text-gray-300 text-sm">{title}</span>
                    <div className="ml-auto text-t1gold text-sm">🏆</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

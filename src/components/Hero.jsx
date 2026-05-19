import { useEffect, useState } from "react";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(200,16,46,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,16,46,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Red diagonal accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-t1red/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-px h-full bg-gradient-to-t from-t1red to-transparent opacity-50" />

      {/* Corner decorations */}
      <div className="absolute top-24 left-8 w-16 h-16 border-l-2 border-t-2 border-t1red opacity-60" />
      <div className="absolute bottom-16 right-8 w-16 h-16 border-r-2 border-b-2 border-t1red opacity-60" />

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Eyebrow */}
        <div
          className={`inline-flex items-center gap-3 mb-8 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="w-8 h-px bg-t1red" />
          <span className="font-mono text-t1red text-xs tracking-[0.3em] uppercase">
            Est. 2013 · Seoul, Korea
          </span>
          <div className="w-8 h-px bg-t1red" />
        </div>

        {/* Main Title */}
        <h1
          className={`font-display leading-none mb-4 transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span
            className="block text-[12vw] md:text-[10rem] text-white animate-flicker"
            style={{ textShadow: "0 0 60px rgba(200,16,46,0.3)" }}
          >
            T1
          </span>
          <span
            className="block text-[8vw] md:text-[6rem] text-stroke"
            style={{ WebkitTextStroke: "2px #C8102E" }}
          >
            DYNASTY
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`font-body text-gray-400 text-xl md:text-2xl tracking-widest mb-12 transition-all duration-1000 delay-400 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          The Greatest Esports Organization of All Time
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="#legacy"
            className="group relative px-10 py-4 bg-t1red text-white font-body font-bold text-sm tracking-[0.2em] uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,16,46,0.6)]"
          >
            <span className="relative z-10">Explore Legacy</span>
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a
            href="#roster"
            className="px-10 py-4 border border-t1red/50 text-gray-300 font-body font-bold text-sm tracking-[0.2em] uppercase hover:border-t1red hover:text-white transition-all duration-300"
          >
            Meet the Roster
          </a>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="font-mono text-xs text-gray-600 tracking-widest">SCROLL</span>
            <div className="w-px h-8 bg-gradient-to-b from-t1red to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

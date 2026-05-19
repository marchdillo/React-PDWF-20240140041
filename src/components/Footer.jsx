export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-t1red flex items-center justify-center">
              <span className="font-display text-white text-sm">T1</span>
            </div>
            <span className="font-display text-white text-xl tracking-widest">
              T1 <span className="text-t1red">TRIBUTE</span>
            </span>
          </div>

          <div className="font-mono text-gray-600 text-xs tracking-widest text-center">
            MADE WITH ❤️ BY A T1 FAN · NOT AFFILIATED WITH T1 ENTERTAINMENT
          </div>

          <div className="font-mono text-gray-700 text-xs">
            © 2026 — T1 TRIBUTE PAGE
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="font-display text-4xl text-t1red/20 tracking-[0.5em]">
            FIGHTING
          </p>
        </div>
      </div>
    </footer>
  );
}

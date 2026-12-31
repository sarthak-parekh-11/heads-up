export function FloatingBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Dramatic sweeping Bollywood stage spotlights */}
      <div
        className="animate-spotlight absolute -top-24 left-[8%] h-[68vh] w-48 opacity-25"
        style={{
          background: 'linear-gradient(180deg, rgba(250,204,21,0.55) 0%, rgba(236,72,153,0.12) 55%, transparent 100%)',
          clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
          filter: 'blur(18px)',
        }}
      />
      <div
        className="animate-spotlight absolute -top-24 right-[6%] h-[68vh] w-48 opacity-25"
        style={{
          animationDelay: '-4.5s',
          background: 'linear-gradient(180deg, rgba(56,189,248,0.55) 0%, rgba(168,85,247,0.14) 55%, transparent 100%)',
          clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
          filter: 'blur(18px)',
        }}
      />

      {/* Subtle spinning film reel corner decoration */}
      <svg
        className="animate-spin-slow absolute -right-20 -bottom-20 h-64 w-64 text-yellow-300/[0.06]"
        viewBox="0 0 120 120"
        fill="none"
      >
        <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="6" />
        <circle cx="60" cy="60" r="14" stroke="currentColor" strokeWidth="5" />
        <circle cx="60" cy="28" r="10" fill="currentColor" />
        <circle cx="60" cy="92" r="10" fill="currentColor" />
        <circle cx="28" cy="60" r="10" fill="currentColor" />
        <circle cx="92" cy="60" r="10" fill="currentColor" />
        <circle cx="37" cy="37" r="7" fill="currentColor" />
        <circle cx="83" cy="37" r="7" fill="currentColor" />
        <circle cx="37" cy="83" r="7" fill="currentColor" />
        <circle cx="83" cy="83" r="7" fill="currentColor" />
      </svg>

      {/* Soft top-left film reel */}
      <svg
        className="animate-spin-slow absolute -left-24 top-28 h-52 w-52 text-pink-300/[0.05]"
        style={{ animationDirection: 'reverse' }}
        viewBox="0 0 120 120"
        fill="none"
      >
        <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="6" />
        <circle cx="60" cy="60" r="12" stroke="currentColor" strokeWidth="5" />
        <circle cx="60" cy="28" r="9" fill="currentColor" />
        <circle cx="60" cy="92" r="9" fill="currentColor" />
        <circle cx="28" cy="60" r="9" fill="currentColor" />
        <circle cx="92" cy="60" r="9" fill="currentColor" />
      </svg>

      {/* Floating sparkles */}
      <div className="animate-float-slow absolute top-[18%] left-[12%] h-2.5 w-2.5 rounded-full bg-yellow-300/60 shadow-[0_0_12px_#fde047]" />
      <div className="animate-float-alt absolute top-[32%] right-[14%] h-2 w-2 rounded-full bg-pink-400/70 shadow-[0_0_12px_#f472b6]" />
      <div className="animate-float-slow absolute bottom-[24%] left-[18%] h-2 w-2 rounded-full bg-sky-300/70 shadow-[0_0_12px_#38bdf8]" />
      <div className="animate-float-alt absolute bottom-[38%] right-[22%] h-3 w-3 rounded-full bg-orange-300/60 shadow-[0_0_14px_#fdba74]" />
    </div>
  );
}

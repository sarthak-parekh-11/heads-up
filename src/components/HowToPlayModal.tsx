import { X, Smartphone, Users, ArrowDown, ArrowUp, Trophy } from 'lucide-react';

interface HowToPlayModalProps {
  open: boolean;
  onClose: () => void;
}

const STEPS = [
  {
    icon: Smartphone,
    color: 'from-fuchsia-500 to-pink-500',
    title: '1. Phone on Your Forehead',
    desc: 'Hit Start and hold your phone horizontally or upright on your forehead with the screen facing your friends.',
  },
  {
    icon: Users,
    color: 'from-sky-500 to-indigo-500',
    title: '2. Friends Give Fun Clues',
    desc: 'Your friends act out dialogues, hum songs, or describe the photo on screen — without saying the exact word!',
  },
  {
    icon: ArrowDown,
    color: 'from-emerald-500 to-teal-500',
    title: '3. Tilt Down = CORRECT!',
    desc: 'Guessed it right? Tilt the screen down toward the floor (or tap the big green Correct button) to score +1.',
  },
  {
    icon: ArrowUp,
    color: 'from-amber-500 to-orange-500',
    title: '4. Tilt Up = SKIP',
    desc: 'Stuck on a tricky card? Tilt the screen up toward the ceiling (or tap Skip) to jump to the next card.',
  },
  {
    icon: Trophy,
    color: 'from-yellow-400 to-rose-500',
    title: '5. Beat the Clock & Win!',
    desc: 'Score as many cards as possible before time runs out. Play solo or battle across multiple teams!',
  },
];

export function HowToPlayModal({ open, onClose }: HowToPlayModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-screen-fade glass-card-strong scroll-touch relative max-h-[88dvh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-[2rem] p-5 pb-safe touch-pan-y sm:rounded-[2rem] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">How to Play 🎬</h2>
            <p className="text-xs font-medium text-purple-200/80">Ready in 10 seconds!</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close how to play"
            className="tap-bounce flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="flex items-start gap-3.5 rounded-2xl bg-white/6 p-3.5 ring-1 ring-white/10"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} shadow-lg`}
                >
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{s.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-purple-100/80">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-2xl border border-yellow-300/25 bg-yellow-400/10 p-3 text-center text-xs font-medium text-yellow-200">
          💡 <strong>Pro tip on desktop:</strong> Use <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono">↑</kbd> / <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono">Space</kbd> for Correct and <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono">↓</kbd> / <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono">S</kbd> for Skip!
        </div>

        <button
          type="button"
          onClick={onClose}
          className="tap-bounce btn-party mt-5 w-full rounded-2xl py-3.5 text-base tracking-wide"
        >
          Got It — Let’s Play! 🎉
        </button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { X, Volume2, Music, Smartphone, Trash2, RotateCcw, Lightbulb } from 'lucide-react';
import type { GameSettings } from '../types';
import { isMotionSupported, requestMotionPermission, type MotionPermissionState } from '../utils/motion';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: GameSettings;
  onUpdate: (patch: Partial<GameSettings>) => void;
  onClearHighScores: () => void;
  onClearSeenCards: () => void;
  highScoreCount: number;
  seenCardCount: number;
}

function ToggleRow({
  icon: Icon,
  label,
  desc,
  value,
  onToggle,
}: {
  icon: typeof Volume2;
  label: string;
  desc: string;
  value: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white/6 p-3.5 text-left ring-1 ring-white/10 transition hover:bg-white/10"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-yellow-300">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">{label}</p>
          <p className="text-xs text-purple-200/75">{desc}</p>
        </div>
      </div>
      <div
        className={`relative h-7 w-12 shrink-0 rounded-full p-0.5 transition-colors ${
          value ? 'bg-gradient-to-r from-emerald-400 to-teal-400' : 'bg-white/20'
        }`}
      >
        <div
          className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${
            value ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </div>
    </button>
  );
}

export function SettingsModal({
  open,
  onClose,
  settings,
  onUpdate,
  onClearHighScores,
  onClearSeenCards,
  highScoreCount,
  seenCardCount,
}: SettingsModalProps) {
  const [motionStatus, setMotionStatus] = useState<MotionPermissionState | null>(null);
  const [clearedMsg, setClearedMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleEnableMotion = async () => {
    const status = await requestMotionPermission();
    setMotionStatus(status);
    if (status === 'granted') {
      onUpdate({ tiltEnabled: true });
    }
  };

  const flashMsg = (msg: string) => {
    setClearedMsg(msg);
    window.setTimeout(() => setClearedMsg(null), 2200);
  };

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
            <h2 className="font-display text-2xl font-bold text-white">Settings ⚙️</h2>
            <p className="text-xs text-purple-200/80">Tune your party experience</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="tap-bounce flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          <ToggleRow
            icon={Volume2}
            label="Sound Effects"
            desc="Chimes, countdown ticks & celebration horns"
            value={settings.soundEnabled}
            onToggle={() => onUpdate({ soundEnabled: !settings.soundEnabled })}
          />
          <ToggleRow
            icon={Music}
            label="Background Beat"
            desc="Upbeat Bollywood-inspired party groove"
            value={settings.musicEnabled}
            onToggle={() => onUpdate({ musicEnabled: !settings.musicEnabled })}
          />
          <ToggleRow
            icon={Lightbulb}
            label="Show Clue Hints"
            desc="Display helper hints for clue-givers on cards"
            value={settings.showHints}
            onToggle={() => onUpdate({ showHints: !settings.showHints })}
          />
          <ToggleRow
            icon={Smartphone}
            label="Tilt Motion Controls"
            desc="Tilt phone down for Correct, up for Skip"
            value={settings.tiltEnabled}
            onToggle={() => onUpdate({ tiltEnabled: !settings.tiltEnabled })}
          />
        </div>

        {/* Tilt sensitivity & permission */}
        <div className="mt-3 rounded-2xl bg-white/6 p-3.5 ring-1 ring-white/10">
          <div className="flex items-center justify-between text-xs font-semibold text-purple-100">
            <span>Tilt Sensitivity</span>
            <span className="text-yellow-300">{settings.tiltSensitivity}° angle</span>
          </div>
          <input
            type="range"
            min={18}
            max={40}
            step={2}
            value={settings.tiltSensitivity}
            onChange={(e) => onUpdate({ tiltSensitivity: Number(e.target.value) })}
            className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-pink-500"
          />
          <div className="mt-1 flex justify-between text-[11px] text-purple-200/70">
            <span>Sensitive (18°)</span>
            <span>Steady (40°)</span>
          </div>

          {isMotionSupported() && (
            <button
              type="button"
              onClick={handleEnableMotion}
              className="tap-bounce mt-3 w-full rounded-xl bg-sky-500/20 py-2 text-xs font-bold text-sky-200 ring-1 ring-sky-400/40 hover:bg-sky-500/30"
            >
              {motionStatus === 'granted'
                ? '✅ Motion Permission Granted'
                : motionStatus === 'denied'
                ? '⚠️ Denied — Use Manual Buttons'
                : 'Enable / Test Device Motion Sensor'}
            </button>
          )}
        </div>

        {/* Saved data reset */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClearSeenCards();
              flashMsg('Card history reset!');
            }}
            className="tap-bounce flex items-center justify-center gap-1.5 rounded-2xl bg-white/8 py-2.5 text-xs font-semibold text-purple-100 ring-1 ring-white/10 hover:bg-white/15"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Seen ({seenCardCount})
          </button>
          <button
            type="button"
            onClick={() => {
              onClearHighScores();
              flashMsg('High scores cleared!');
            }}
            className="tap-bounce flex items-center justify-center gap-1.5 rounded-2xl bg-rose-500/15 py-2.5 text-xs font-semibold text-rose-200 ring-1 ring-rose-400/30 hover:bg-rose-500/25"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Scores ({highScoreCount})
          </button>
        </div>

        {clearedMsg && (
          <p className="mt-3 text-center text-xs font-bold text-emerald-300">{clearedMsg}</p>
        )}

        <button
          type="button"
          onClick={onClose}
          className="tap-bounce mt-5 w-full rounded-2xl bg-white/12 py-3 text-sm font-bold text-white hover:bg-white/20"
        >
          Done
        </button>
      </div>
    </div>
  );
}

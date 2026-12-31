import { ArrowLeft, Settings, Volume2, VolumeX } from 'lucide-react';

interface HeaderBarProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
}

export function HeaderBar({
  title,
  subtitle,
  onBack,
  soundEnabled,
  onToggleSound,
  onOpenSettings,
}: HeaderBarProps) {
  return (
    <header className="relative z-20 flex items-center justify-between gap-2 px-4 pt-safe pb-2">
      <div className="flex min-w-0 items-center gap-2.5">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="tap-bounce glass-card flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white hover:bg-white/15"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        {title && (
          <div className="min-w-0">
            <h1 className="truncate font-display text-xl font-bold leading-tight tracking-tight text-white">
              {title}
            </h1>
            {subtitle && (
              <p className="truncate text-xs font-medium text-purple-200/80">{subtitle}</p>
            )}
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          className={`tap-bounce glass-card flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
            soundEnabled ? 'text-yellow-300' : 'text-white/50'
          }`}
        >
          {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </button>
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Settings"
          className="tap-bounce glass-card flex h-11 w-11 items-center justify-center rounded-2xl text-white hover:bg-white/15"
        >
          <Settings className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

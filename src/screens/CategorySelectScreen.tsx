import { Check, Shuffle, Trash2, Plus, ArrowRight, CheckCheck } from 'lucide-react';
import type { CategoryId, GameCategory, GameModeId } from '../types';
import { HeaderBar } from '../components/HeaderBar';

interface CategorySelectScreenProps {
  categories: GameCategory[];
  cardCounts: Record<string, number>;
  selectedIds: CategoryId[];
  activeMode: GameModeId;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
  onBack: () => void;
  onToggleCategory: (id: CategoryId) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  onRandomMix: () => void;
  onOpenCustomCreator: () => void;
  onDeleteCustomCategory: (id: CategoryId) => void;
  onProceed: () => void;
}

export function CategorySelectScreen({
  categories,
  cardCounts,
  selectedIds,
  soundEnabled,
  onToggleSound,
  onOpenSettings,
  onBack,
  onToggleCategory,
  onSelectAll,
  onClearAll,
  onRandomMix,
  onOpenCustomCreator,
  onDeleteCustomCategory,
  onProceed,
}: CategorySelectScreenProps) {
  const totalSelectedCards = selectedIds.reduce((sum, id) => sum + (cardCounts[id] || 0), 0);

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-lg flex-col">
      <HeaderBar
        title="Choose Categories"
        subtitle={`${selectedIds.length} selected • ${totalSelectedCards} cards ready`}
        onBack={onBack}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onOpenSettings={onOpenSettings}
      />

      <main className="animate-screen-fade flex-1 px-4 pb-32">
        {/* Quick action pills */}
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onSelectAll}
            className="tap-bounce glass-card flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-white hover:bg-white/15"
          >
            <CheckCheck className="h-3.5 w-3.5 text-emerald-300" />
            Select All
          </button>
          <button
            type="button"
            onClick={onRandomMix}
            className="tap-bounce flex items-center gap-1.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-orange-500 px-3.5 py-2 text-xs font-bold text-white shadow-md"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Random Mix
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="tap-bounce glass-card flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-purple-200 hover:bg-white/15"
          >
            <Trash2 className="h-3.5 w-3.5 text-rose-300" />
            Clear
          </button>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {categories.map((cat) => {
            const isSelected = selectedIds.includes(cat.id);
            const count = cardCounts[cat.id] || 0;
            return (
              <div key={cat.id} className="relative">
                <button
                  type="button"
                  onClick={() => onToggleCategory(cat.id)}
                  className={`tap-bounce flex w-full items-center gap-3.5 overflow-hidden rounded-3xl p-2.5 text-left transition-all sm:flex-col sm:items-stretch sm:p-0 ${
                    isSelected
                      ? 'bg-gradient-to-br from-white/20 to-white/10 ring-2 ring-yellow-300 shadow-[0_0_24px_rgba(250,204,21,0.28)]'
                      : 'glass-card hover:bg-white/12'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-36 sm:w-full sm:rounded-b-none">
                    <img
                      src={cat.thumbnail}
                      alt={cat.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-bold text-yellow-200 backdrop-blur-sm">
                      {count} cards
                    </span>

                    {/* Selection check */}
                    <div
                      className={`absolute top-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                        isSelected
                          ? 'bg-yellow-300 text-[#1b0938] scale-100 shadow-lg'
                          : 'bg-black/45 text-white/60 ring-1 ring-white/40 scale-95'
                      }`}
                    >
                      <Check className={`h-4 w-4 ${isSelected ? 'stroke-[3]' : 'opacity-40'}`} />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1 pr-2 sm:p-3.5 sm:pt-2.5">
                    <h3 className="flex items-center gap-1.5 font-display text-base font-bold leading-tight text-white">
                      <span>{cat.emoji}</span>
                      <span className="line-clamp-2 sm:line-clamp-1">{cat.name}</span>
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-purple-100/80">
                      {cat.description}
                    </p>
                    {cat.isCustom && (
                      <span className="mt-1.5 inline-block rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                        Custom Deck
                      </span>
                    )}
                  </div>
                </button>

                {cat.isCustom && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomCategory(cat.id)}
                    aria-label={`Delete ${cat.name}`}
                    className="tap-bounce absolute bottom-2 right-2 z-10 rounded-xl bg-rose-500/80 p-1.5 text-white shadow hover:bg-rose-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}

          {/* Create Custom Category Card */}
          <button
            type="button"
            onClick={onOpenCustomCreator}
            className="tap-bounce flex min-h-[104px] items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-white/25 bg-white/5 p-4 text-center transition hover:border-yellow-300/60 hover:bg-white/10 sm:flex-col sm:min-h-[210px]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg">
              <Plus className="h-6 w-6 text-white" />
            </div>
            <div className="text-left sm:text-center">
              <p className="font-display text-sm font-bold text-white">Create Custom Category</p>
              <p className="text-xs text-purple-200/75">Add your own words &amp; photos!</p>
            </div>
          </button>
        </div>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-lg px-4 pb-safe pt-3 bg-gradient-to-t from-[#0e0722] via-[#0e0722]/95 to-transparent">
        <button
          type="button"
          onClick={onProceed}
          disabled={selectedIds.length === 0}
          className={`tap-bounce flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-extrabold tracking-wide transition ${
            selectedIds.length > 0
              ? 'btn-party animate-pulse-glow'
              : 'cursor-not-allowed bg-white/10 text-white/40'
          }`}
        >
          {selectedIds.length > 0 ? (
            <>
              Next: Setup Game ({totalSelectedCards} cards)
              <ArrowRight className="h-5 w-5" />
            </>
          ) : (
            'Select at least 1 category'
          )}
        </button>
      </div>
    </div>
  );
}

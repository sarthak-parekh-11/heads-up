import { useState } from 'react';
import { X, Plus, Trash2, Sparkles, ImagePlus } from 'lucide-react';
import type { CustomCategoryData, GameCard } from '../types';

interface CustomCategoryModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: CustomCategoryData) => void;
}

const EMOJI_CHOICES = ['🎉', '🍕', '🎤', '🏏', '🚗', '🐶', '✈️', '🎸', '🎓', '😂', '💎', '🌈'];

const GRADIENT_CHOICES = [
  { gradient: 'from-violet-600 via-purple-600 to-fuchsia-600', cardBg: 'linear-gradient(135deg, #5b21b6, #9333ea, #c026d3)', accent: '#e879f9' },
  { gradient: 'from-cyan-500 via-blue-600 to-indigo-600', cardBg: 'linear-gradient(135deg, #0891b2, #2563eb, #4f46e5)', accent: '#38bdf8' },
  { gradient: 'from-amber-400 via-orange-500 to-rose-600', cardBg: 'linear-gradient(135deg, #d97706, #ea580c, #e11d48)', accent: '#fbbf24' },
  { gradient: 'from-emerald-500 via-teal-500 to-cyan-600', cardBg: 'linear-gradient(135deg, #059669, #0d9488, #0891b2)', accent: '#34d399' },
];

interface DraftCard {
  tempId: string;
  label: string;
  hint: string;
  emoji: string;
  imageUrl?: string;
}

export function CustomCategoryModal({ open, onClose, onSave }: CustomCategoryModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [emoji, setEmoji] = useState('🎉');
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [draftWord, setDraftWord] = useState('');
  const [draftHint, setDraftHint] = useState('');
  const [draftImage, setDraftImage] = useState<string | undefined>(undefined);
  const [cards, setCards] = useState<DraftCard[]>([
    { tempId: '1', label: 'Chai Tapri', hint: 'Best spot for evening gossip!', emoji: '☕' },
    { tempId: '2', label: 'Sangeet Night', hint: 'Family dance battle before wedding!', emoji: '💃' },
  ]);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) {
      setError('Please pick an image smaller than 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftImage(reader.result);
        setError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCard = () => {
    const trimmed = draftWord.trim();
    if (!trimmed) return;
    setCards((prev) => [
      ...prev,
      {
        tempId: `${Date.now()}-${Math.random()}`,
        label: trimmed,
        hint: draftHint.trim() || 'Give a fun clue!',
        emoji,
        imageUrl: draftImage,
      },
    ]);
    setDraftWord('');
    setDraftHint('');
    setDraftImage(undefined);
    setError(null);
  };

  const handleSave = () => {
    const cleanName = name.trim();
    if (!cleanName) {
      setError('Please enter a category name.');
      return;
    }
    if (cards.length < 2) {
      setError('Add at least 2 words to create your deck.');
      return;
    }

    const catId = `custom-${Date.now()}` as const;
    const palette = GRADIENT_CHOICES[paletteIdx];

    const builtCards: GameCard[] = cards.map((c, idx) => ({
      id: `${catId}-card-${idx}`,
      categoryId: catId,
      label: c.label,
      difficulty: 'easy',
      hints: [c.hint],
      emoji: c.emoji,
      imageUrl: c.imageUrl,
    }));

    onSave({
      category: {
        id: catId,
        name: cleanName,
        shortName: cleanName.slice(0, 12),
        description: description.trim() || `${cards.length} custom party cards by you!`,
        thumbnail: '/assets/cat-characters.jpg',
        emoji,
        gradient: palette.gradient,
        accentColor: palette.accent,
        cardBg: palette.cardBg,
        isCustom: true,
      },
      cards: builtCards,
    });

    setName('');
    setDescription('');
    setCards([]);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-screen-fade glass-card-strong scroll-touch relative max-h-[90dvh] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-[2rem] p-5 pb-safe touch-pan-y sm:rounded-[2rem] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
              <Sparkles className="h-5 w-5 text-yellow-300" />
              Create Custom Deck
            </h2>
            <p className="text-xs text-purple-200/80">Add inside jokes, friends, food or movies!</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close custom deck modal"
            className="tap-bounce flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-purple-200">
              Deck Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Office Legends, Street Food"
              className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-purple-200/50 focus:border-pink-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-purple-200">
              Short Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional tagline for this deck"
              className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-purple-200/50 focus:border-pink-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-purple-200">
              Icon & Theme
            </label>
            <div className="flex flex-wrap gap-1.5">
              {EMOJI_CHOICES.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setEmoji(em)}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg transition ${
                    emoji === em
                      ? 'bg-white/25 ring-2 ring-yellow-300 scale-105'
                      : 'bg-white/8 hover:bg-white/15'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
            <div className="mt-2.5 flex gap-2">
              {GRADIENT_CHOICES.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPaletteIdx(i)}
                  className={`h-7 flex-1 rounded-full bg-gradient-to-r ${p.gradient} transition ${
                    paletteIdx === i ? 'ring-2 ring-white scale-105' : 'opacity-65'
                  }`}
                  aria-label={`Color theme ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Add Card Form */}
          <div className="rounded-2xl bg-white/6 p-3.5 ring-1 ring-white/12">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-yellow-300">
              Add Words ({cards.length})
            </p>
            <div className="space-y-2">
              <input
                type="text"
                value={draftWord}
                onChange={(e) => setDraftWord(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCard();
                  }
                }}
                placeholder="Word to guess (e.g. Pani Puri)"
                className="w-full rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-sm text-white placeholder:text-purple-200/45 focus:border-yellow-300 focus:outline-none"
              />
              <input
                type="text"
                value={draftHint}
                onChange={(e) => setDraftHint(e.target.value)}
                placeholder="Optional clue hint"
                className="w-full rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-xs text-white placeholder:text-purple-200/45 focus:border-yellow-300 focus:outline-none"
              />
              <div className="flex items-center gap-2">
                <label className="tap-bounce flex cursor-pointer items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-purple-100 hover:bg-white/20">
                  <ImagePlus className="h-3.5 w-3.5 text-pink-300" />
                  {draftImage ? 'Photo added ✓' : 'Add photo'}
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={handleAddCard}
                  className="tap-bounce ml-auto flex items-center gap-1 rounded-xl bg-gradient-to-r from-pink-500 to-orange-400 px-3.5 py-2 text-xs font-bold text-white shadow"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Word
                </button>
              </div>
            </div>

            {cards.length > 0 && (
              <div className="scroll-touch mt-3 max-h-36 space-y-1.5 overflow-y-auto overscroll-contain pr-1">
                {cards.map((c) => (
                  <div
                    key={c.tempId}
                    className="flex items-center justify-between gap-2 rounded-xl bg-black/25 px-3 py-2 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      {c.imageUrl ? (
                        <img src={c.imageUrl} alt={c.label} className="h-7 w-7 rounded-lg object-cover" />
                      ) : (
                        <span className="text-base">{c.emoji}</span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-bold text-white">{c.label}</p>
                        <p className="truncate text-[11px] text-purple-200/70">{c.hint}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCards((prev) => prev.filter((x) => x.tempId !== c.tempId))}
                      aria-label={`Remove ${c.label}`}
                      className="rounded-lg p-1 text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {error && <p className="mt-3 text-center text-xs font-bold text-rose-300">{error}</p>}

        <button
          type="button"
          onClick={handleSave}
          className="tap-bounce btn-party mt-4 w-full rounded-2xl py-3.5 text-base tracking-wide"
        >
          Save Custom Deck ✨
        </button>
      </div>
    </div>
  );
}

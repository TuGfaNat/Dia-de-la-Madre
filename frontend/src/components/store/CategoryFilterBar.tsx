'use client';

import React from 'react';
import { Gift, Star } from 'lucide-react';
import { OfferTier } from '../../types';
import { OFFER_TIER_LIST } from '../../lib/offers';

interface CategoryFilterBarProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  availableTiers?: OfferTier[];
  selectedTier?: 'Todos' | OfferTier;
  onSelectTier?: (tier: 'Todos' | OfferTier) => void;
  hasFeatured?: boolean;
  onlyFeatured?: boolean;
  onToggleFeatured?: () => void;
  mounted: boolean;
}

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  availableTiers = [],
  selectedTier = 'Todos',
  onSelectTier,
  hasFeatured = false,
  onlyFeatured = false,
  onToggleFeatured,
  mounted,
}) => {
  const showCategories = categories.length > 2; // 'Todos' + al menos 2 categorías con productos
  const showTiers = availableTiers.length >= 2 && Boolean(onSelectTier);
  const showFeaturedToggle = hasFeatured && Boolean(onToggleFeatured);

  if (!mounted || (!showCategories && !showTiers && !showFeaturedToggle)) {
    return null;
  }

  return (
    <div className="space-y-3 mb-8 sm:mb-10">
      {/* Filtro por Nivel de Oferta (3 Bloques) + Productos Estrella */}
      {(showTiers || showFeaturedToggle) && (
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1.5 pt-1 px-1 scrollbar-none">
          {showFeaturedToggle && (
            <button
              type="button"
              onClick={onToggleFeatured}
              className={`px-4 py-2 rounded-full text-xs font-extrabold tracking-wide transition-all shrink-0 cursor-pointer inline-flex items-center gap-1.5 border ${
                onlyFeatured
                  ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/25'
                  : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${onlyFeatured ? 'fill-white' : 'fill-amber-500'}`} />
              <span>Productos Estrella</span>
            </button>
          )}

          {showTiers && onSelectTier && (
            <>
              <button
                type="button"
                onClick={() => onSelectTier('Todos')}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all shrink-0 cursor-pointer border ${
                  selectedTier === 'Todos'
                    ? 'bg-txt-primary text-rose-bg border-txt-primary shadow-sm'
                    : 'bg-card-bg text-txt-secondary border-card-border hover:border-rose-400'
                }`}
              >
                Todos los Niveles
              </button>
              {OFFER_TIER_LIST.filter((t) => availableTiers.includes(t.id)).map((tier) => {
                const isActive = selectedTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => onSelectTier(tier.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-300/30'
                        : 'bg-card-bg text-txt-secondary border-card-border hover:border-rose-400 hover:text-rose-500'
                    }`}
                  >
                    {tier.label}
                  </button>
                );
              })}
            </>
          )}
        </div>
      )}

      {/* Filtro por Categoría (solo categorías con productos) */}
      {showCategories && (
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 pt-1 px-1 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold tracking-wide transition-all shrink-0 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-300/30'
                  : 'bg-card-bg text-txt-secondary border border-card-border hover:border-rose-400 hover:text-rose-500 shadow-2xs'
              }`}
            >
              {category === 'Todos' ? (
                <span className="flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5" /> Todos los Regalos
                </span>
              ) : (
                category
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

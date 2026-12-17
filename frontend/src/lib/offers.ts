import { OfferTier } from '../types';

export interface OfferTierMeta {
  id: OfferTier;
  shortLabel: string;
  label: string;
  adminLabel: string;
  description: string;
  productionTime: string;
  badgeClass: string;
}

export const OFFER_TIERS: Record<OfferTier, OfferTierMeta> = {
  gancho: {
    id: 'gancho',
    shortLabel: 'Detalles Rápidos',
    label: '⚡ Detalles Rápidos',
    adminLabel: '⚡ 1. Producto Gancho (Rotación rápida)',
    description: 'Llaveros, adornos, cortadores y detalles listos para pedido inmediato.',
    productionTime: '30 min – 2 h por tanda',
    badgeClass:
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
  autor: {
    id: 'autor',
    shortLabel: 'Packs & Autor',
    label: '🎁 Packs & Regalos de Autor',
    adminLabel: '🎁 2. Regalo de Autor / Pack (Ticket medio)',
    description: 'Cajas de regalo personalizadas, figuras coleccionables y accesorios de escritorio.',
    productionTime: '2 a 6 h + armado artesanal',
    badgeClass:
      'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
  },
  b2b: {
    id: 'b2b',
    shortLabel: 'Lotes & Empresas',
    label: '🏢 Lotes & Empresas (B2B)',
    adminLabel: '🏢 3. Pedido a Medida / Lote B2B (Empresas)',
    description: 'Lotes de 30–100+ con logo, soportes QR para negocios y piezas técnicas a medida.',
    productionTime: '24 a 72 h con agenda',
    badgeClass:
      'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
  },
};

export const OFFER_TIER_LIST: OfferTierMeta[] = [
  OFFER_TIERS.gancho,
  OFFER_TIERS.autor,
  OFFER_TIERS.b2b,
];

export const getOfferTierMeta = (tier?: OfferTier): OfferTierMeta => {
  if (tier && OFFER_TIERS[tier]) {
    return OFFER_TIERS[tier];
  }
  return OFFER_TIERS.gancho;
};

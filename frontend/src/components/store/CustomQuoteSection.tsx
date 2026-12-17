'use client';

import React from 'react';
import { Building2, QrCode, Wrench, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { QuotePresetType } from './CustomQuoteModal';

interface CustomQuoteSectionProps {
  onOpenQuote: (preset: QuotePresetType) => void;
}

export const CustomQuoteSection: React.FC<CustomQuoteSectionProps> = ({ onOpenQuote }) => {
  return (
    <section
      id="pedidos-a-medida"
      className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16"
    >
      <div className="relative overflow-hidden rounded-3xl bg-card-bg border border-card-border shadow-xs p-6 sm:p-10">
        {/* Glow decorativo */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-indigo-500/10 via-rose-500/10 to-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative space-y-6 sm:space-y-8">
          {/* Encabezado */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-400 text-[11px] font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Pedidos a Medida & Empresas (B2B)
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-txt-primary tracking-tight leading-tight">
                ¿Necesitas un lote para tu marca o una{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-500">
                  pieza 3D personalizada?
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-txt-secondary font-medium leading-relaxed">
                Trabajamos pedidos por volumen para cafeterías, tiendas, eventos y empresas en toda Bolivia, además de piezas únicas a partir de tu foto o archivo STL/OBJ.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote('lote_b2b')}
              className="self-start lg:self-auto px-6 py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-rose-400/30 transition-all inline-flex items-center gap-2 cursor-pointer shrink-0"
            >
              <span>Cotizar mi Proyecto</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Tarjetas Nivel 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* Lotes Corporativos */}
            <div
              onClick={() => onOpenQuote('lote_b2b')}
              className="group p-5 rounded-2xl bg-card-border/5 border border-card-border hover:border-indigo-400/60 transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-txt-primary group-hover:text-indigo-500 transition-colors">
                  Lotes Corporativos (30–100+ u.)
                </h3>
                <p className="text-xs text-txt-secondary font-medium leading-relaxed">
                  Llaveros, identificadores, pines o recuerdos personalizados con el logo de tu empresa, emprendimiento o evento.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-card-border/50 text-[11px] font-bold">
                <span className="text-txt-muted inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 24–72 h con agenda
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                  Cotizar <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Soportes QR & Displays */}
            <div
              onClick={() => onOpenQuote('soporte_qr')}
              className="group p-5 rounded-2xl bg-card-border/5 border border-card-border hover:border-amber-400/60 transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                  <QrCode className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-txt-primary group-hover:text-amber-500 transition-colors">
                  Soportes QR & Displays de Local
                </h3>
                <p className="text-xs text-txt-secondary font-medium leading-relaxed">
                  Exhibidores de mostrador con tu código QR de pago, menú o Instagram para cafeterías, boutiques y ferias.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-card-border/50 text-[11px] font-bold">
                <span className="text-txt-muted inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Acabado a tu marca
                </span>
                <span className="text-amber-600 dark:text-amber-400 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                  Cotizar <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Piezas a Medida / Repuestos */}
            <div
              onClick={() => onOpenQuote('pieza_medida')}
              className="group p-5 rounded-2xl bg-card-border/5 border border-card-border hover:border-rose-400/60 transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-txt-primary group-hover:text-rose-500 transition-colors">
                  Piezas a Pedido & Prototipos
                </h3>
                <p className="text-xs text-txt-secondary font-medium leading-relaxed">
                  Imprimimos tus archivos STL/OBJ, repuestos, cortadores con tu diseño o figuras únicas en los colores que elijas.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-card-border/50 text-[11px] font-bold">
                <span className="text-txt-muted inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 50% anticipo QR
                </span>
                <span className="text-rose-600 dark:text-rose-400 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                  Cotizar <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

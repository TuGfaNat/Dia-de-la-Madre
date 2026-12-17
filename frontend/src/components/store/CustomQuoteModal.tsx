'use client';

import React, { useState } from 'react';
import { X, MessageCircle, Wrench, Building2, QrCode, Gift, Calendar, Ruler, Layers, MapPin, FileUp } from 'lucide-react';

export type QuotePresetType = 'lote_b2b' | 'soporte_qr' | 'pieza_medida' | 'caja_autor';

interface CustomQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber: string;
  storeName: string;
  initialPreset?: QuotePresetType;
}

const QUOTE_TYPES: { id: QuotePresetType; label: string; hint: string; defaultQty: string; icon: React.ReactNode }[] = [
  {
    id: 'lote_b2b',
    label: 'Lote Corporativo / Empresas',
    hint: '30–100+ llaveros, pines o identificadores con tu logo',
    defaultQty: '50',
    icon: <Building2 className="w-4 h-4" />,
  },
  {
    id: 'soporte_qr',
    label: 'Soporte QR / Display de Local',
    hint: 'Exhibidores y placas QR para cafeterías, tiendas o ferias',
    defaultQty: '3',
    icon: <QrCode className="w-4 h-4" />,
  },
  {
    id: 'pieza_medida',
    label: 'Pieza 3D a Medida / Repuesto',
    hint: 'Prototipos, figuras personalizadas o archivo STL/OBJ',
    defaultQty: '1',
    icon: <Wrench className="w-4 h-4" />,
  },
  {
    id: 'caja_autor',
    label: 'Pack / Caja de Regalo Especial',
    hint: 'Regalo personalizado con nombre, colores y dedicatoria',
    defaultQty: '1',
    icon: <Gift className="w-4 h-4" />,
  },
];

const QUICK_QUANTITIES = ['1', '10', '30', '50', '100+'];

export const CustomQuoteModal: React.FC<CustomQuoteModalProps> = ({
  isOpen,
  onClose,
  whatsappNumber,
  storeName,
  initialPreset = 'pieza_medida',
}) => {
  const [quoteType, setQuoteType] = useState<QuotePresetType>(initialPreset);
  const [idea, setIdea] = useState('');
  const [hasReference, setHasReference] = useState<'si_whatsapp' | 'solo_idea'>('si_whatsapp');
  const [dimensions, setDimensions] = useState('');
  const [quantity, setQuantity] = useState(
    () => QUOTE_TYPES.find((t) => t.id === initialPreset)?.defaultQty || '1'
  );
  const [neededDate, setNeededDate] = useState('');
  const [city, setCity] = useState('La Paz');

  if (!isOpen) return null;

  const selectedTypeMeta = QUOTE_TYPES.find((t) => t.id === quoteType) || QUOTE_TYPES[0];

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();

    let msg = `¡Hola ${storeName}! 🛠️✨ Quisiera cotizar un pedido personalizado / a medida:\n\n`;
    msg += `• *Tipo de proyecto:* ${selectedTypeMeta.label}\n`;
    if (idea.trim()) {
      msg += `• *Idea / Detalles:* ${idea.trim()}\n`;
    }
    msg += `• *Referencia / Archivo 3D:* ${
      hasReference === 'si_whatsapp'
        ? 'Tengo foto de referencia o archivo STL/OBJ (te lo envío enseguida por aquí)'
        : 'Solo tengo la idea, necesito orientación'
    }\n`;
    msg += `• *Medidas aproximadas:* ${dimensions.trim() || 'Por definir según recomendación'}\n`;
    msg += `• *Cantidad estimada:* ${quantity.trim() || '1'} unidades\n`;
    msg += `• *Fecha para la que lo necesito:* ${neededDate.trim() || 'Flexible / lo antes posible'}\n`;
    msg += `• *Ciudad / Entrega:* ${city.trim() || 'La Paz'}\n`;
    msg += `\n📌 Entiendo que para agendar en máquina se trabaja con 50% de anticipo (QR) y 50% contra entrega o previo envío nacional. ¿Podrían darme cotización y tiempo estimado?`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-quote-title"
    >
      <div
        className="bg-card-bg border border-card-border rounded-3xl max-w-xl w-full p-5 sm:p-7 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-card-border pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full mb-1.5">
              <Wrench className="w-3 h-3" /> Cotizador Rápido 3D & Empresas
            </span>
            <h2 id="custom-quote-title" className="text-base sm:text-lg font-extrabold text-txt-primary">
              Cotiza tu Idea en 3D o Lote Corporativo
            </h2>
            <p className="text-xs text-txt-secondary font-medium mt-0.5">
              Completa estos datos y te enviamos precio exacto y fecha de entrega por WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-txt-muted hover:text-rose-500 hover:bg-card-border/10 transition-colors cursor-pointer shrink-0"
            aria-label="Cerrar cotizador"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSendQuote} className="space-y-4">
          {/* Tipo de proyecto */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-txt-secondary block">
              1. ¿Qué tipo de pedido necesitas?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {QUOTE_TYPES.map((t) => {
                const active = quoteType === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setQuoteType(t.id);
                      setQuantity(t.defaultQty);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                      active
                        ? 'border-rose-500 bg-rose-500/10 text-txt-primary shadow-xs'
                        : 'border-card-border bg-card-bg text-txt-secondary hover:border-rose-400/50'
                    }`}
                  >
                    <span
                      className={`p-1.5 rounded-xl shrink-0 ${
                        active ? 'bg-rose-500 text-white' : 'bg-card-border/15 text-rose-500'
                      }`}
                    >
                      {t.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold text-txt-primary leading-tight">
                        {t.label}
                      </span>
                      <span className="block text-[10px] text-txt-muted font-medium mt-0.5 leading-snug">
                        {t.hint}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Idea / Referencia */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-txt-secondary block">
              2. Cuéntanos brevemente tu idea o proyecto *
            </label>
            <textarea
              rows={2}
              required
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Ej. 50 llaveros con el logo de nuestra cafetería en negro y dorado, o un soporte QR para mostrador..."
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-card-border bg-card-bg text-txt-primary focus:outline-none focus:ring-2 focus:ring-rose-400 font-medium resize-none"
            />
          </div>

          {/* Foto / STL */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-txt-secondary flex items-center gap-1.5">
              <FileUp className="w-3.5 h-3.5 text-rose-500" />
              <span>¿Tienes foto de referencia, logo o archivo STL/OBJ?</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHasReference('si_whatsapp')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  hasReference === 'si_whatsapp'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                    : 'bg-card-bg border-card-border text-txt-secondary hover:border-emerald-400/50'
                }`}
              >
                Sí, lo adjunto en WhatsApp
              </button>
              <button
                type="button"
                onClick={() => setHasReference('solo_idea')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  hasReference === 'solo_idea'
                    ? 'bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-300'
                    : 'bg-card-bg border-card-border text-txt-secondary hover:border-amber-400/50'
                }`}
              >
                Solo tengo la idea
              </button>
            </div>
          </div>

          {/* Medidas y Cantidad */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-txt-secondary flex items-center gap-1">
                <Ruler className="w-3.5 h-3.5 text-amber-500" />
                <span>Medidas aproximadas (cm)</span>
              </label>
              <input
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="Ej. 5 × 5 cm o 12 cm alto"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-card-border bg-card-bg text-txt-primary focus:outline-none focus:ring-2 focus:ring-rose-400 font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-txt-secondary flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-rose-500" />
                <span>Cantidad de unidades</span>
              </label>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Ej. 30"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-card-border bg-card-bg text-txt-primary focus:outline-none focus:ring-2 focus:ring-rose-400 font-bold"
              />
              <div className="flex flex-wrap gap-1 pt-0.5">
                {QUICK_QUANTITIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuantity(q)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                      quantity === q
                        ? 'bg-rose-500 text-white border-rose-500'
                        : 'bg-card-bg text-txt-muted border-card-border hover:border-rose-400'
                    }`}
                  >
                    {q} u.
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Fecha y Ciudad */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-txt-secondary flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                <span>¿Para qué fecha lo necesitas?</span>
              </label>
              <input
                type="text"
                value={neededDate}
                onChange={(e) => setNeededDate(e.target.value)}
                placeholder="Ej. 23 de diciembre / fin de mes"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-card-border bg-card-bg text-txt-primary focus:outline-none focus:ring-2 focus:ring-rose-400 font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-txt-secondary flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                <span>Ciudad / Envío</span>
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="La Paz, El Alto, Santa Cruz..."
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-card-border bg-card-bg text-txt-primary focus:outline-none focus:ring-2 focus:ring-rose-400 font-medium"
              />
            </div>
          </div>

          {/* Nota de anticipo y envío */}
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-700 dark:text-amber-300 font-semibold leading-relaxed">
            💡 <strong>Forma de trabajo:</strong> Agendamos impresión con el <strong>50% de anticipo vía QR</strong> y 50% contra entrega en La Paz / El Alto (o previo envío a cualquier departamento de Bolivia). Enviamos foto del avance antes de despachar.
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-2.5 pt-2 border-t border-card-border">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-card-border text-txt-secondary hover:bg-card-border/10 text-xs font-bold cursor-pointer transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-500" />
              <span>Enviar Cotización a WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

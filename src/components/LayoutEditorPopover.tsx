import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, RotateCcw, Save, X } from 'lucide-react';
import {
  EDITABLE_TARGET_LABELS,
  clampOffsetY,
  clampScale,
  type EditableTargetId,
  type ElementLayoutOverride,
} from '../utils/layoutEditor';

interface LayoutEditorPopoverProps {
  targetId: EditableTargetId | null;
  anchorPoint: { x: number; y: number } | null;
  currentOverride: ElementLayoutOverride;
  onChange: (targetId: EditableTargetId, next: ElementLayoutOverride) => void;
  onSave: () => void;
  onReset: (targetId: EditableTargetId) => void;
  onClose: () => void;
}

export function LayoutEditorPopover({
  targetId,
  anchorPoint,
  currentOverride,
  onChange,
  onSave,
  onReset,
  onClose,
}: LayoutEditorPopoverProps) {
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setSavedNotice(false);
  }, [targetId, anchorPoint]);

  useEffect(() => {
    if (!targetId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [targetId, onClose]);

  if (!targetId || !anchorPoint) return null;

  const panelWidth = 288;
  const panelHeight = 276;
  const viewportW = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const viewportH = typeof window !== 'undefined' ? window.innerHeight : 800;

  const left = Math.min(Math.max(12, anchorPoint.x), Math.max(12, viewportW - panelWidth - 12));
  const top = Math.min(Math.max(12, anchorPoint.y), Math.max(12, viewportH - panelHeight - 12));

  const scalePct = Math.round(currentOverride.scale * 100);

  const handleSave = () => {
    onSave();
    setSavedNotice(true);
    window.setTimeout(() => {
      onClose();
    }, 450);
  };

  return (
    <div
      role="dialog"
      aria-label={`Editar ${EDITABLE_TARGET_LABELS[targetId]}`}
      style={{ left: `${left}px`, top: `${top}px`, width: `${panelWidth}px` }}
      className="fixed z-50 border border-white/20 bg-[#0d0d10]/95 p-4 text-white shadow-2xl backdrop-blur-lg"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF4E1F]">
            Ajustar Diseño
          </p>
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            {EDITABLE_TARGET_LABELS[targetId]}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar editor"
          className="inline-flex h-7 w-7 items-center justify-center text-white/70 transition-colors hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Control de Tamaño */}
      <div className="mt-3.5">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="layout-scale-range" className="font-sans uppercase tracking-wider text-[#CFC9C2]">
            Tamaño
          </label>
          <span className="font-mono text-xs text-white">{scalePct}%</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onChange(targetId, {
                ...currentOverride,
                scale: clampScale(currentOverride.scale - 0.05),
              })
            }
            aria-label="Reducir tamaño"
            className="inline-flex h-7 w-7 items-center justify-center border border-white/20 text-xs hover:border-[#FF4E1F] cursor-pointer"
          >
            -
          </button>
          <input
            id="layout-scale-range"
            type="range"
            min={0.5}
            max={2.5}
            step={0.05}
            value={currentOverride.scale}
            onChange={(e) =>
              onChange(targetId, {
                ...currentOverride,
                scale: clampScale(Number(e.target.value)),
              })
            }
            className="h-1.5 w-full cursor-pointer accent-[#FF4E1F]"
          />
          <button
            type="button"
            onClick={() =>
              onChange(targetId, {
                ...currentOverride,
                scale: clampScale(currentOverride.scale + 0.05),
              })
            }
            aria-label="Aumentar tamaño"
            className="inline-flex h-7 w-7 items-center justify-center border border-white/20 text-xs hover:border-[#FF4E1F] cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Control de Posición Vertical (Arriba / Abajo) */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="layout-offset-range" className="font-sans uppercase tracking-wider text-[#CFC9C2]">
            Posición vertical
          </label>
          <span className="font-mono text-xs text-white">
            {currentOverride.offsetY > 0 ? `+${currentOverride.offsetY}` : currentOverride.offsetY} px
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onChange(targetId, {
                ...currentOverride,
                offsetY: clampOffsetY(currentOverride.offsetY - 8),
              })
            }
            aria-label="Subir posición"
            title="Subir"
            className="inline-flex h-7 w-7 items-center justify-center border border-white/20 hover:border-[#FF4E1F] cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <input
            id="layout-offset-range"
            type="range"
            min={-140}
            max={140}
            step={4}
            value={currentOverride.offsetY}
            onChange={(e) =>
              onChange(targetId, {
                ...currentOverride,
                offsetY: clampOffsetY(Number(e.target.value)),
              })
            }
            className="h-1.5 w-full cursor-pointer accent-[#FF4E1F]"
          />
          <button
            type="button"
            onClick={() =>
              onChange(targetId, {
                ...currentOverride,
                offsetY: clampOffsetY(currentOverride.offsetY + 8),
              })
            }
            aria-label="Bajar posición"
            title="Bajar"
            className="inline-flex h-7 w-7 items-center justify-center border border-white/20 hover:border-[#FF4E1F] cursor-pointer"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Acciones */}
      <div className="mt-5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onReset(targetId)}
          className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 font-sans text-xs uppercase tracking-wider text-[#CFC9C2] transition-colors hover:border-white hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restablecer
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 bg-[#FF4E1F] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#e14015] cursor-pointer"
        >
          <Save className="h-3.5 w-3.5" />
          {savedNotice ? 'Guardado' : 'Guardar'}
        </button>
      </div>
    </div>
  );
}

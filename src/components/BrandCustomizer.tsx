import { useRef, useState } from "react";
import { Palette, X, RotateCcw, Upload, Trash2 } from "lucide-react";

import { FONT_PAIRS, useBrand } from "@/lib/brand";

const COLOR_FIELDS = [
  { key: "primary", label: "Cor principal" },
  { key: "accent", label: "Cor de destaque" },
  { key: "background", label: "Fundo" },
  { key: "surface", label: "Superfícies / seções" },
  { key: "foreground", label: "Texto" },
] as const;

export function BrandCustomizer() {
  const { brand, setBrand, reset } = useBrand();
  const [open, setOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const onLogoFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setBrand({ logoUrl: String(reader.result) });
    reader.readAsDataURL(file);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="btn-base fixed bottom-6 left-6 z-[60] size-12 !p-0 bg-primary text-primary-foreground shadow-soft"
        title="Personalizar cores, tipografia e logo"
      >
        {open ? <X className="size-5" /> : <Palette className="size-5" />}
        <span className="sr-only">Personalizar aparência</span>
      </button>

      {open && (
        <aside className="fixed bottom-24 left-6 z-[60] max-h-[75vh] w-[min(21rem,calc(100vw-3rem))] overflow-y-auto rounded-3xl border bg-card p-5 shadow-lift">
          <header className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-lg leading-tight">Personalize o modelo</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                As alterações usam as variáveis do design system e ficam salvas neste navegador.
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              <RotateCcw className="size-3" /> Padrão
            </button>
          </header>

          <div className="mt-5 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Cores
            </p>
            {COLOR_FIELDS.map((f) => (
              <label key={f.key} className="flex items-center justify-between gap-3 text-sm">
                <span>{f.label}</span>
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {brand[f.key].toUpperCase()}
                  </span>
                  <input
                    type="color"
                    value={brand[f.key]}
                    onChange={(e) => setBrand({ [f.key]: e.target.value })}
                    className="size-8 cursor-pointer rounded-lg border bg-transparent p-0.5"
                    aria-label={f.label}
                  />
                </span>
              </label>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Tipografia
            </p>
            <select
              value={brand.fontPair}
              onChange={(e) => setBrand({ fontPair: e.target.value as typeof brand.fontPair })}
              className="w-full rounded-xl border bg-background px-3 py-2 text-sm"
              aria-label="Par tipográfico"
            >
              {FONT_PAIRS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <p className="font-display text-xl">Aa Sorriso</p>
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Cantos ({brand.radius}px)
            </p>
            <input
              type="range"
              min={0}
              max={28}
              step={2}
              value={brand.radius}
              onChange={(e) => setBrand({ radius: Number(e.target.value) })}
              className="w-full accent-[var(--primary)]"
              aria-label="Arredondamento dos cantos"
            />
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Logo
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="btn-base btn-outline flex-1 !px-3 !py-2 !text-xs"
              >
                <Upload className="size-3.5" /> Enviar imagem
              </button>
              {brand.logoUrl && (
                <button
                  type="button"
                  onClick={() => setBrand({ logoUrl: null })}
                  className="btn-base btn-outline !px-3 !py-2 !text-xs"
                  aria-label="Remover logo"
                >
                  <Trash2 className="size-3.5" />
                </button>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onLogoFile(e.target.files?.[0])}
            />
            <input
              type="text"
              value={brand.logoText}
              onChange={(e) => setBrand({ logoText: e.target.value })}
              placeholder="Texto do logo"
              className="w-full rounded-xl border bg-background px-3 py-2 text-sm"
              aria-label="Texto exibido quando não há imagem de logo"
            />
          </div>
        </aside>
      )}
    </>
  );
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type FontPairId =
  | "fraunces-jakarta"
  | "playfair-inter"
  | "cormorant-karla"
  | "dm-serif-work-sans"
  | "outfit-figtree"
  | "barlow-condensed";

export type FontPair = {
  id: FontPairId;
  label: string;
  display: string;
  body: string;
  href: string;
};

export const FONT_PAIRS: FontPair[] = [
  {
    id: "barlow-condensed",
    label: "Barlow Condensed + Barlow",
    display: '"Barlow Condensed", ui-sans-serif, system-ui, sans-serif',
    body: '"Barlow", ui-sans-serif, system-ui, sans-serif',
    href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Barlow:wght@400;500;600;700&display=swap",
  },
  {
    id: "fraunces-jakarta",
    label: "Fraunces + Plus Jakarta Sans",
    display: '"Fraunces", Georgia, serif',
    body: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
    href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Plus+Jakarta+Sans:wght@300..700&display=swap",
  },
  {
    id: "playfair-inter",
    label: "Playfair Display + Inter",
    display: '"Playfair Display", Georgia, serif',
    body: '"Inter", ui-sans-serif, system-ui, sans-serif',
    href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..700&family=Inter:wght@300..700&display=swap",
  },
  {
    id: "cormorant-karla",
    label: "Cormorant Garamond + Karla",
    display: '"Cormorant Garamond", Georgia, serif',
    body: '"Karla", ui-sans-serif, system-ui, sans-serif',
    href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400..700&family=Karla:wght@300..700&display=swap",
  },
  {
    id: "dm-serif-work-sans",
    label: "DM Serif Display + Work Sans",
    display: '"DM Serif Display", Georgia, serif',
    body: '"Work Sans", ui-sans-serif, system-ui, sans-serif',
    href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Work+Sans:wght@300..700&display=swap",
  },
  {
    id: "outfit-figtree",
    label: "Outfit + Figtree",
    display: '"Outfit", ui-sans-serif, system-ui, sans-serif',
    body: '"Figtree", ui-sans-serif, system-ui, sans-serif',
    href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300..700&family=Figtree:wght@300..700&display=swap",
  },
];

const DEFAULT_PAIR = FONT_PAIRS.find((p) => p.id === "barlow-condensed")!;

export type BrandSettings = {
  primary: string;
  accent: string;
  background: string;
  surface: string;
  foreground: string;
  radius: number;
  fontPair: FontPairId;
  logoUrl: string | null;
  logoText: string;
};

export const DEFAULT_BRAND: BrandSettings = {
  primary: "#FF5A1F",
  accent: "#FFC43D",
  background: "#101214",
  surface: "#1B1F23",
  foreground: "#F4F1EA",
  radius: 10,
  fontPair: "barlow-condensed",
  logoUrl: null,
  logoText: "Seu logo aqui",
};

const STORAGE_KEY = "brand-settings-cross-v1";

/** Aceita "1E5A66", "#1E5A66" ou "1e5" e devolve "#RRGGBB" (ou null se inválida). */
export function parseHexColor(v: string | null): string | null {
  const m = (v ?? "").trim().replace(/^#/, "");
  if (/^[0-9a-f]{6}$/i.test(m)) return `#${m.toUpperCase()}`;
  if (/^[0-9a-f]{3}$/i.test(m)) return `#${m.split("").map((c) => c + c).join("").toUpperCase()}`;
  return null;
}

/** Cores vindas da URL (?cor1= principal, ?cor2= destaque). */
export function brandFromSearch(search: string): Partial<BrandSettings> {
  const q = new URLSearchParams(search);
  const out: Partial<BrandSettings> = {};
  const c1 = parseHexColor(q.get("cor1"));
  const c2 = parseHexColor(q.get("cor2"));
  if (c1) out.primary = c1;
  if (c2) out.accent = c2;
  return out;
}

const mix = (color: string, ratio: number, target: "black" | "white") =>
  `color-mix(in oklab, ${color} ${100 - ratio}%, ${target})`;

/** Fundo escuro? (luminância simples do hex) — define como bordas e textos secundários são misturados. */
function isDark(hex: string) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.45;
}

export function applyBrand(brand: BrandSettings) {
  const root = document.documentElement;
  const dark = isDark(brand.background);
  const pair = FONT_PAIRS.find((p) => p.id === brand.fontPair) ?? DEFAULT_PAIR;

  root.style.setProperty("--primary", brand.primary);
  root.style.setProperty("--primary-hover", mix(brand.primary, 18, "black"));
  root.style.setProperty("--primary-foreground", brand.background);
  root.style.setProperty("--ring", brand.primary);
  root.style.setProperty("--accent", brand.accent);
  root.style.setProperty("--accent-hover", mix(brand.accent, 16, "black"));
  root.style.setProperty("--accent-foreground", brand.background);
  root.style.setProperty("--background", brand.background);
  root.style.setProperty("--card", mix(brand.background, 4, "white"));
  root.style.setProperty("--popover", mix(brand.background, 4, "white"));
  root.style.setProperty("--secondary", brand.surface);
  root.style.setProperty("--sand", brand.surface);
  root.style.setProperty("--muted", brand.surface);
  root.style.setProperty("--secondary-foreground", brand.primary);
  root.style.setProperty("--border", dark ? mix(brand.surface, 14, "white") : mix(brand.surface, 8, "black"));
  root.style.setProperty("--input", dark ? mix(brand.surface, 14, "white") : mix(brand.surface, 8, "black"));
  root.style.setProperty("--foreground", brand.foreground);
  root.style.setProperty("--card-foreground", brand.foreground);
  root.style.setProperty("--popover-foreground", brand.foreground);
  root.style.setProperty("--muted-foreground", dark ? mix(brand.foreground, 30, "black") : mix(brand.foreground, 32, "white"));
  root.style.setProperty("--radius", `${brand.radius}px`);
  root.style.setProperty("--font-display", pair.display);
  root.style.setProperty("--font-sans", pair.body);

  const id = "brand-font-link";
  let link = document.getElementById(id) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
  if (link.href !== pair.href) link.href = pair.href;
}

type BrandContextValue = {
  brand: BrandSettings;
  setBrand: (patch: Partial<BrandSettings>) => void;
  reset: () => void;
};

const BrandContext = createContext<BrandContextValue | null>(null);

export function BrandProvider({ children }: { children: ReactNode }) {
  const [brand, setBrandState] = useState<BrandSettings>(DEFAULT_BRAND);
  // Enquanto o visitante não mexer no painel, as cores da URL não são gravadas no navegador.
  const [persist, setPersist] = useState(false);

  useEffect(() => {
    let saved: Partial<BrandSettings> = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch {
      /* ignore */
    }
    const fromUrl = brandFromSearch(window.location.search);
    if (Object.keys(fromUrl).length === 0) setPersist(true);
    setBrandState({ ...DEFAULT_BRAND, ...saved, ...fromUrl });
  }, []);

  useEffect(() => {
    applyBrand(brand);
    if (!persist) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(brand));
    } catch {
      /* ignore */
    }
  }, [brand, persist]);

  const setBrand = useCallback((patch: Partial<BrandSettings>) => {
    setPersist(true);
    setBrandState((b) => ({ ...b, ...patch }));
  }, []);

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setBrandState(DEFAULT_BRAND);
  }, []);

  const value = useMemo(() => ({ brand, setBrand, reset }), [brand, setBrand, reset]);
  return <BrandContext.Provider value={value}>{children}</BrandContext.Provider>;
}

export function useBrand() {
  const ctx = useContext(BrandContext);
  if (!ctx) return { brand: DEFAULT_BRAND, setBrand: () => {}, reset: () => {} } as BrandContextValue;
  return ctx;
}

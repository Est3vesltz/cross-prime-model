import { useEffect, useState } from "react";

/**
 * Dados do negócio exibidos no site (nome, modalidade, CREF, cidade, WhatsApp).
 *
 * O HTML estático (prerender) sai sempre com os valores padrão abaixo. No navegador, depois da
 * hidratação, os parâmetros da URL substituem esses valores, para gerar prévias por cliente:
 *
 *   ?nome=CT%20Titan&especialidade=Cross%20e%20Funcional&cidade=Santa%20Maria&whats=61999990000
 *   &cor1=1E5A66&cor2=5E9E86
 *
 * As cores (cor1 e cor2) são tratadas em src/lib/brand.tsx.
 */
export type Profile = {
  name: string;
  role: string;
  register: string;
  city: string;
  phoneRaw: string;
  phoneDisplay: string;
  address: string;
  instagram: string;
};

export const DEFAULT_PROFILE: Profile = {
  name: "CT Forja Cross",
  role: "Cross Training e Funcional",
  register: "CREF 000000-PJ/DF",
  city: "Gama",
  phoneRaw: "5561999999999",
  phoneDisplay: "(61) 99999-9999",
  address: "Endereço do CT, Gama - DF",
  instagram: "https://instagram.com/",
};

/** Rótulo do endereço provisório quando a cidade vem pela URL. */
const ADDRESS_LABEL = "Endereço do CT";

const clean = (v: string | null, max: number) => {
  const s = (v ?? "").replace(/\s+/g, " ").trim();
  return s.length > 0 ? s.slice(0, max) : null;
};

/** Normaliza um WhatsApp brasileiro: aceita com ou sem 55, com ou sem máscara. */
export function parseWhats(v: string | null): { raw: string; display: string } | null {
  let d = (v ?? "").replace(/\D/g, "");
  if (d.length === 10 || d.length === 11) d = "55" + d;
  if (!/^55\d{10,11}$/.test(d)) return null;
  const ddd = d.slice(2, 4);
  const num = d.slice(4);
  const display = num.length === 9 ? `(${ddd}) ${num.slice(0, 5)}-${num.slice(5)}` : `(${ddd}) ${num.slice(0, 4)}-${num.slice(4)}`;
  return { raw: d, display };
}

export function profileFromSearch(search: string): Partial<Profile> {
  const q = new URLSearchParams(search);
  const out: Partial<Profile> = {};
  const nome = clean(q.get("nome"), 60);
  const esp = clean(q.get("especialidade"), 60);
  const cidade = clean(q.get("cidade"), 50);
  const whats = parseWhats(q.get("whats"));
  if (nome) out.name = nome;
  if (esp) out.role = esp;
  if (cidade) {
    out.city = cidade;
    out.address = `${ADDRESS_LABEL}, ${cidade}`;
  }
  if (whats) {
    out.phoneRaw = whats.raw;
    out.phoneDisplay = whats.display;
  }
  return out;
}

/** Perfil padrão no servidor e na primeira renderização; aplica a URL depois de montar. */
export function useProfile(): Profile {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  useEffect(() => {
    const patch = profileFromSearch(window.location.search);
    if (Object.keys(patch).length > 0) setProfile({ ...DEFAULT_PROFILE, ...patch });
  }, []);
  return profile;
}

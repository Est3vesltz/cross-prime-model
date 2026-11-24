import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Clock, Instagram, MapPin, Phone, ShieldCheck, X, Zap } from "lucide-react";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BrandLogo } from "@/components/BrandLogo";
import { DEFAULT_PROFILE, useProfile, type Profile } from "@/lib/profile";
import { content, type Content } from "@/lib/content";
import hero1376 from "@/assets/opt/hero-1376.webp";
import hero900 from "@/assets/opt/hero-900.webp";
import hero640 from "@/assets/opt/hero-640.webp";
import coach900 from "@/assets/opt/coach-900.webp";
import coach560 from "@/assets/opt/coach-560.webp";
import gallery1 from "@/assets/opt/gallery-1-1024.webp";
import gallery1sm from "@/assets/opt/gallery-1-640.webp";
import gallery2 from "@/assets/opt/gallery-2-1024.webp";
import gallery2sm from "@/assets/opt/gallery-2-640.webp";
import gallery3 from "@/assets/opt/gallery-3-1024.webp";
import gallery3sm from "@/assets/opt/gallery-3-640.webp";
import gallery4 from "@/assets/opt/gallery-4-1024.webp";
import gallery4sm from "@/assets/opt/gallery-4-640.webp";

/*
 * Página do modelo. Os textos ficam em src/lib/content.tsx e os dados do negócio em src/lib/profile.tsx.
 * As regras de publicidade (CREF visível, sem antes e depois, sem depoimentos, sem promessa de resultado)
 * estão descritas no topo de content.tsx.
 */

const D = content(DEFAULT_PROFILE);
const waLink = (phone: string, msg: string) => `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": D.schemaType,
      "@id": "/#negocio",
      name: `${DEFAULT_PROFILE.name} | ${DEFAULT_PROFILE.role}`,
      telephone: `+${DEFAULT_PROFILE.phoneRaw}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: D.addressLabel,
        addressLocality: DEFAULT_PROFILE.city,
        addressRegion: "DF",
        addressCountry: "BR",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "/#faq",
      mainEntity: D.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: D.metaTitle },
      { name: "description", content: D.metaDescription },
      { property: "og:title", content: D.metaTitle },
      { property: "og:description", content: D.metaDescription },
      { property: "og:image", content: hero1376 },
      { name: "twitter:image", content: hero1376 },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: hero900,
        imageSrcSet: `${hero640} 640w, ${hero900} 900w, ${hero1376} 1376w`,
        imageSizes: "(max-width: 1023px) 100vw, 50vw",
        fetchPriority: "high",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
});

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    setShown(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

function Section({ id, className = "", children }: { id?: string; className?: string; children: React.ReactNode }) {
  const { ref, shown } = useReveal();
  return (
    <section id={id} className={`section-pad ${className}`}>
      <div ref={ref} className={`container-page transition-all duration-700 ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
        {children}
      </div>
    </section>
  );
}

function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  const type = className ?? "text-xs tracking-[0.16em]";
  return (
    <span className={`inline-flex items-center gap-2 font-semibold text-accent uppercase ${type}`}>
      <span aria-hidden className="h-0.5 w-6 bg-primary" />
      {children}
    </span>
  );
}

function Heading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-[2rem] leading-none sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

const navLinks = [
  { href: "#modalidades", label: "Modalidades" },
  { href: "#horarios", label: "Horários" },
  { href: "#aula-experimental", label: "Aula experimental" },
  { href: "#equipe", label: "Equipe" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#planos", label: "Planos" },
  { href: "#contato", label: "Contato" },
];

type Ctx = { P: Profile; C: Content; wa: (msg: string) => string };

function Header({ P, C, wa }: Ctx) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b bg-background/95 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3.5">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <BrandLogo className="size-11" />
          <span className="min-w-0">
            <span className="block truncate font-display text-lg leading-tight font-bold uppercase">{P.name}</span>
            <span className="block truncate text-[11px] tracking-wide text-muted-foreground">
              {P.role} · {P.register}
            </span>
          </span>
        </a>
        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-6 xl:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="link-underline text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>
          <a href={wa(C.waHeader)} target="_blank" rel="noopener" className="btn-base btn-primary hidden h-9 !px-3.5 !py-1.5 text-xs sm:inline-flex">
            <WhatsAppIcon className="size-3.5" /> {C.ctaShort}
          </a>
          <button
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-[var(--radius)] border transition-colors hover:bg-secondary xl:hidden"
          >
            {open ? <X className="size-5" /> : <ChevronDown className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="reveal border-t bg-background pb-5 xl:hidden">
          <div className="container-page grid gap-1 pt-3">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="-mx-3 flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">
                {l.label}
              </a>
            ))}
            <a href={wa(C.waHeader)} target="_blank" rel="noopener" className="btn-base btn-primary mt-3 h-11 w-full text-sm">
              <WhatsAppIcon className="size-4" /> {C.ctaLong}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero({ P, C, wa }: Ctx) {
  return (
    <section id="inicio" className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36">
      <div aria-hidden className="absolute -top-40 -left-32 size-[30rem] rounded-full bg-primary/15 blur-3xl" />
      <div className="container-page relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="reveal flex flex-col items-start">
          <Eyebrow className="hero-eyebrow">{C.heroEyebrow}</Eyebrow>
          <h1 className="hero-title mt-5 max-w-[16ch] font-display">{C.heroTitle}</h1>
          <p className="hero-sub mt-5 max-w-xl text-muted-foreground">{C.heroSub}</p>
          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap">
            <a href={wa(C.waHero)} target="_blank" rel="noopener" className="btn-base btn-primary h-12 w-full text-sm sm:w-auto">
              <WhatsAppIcon className="size-4" /> {C.ctaLong}
            </a>
            <a href="#horarios" className="btn-base btn-outline h-12 w-full text-sm sm:w-auto">
              {C.ctaSecondary}
            </a>
          </div>
          <p className="hero-meta mt-6 flex items-center gap-2 text-muted-foreground">
            <ShieldCheck className="size-4 shrink-0 text-primary" />
            {P.name} · {P.register}
          </p>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-[calc(var(--radius)+8px)] border">
            <img
              src={hero900}
              srcSet={`${hero640} 640w, ${hero900} 900w, ${hero1376} 1376w`}
              alt={C.heroAlt}
              width={1376}
              height={768}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 hidden max-w-[16rem] rounded-[var(--radius)] bg-primary p-4 text-primary-foreground shadow-lg sm:block">
            <p className="flex items-center gap-2 font-display text-lg font-bold uppercase">
              <Zap className="size-4" /> {C.heroBadge.title}
            </p>
            <p className="mt-1 text-sm">{C.heroBadge.text}</p>
          </div>
        </div>
      </div>
      <div className="container-page relative mt-14 sm:mt-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius)] border bg-border lg:grid-cols-4">
          {C.highlights.map((h) => (
            <div key={h.label} className="bg-background p-5 sm:p-6">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-display text-3xl font-bold text-primary sm:text-4xl">{h.value}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const galleryImgs = [
  { src: gallery1, srcSm: gallery1sm },
  { src: gallery2, srcSm: gallery2sm },
  { src: gallery3, srcSm: gallery3sm },
  { src: gallery4, srcSm: gallery4sm },
];
const gallery = galleryImgs.map((g, i) => ({ ...g, alt: D.galleryAlts[i]! }));

function Lightbox({ index, onClose, onNav }: { index: number; onClose: () => void; onNav: (dir: number) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNav]);
  return (
    <div role="dialog" aria-modal="true" onClick={onClose} className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-5">
      <img src={gallery[index]!.src} alt={gallery[index]!.alt} decoding="async" className="max-h-[82vh] w-auto rounded-[var(--radius)] object-contain" onClick={(e) => e.stopPropagation()} />
      <button aria-label="Fechar" onClick={onClose} className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-background text-foreground">
        <X className="size-5" />
      </button>
      <button aria-label="Anterior" onClick={(e) => { e.stopPropagation(); onNav(-1); }} className="absolute left-4 grid size-11 place-items-center rounded-full bg-background text-foreground">
        <ChevronLeft className="size-5" />
      </button>
      <button aria-label="Próxima" onClick={(e) => { e.stopPropagation(); onNav(1); }} className="absolute right-4 grid size-11 place-items-center rounded-full bg-background text-foreground">
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}

function Schedule({ C }: { C: Content }) {
  const [day, setDay] = useState(0);
  const current = C.schedule[day]!;
  return (
    <div className="mt-10 sm:mt-12">
      <div role="tablist" aria-label="Dias da semana" className="flex flex-wrap gap-2">
        {C.schedule.map((d, i) => (
          <button key={d.day} role="tab" aria-selected={i === day} onClick={() => setDay(i)} className={`btn-base h-10 !px-4 !py-2 text-xs ${i === day ? "btn-primary" : "btn-outline"}`}>
            {d.day}
          </button>
        ))}
      </div>
      <ul role="tabpanel" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {current.slots.map((s) => (
          <li key={s.time + s.label} className="surface flex items-center justify-between gap-3 rounded-[var(--radius)] px-5 py-4">
            <span className="font-display text-2xl font-bold">{s.time}</span>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-accent uppercase">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactForm({ C, wa }: Ctx) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState<string>(C.formGoals[0]!);
  const [shift, setShift] = useState("Manhã");
  const [error, setError] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const p = phone.trim();
    if (n.length < 2 || n.length > 80) return setError("Informe seu nome (2 a 80 caracteres).");
    if (p.replace(/\D/g, "").length < 10) return setError("Informe um WhatsApp válido com DDD.");
    setError("");
    const msg = `Olá! Meu nome é ${n}. ${C.waFormIntro}\nWhatsApp: ${p}\n${C.formGoalLabel}: ${goal}\nMelhor turno: ${shift}`;
    window.open(wa(msg), "_blank", "noopener");
  };
  const field = "w-full rounded-[var(--radius)] border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary";
  const label = "text-xs font-semibold tracking-wide text-muted-foreground uppercase";
  return (
    <form onSubmit={submit} className="surface rounded-[calc(var(--radius)+8px)] p-6 sm:p-8">
      <h3 className="font-display text-2xl">{C.formTitle}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">Seus dados servem só para iniciar a conversa no WhatsApp.</p>
      <p className="mt-3 flex items-start gap-2 rounded-[var(--radius)] bg-secondary p-3 text-xs leading-relaxed text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
        <span>
          Ao enviar, você concorda com o uso dos dados para contato e agendamento, conforme a{" "}
          <Link to="/politica-de-privacidade" search={(s) => s} className="text-primary underline underline-offset-2">
            Política de Privacidade
          </Link>{" "}
          e a LGPD.
        </span>
      </p>
      <div className="mt-6 grid gap-4">
        <label className="grid gap-1.5">
          <span className={label}>Nome</span>
          <input className={field} value={name} maxLength={80} onChange={(e) => setName(e.target.value)} placeholder="Como podemos te chamar?" />
        </label>
        <label className="grid gap-1.5">
          <span className={label}>WhatsApp</span>
          <input className={field} value={phone} maxLength={20} inputMode="tel" onChange={(e) => setPhone(e.target.value)} placeholder="(61) 90000-0000" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5">
            <span className={label}>{C.formGoalLabel}</span>
            <select className={field} value={goal} onChange={(e) => setGoal(e.target.value)}>
              {C.formGoals.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5">
            <span className={label}>Melhor turno</span>
            <select className={field} value={shift} onChange={(e) => setShift(e.target.value)}>
              <option>Manhã</option>
              <option>Tarde</option>
              <option>Noite</option>
            </select>
          </label>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button type="submit" className="btn-base btn-primary mt-1 w-full">
          <WhatsAppIcon className="size-4.5" /> Enviar pelo WhatsApp
        </button>
      </div>
    </form>
  );
}

function Index() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const P = useProfile();
  const C = content(P);
  const wa = (msg: string) => waLink(P.phoneRaw, msg);
  const ctx: Ctx = { P, C, wa };
  const q = encodeURIComponent(`${P.name} ${P.city}`);

  useEffect(() => {
    if (P !== DEFAULT_PROFILE) document.title = C.metaTitle;
  }, [P, C.metaTitle]);

  return (
    <div className="min-h-screen bg-background">
      <Header {...ctx} />
      <main>
        <Hero {...ctx} />

        <Section id="modalidades" className="bg-secondary/50">
          <Heading eyebrow={C.servicesEyebrow} title={C.servicesTitle} sub={C.servicesSub} />
          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {C.services.map((s) => (
              <article key={s.title} className="surface card-lift rounded-[var(--radius)] p-6">
                <span className="grid size-11 place-items-center rounded-[var(--radius)] bg-primary text-primary-foreground">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="horarios">
          <Heading eyebrow={C.scheduleEyebrow} title={C.scheduleTitle} sub={C.scheduleSub} />
          <Schedule C={C} />
          <a href={wa(C.waHero)} target="_blank" rel="noopener" className="btn-base btn-primary mt-8 h-12 w-full text-sm sm:w-auto">
            <WhatsAppIcon className="size-4" /> Reservar meu horário
          </a>
        </Section>

        <Section id="aula-experimental" className="bg-secondary/50">
          <Heading eyebrow={C.stepsEyebrow} title={C.stepsTitle} />
          <ol className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {C.steps.map((s, i) => (
              <li key={s.title} className="surface card-lift relative rounded-[var(--radius)] p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-[var(--radius)] bg-primary text-primary-foreground">
                    <s.icon className="size-5" />
                  </span>
                  <span className="font-display text-4xl font-bold text-accent/70">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-4 text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="equipe">
          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-14">
            <div className="overflow-hidden rounded-[calc(var(--radius)+8px)] border">
              <img
                src={coach900}
                srcSet={`${coach560} 560w, ${coach900} 900w`}
                alt={C.aboutAlt}
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div>
              <Heading eyebrow={C.aboutEyebrow} title={C.aboutTitle} />
              {C.aboutText.map((p) => (
                <p key={p} className="mt-5 leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
              <ul className="mt-6 grid gap-3">
                {C.coaches.map((c) => (
                  <li key={c.name} className="surface flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-[var(--radius)] px-5 py-3.5">
                    <span>
                      <span className="font-display text-xl font-bold uppercase">{c.name}</span>
                      <span className="block text-sm text-muted-foreground">{c.role}</span>
                    </span>
                    <span className="text-xs font-semibold text-accent">{c.register}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 grid gap-2.5 text-sm">
                {C.aboutList.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="estrutura" className="defer-paint bg-secondary/50">
          <Heading eyebrow={C.galleryEyebrow} title={C.galleryTitle} />
          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((g, i) => (
              <button key={g.alt} onClick={() => setLightbox(i)} aria-label={`Ampliar imagem: ${g.alt}`} className="card-lift group overflow-hidden rounded-[var(--radius)] border">
                <img
                  src={g.src}
                  srcSet={`${g.srcSm} 640w, ${g.src} 1024w`}
                  alt={g.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="aspect-[4/3] h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </Section>

        <Section id="planos">
          <Heading eyebrow={C.plansEyebrow} title={C.plansTitle} sub={C.plansSub} />
          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {C.plans.map((p) => (
              <article key={p.title} className="surface card-lift flex flex-col rounded-[var(--radius)] p-6">
                <p.icon className="size-6 text-primary" />
                <h3 className="mt-4 text-2xl">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </article>
            ))}
          </div>
          <a href={wa(C.waPlans)} target="_blank" rel="noopener" className="btn-base btn-outline mt-8 h-12 w-full text-sm sm:w-auto">
            <WhatsAppIcon className="size-4" /> Consultar valores
          </a>
        </Section>

        <Section id="faq" className="bg-secondary/50">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr]">
            <div>
              <Heading eyebrow="Dúvidas" title={C.faqTitle} sub="Ficou alguma dúvida? Chame no WhatsApp." />
            </div>
            <div className="grid gap-3">
              {C.faq.map((f) => (
                <details key={f.q} className="surface group rounded-[var(--radius)] px-5 py-4 sm:px-6 sm:py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <ChevronDown className="size-4.5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        <Section id="contato">
          <Heading eyebrow="Onde estamos" title={C.contactTitle} />
          <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-2 [&>*]:min-w-0">
            <ContactForm {...ctx} />
            <div className="grid gap-6 [&>*]:min-w-0">
              <div className="surface grid gap-4 rounded-[calc(var(--radius)+8px)] p-6 sm:p-8">
                <p className="flex items-start gap-3 text-sm">
                  <MapPin className="mt-0.5 size-4.5 shrink-0 text-primary" />
                  {P.address}
                </p>
                <p className="flex items-start gap-3 text-sm">
                  <Clock className="mt-0.5 size-4.5 shrink-0 text-primary" />
                  {C.hours}
                </p>
                <a href={`tel:+${P.phoneRaw}`} className="flex min-h-11 items-center gap-3 text-sm transition-colors hover:text-primary">
                  <Phone className="size-4.5 shrink-0 text-primary" />
                  {P.phoneDisplay}
                </a>
                <a href={wa(C.waHero)} target="_blank" rel="noopener" className="btn-base btn-primary min-h-11 w-full text-sm">
                  <WhatsAppIcon className="size-4" /> Conversar pelo WhatsApp
                </a>
                <div className="grid gap-2.5 sm:flex sm:flex-wrap">
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener" className="btn-base btn-outline min-h-11 w-full px-4 py-2 text-xs sm:w-auto">
                    Rota no Google Maps
                  </a>
                  <a href={`https://waze.com/ul?q=${q}`} target="_blank" rel="noopener" className="btn-base btn-outline min-h-11 w-full px-4 py-2 text-xs sm:w-auto">
                    Abrir no Waze
                  </a>
                </div>
              </div>
              <div className="surface overflow-hidden rounded-[calc(var(--radius)+8px)] p-2">
                <iframe title={C.mapTitle} src={`https://www.google.com/maps?q=${encodeURIComponent(P.city)}&output=embed`} loading="lazy" className="h-64 w-full rounded-[var(--radius)] border-0" />
              </div>
            </div>
          </div>
        </Section>
      </main>

      <section className="border-y bg-secondary/50 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-accent uppercase">
            <ShieldCheck className="size-3.5" /> Modelo demonstrativo
          </span>
          <h2 className="mt-6 font-display text-3xl leading-tight sm:text-4xl">{C.demoTitle}</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">{C.demoText}</p>
        </div>
      </section>

      <footer className="bg-background py-14">
        <div className="container-page grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="flex items-center gap-2.5">
              <BrandLogo />
              <span className="font-display text-lg font-bold uppercase">{P.name}</span>
            </span>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {P.name} · {P.register}. {C.footerEthics}
            </p>
            <p className="mt-4 max-w-md rounded-[var(--radius)] bg-secondary p-4 text-sm leading-relaxed text-muted-foreground">{C.footerNote}</p>
          </div>
          <div className="grid content-start gap-0.5 text-sm">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-primary">
                {l.label}
              </a>
            ))}
            <Link to="/politica-de-privacidade" search={(s) => s} className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-primary">
              Política de Privacidade
            </Link>
            <a href={P.instagram} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-primary">
              <Instagram className="size-4" /> Instagram
            </a>
          </div>
        </div>
        <p className="container-page mt-10 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {P.name} · {P.register}. Todos os direitos reservados.
        </p>
      </footer>

      <a
        href={wa(C.waFloat)}
        target="_blank"
        rel="noopener"
        aria-label="Conversar no WhatsApp"
        className="pulse-ring fixed right-5 bottom-5 z-60 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-6" />
      </a>

      {lightbox !== null && (
        <Lightbox index={lightbox} onClose={() => setLightbox(null)} onNav={(d) => setLightbox((i) => ((i ?? 0) + d + gallery.length) % gallery.length)} />
      )}
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Moon, Sun, Search, ArrowUp, X, ChevronRight, Languages,
  Star, Sparkles, BookOpen, Compass, Heart, Users, Scroll,
  Map, Swords, Home as HomeIcon, Feather, Crown, Landmark, Quote,
  ScrollText, Award,
} from "lucide-react";
import { useLang, useT, translations } from "@/lib/i18n";
import {
  IMG, narratives, farewellSermon, sermonLessons, battlesExtended, battleOrder,
} from "@/lib/seerah-extended";

export const Route = createFileRoute("/")({
  component: Index,
});

/* ─────────── Decorative SVGs ─────────── */
const StarPattern = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    <path d="M50 5 L61 39 L96 39 L67 60 L78 95 L50 74 L22 95 L33 60 L4 39 L39 39 Z"
      stroke="currentColor" strokeWidth="1" opacity="0.5" />
    <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
  </svg>
);

const IslamicArch = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 300" className={className} fill="none">
    <path d="M20 300 L20 100 Q20 20 100 20 Q180 20 180 100 L180 300"
      stroke="currentColor" strokeWidth="2" opacity="0.4" />
    <path d="M40 300 L40 110 Q40 40 100 40 Q160 40 160 110 L160 300"
      stroke="currentColor" strokeWidth="1" opacity="0.3" />
  </svg>
);

const MosqueSilhouette = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 800 200" className={className} preserveAspectRatio="xMidYEnd meet" fill="currentColor">
    <path d="M0,200 L0,140 L60,140 L60,100 Q60,80 80,80 Q100,80 100,100 L100,140 L140,140 L140,90 Q140,60 170,60 Q200,60 200,90 L200,140 L260,140 L260,50 Q400,20 540,50 L540,140 L600,140 L600,90 Q600,60 630,60 Q660,60 660,90 L660,140 L700,140 L700,100 Q700,80 720,80 Q740,80 740,100 L740,140 L800,140 L800,200 Z"
      opacity="0.6" />
    <circle cx="400" cy="30" r="8" opacity="0.8" />
    <circle cx="170" cy="45" r="4" opacity="0.6" />
    <circle cx="630" cy="45" r="4" opacity="0.6" />
  </svg>
);

const CalligraphyBadge = ({ text = "ﷺ", className = "" }: { text?: string; className?: string }) => (
  <span className={`inline-flex items-center justify-center font-arabic text-gold ${className}`} style={{ fontFamily: "Amiri, serif" }}>
    {text}
  </span>
);

/* ─────────── Nav ─────────── */
const NAV_KEYS = ["home","early","nabuwat","wahi","makkah","miraj","hijrah","madinah","battles","family","physical","teachings","farewell","timeline","legacy"] as const;
const NAV_ID: Record<typeof NAV_KEYS[number], string> = {
  home: "home", early: "early", nabuwat: "nabuwat", wahi: "wahi", makkah: "makkah",
  miraj: "miraj", hijrah: "hijrah", madinah: "madinah", battles: "battles",
  family: "family", physical: "physical", teachings: "teachings", farewell: "farewell",
  timeline: "timeline", legacy: "legacy",
};

function Navbar({ onSearch }: { onSearch: (q: string) => void }) {
  const { lang, setLang } = useLang();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [q, setQ] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.remove("light");
    else root.classList.add("light");
  }, [dark]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <a href="#home" className="flex items-center gap-2 shrink-0 group">
            <div className="relative w-9 h-9 grid place-items-center rounded-full bg-gradient-to-br from-[oklch(0.78_0.14_85)] to-[oklch(0.55_0.15_155)] shadow-gold">
              <Star className="w-4 h-4 text-background" fill="currentColor" />
            </div>
            <div className="hidden sm:block">
              <div className={`font-display text-lg leading-tight text-gradient-gold ${lang === "bn" ? "bangla" : ""}`}>{t.brand}</div>
              <div className={`text-[10px] text-muted-foreground tracking-widest uppercase ${lang === "bn" ? "bangla" : ""}`}>{t.tagline}</div>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-1 flex-1 justify-center overflow-x-auto">
            {NAV_KEYS.map((k) => (
              <a key={k} href={`#${NAV_ID[k]}`}
                className={`px-2.5 py-1.5 text-[13px] rounded-md text-muted-foreground hover:text-gold hover:bg-white/5 transition-colors whitespace-nowrap ${lang === "bn" ? "bangla" : ""}`}>
                {t.nav[k]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <button onClick={() => setShowSearch(!showSearch)} className="p-2 rounded-md hover:bg-white/5 text-muted-foreground hover:text-gold transition-colors" aria-label="Search">
              <Search className="w-4 h-4" />
            </button>
            <button onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className={`px-2.5 py-1.5 text-xs rounded-md border border-gold/40 text-gold hover:bg-gold/10 transition-colors flex items-center gap-1 ${lang === "en" ? "bangla" : ""}`}>
              <Languages className="w-3.5 h-3.5" /> {t.ui.switchLang}
            </button>
            <button onClick={() => setDark(!dark)} className="p-2 rounded-md hover:bg-white/5 text-muted-foreground hover:text-gold transition-colors" aria-label="Toggle theme">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setOpen(!open)} className="xl:hidden p-2 rounded-md hover:bg-white/5" aria-label="Menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {open ? <path d="M6 6l12 12M6 18L18 6"/> : <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>}
              </svg>
            </button>
          </div>
        </div>

        {showSearch && (
          <div className="pb-3 animate-fade-in">
            <div className="flex items-center gap-2 glass rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-gold" />
              <input value={q} onChange={(e) => { setQ(e.target.value); onSearch(e.target.value); }}
                placeholder={lang === "en" ? "Search sections, events, people…" : "খুঁজুন — অধ্যায়, ঘটনা, ব্যক্তি…"}
                className={`bg-transparent border-none outline-none flex-1 text-sm ${lang === "bn" ? "bangla" : ""}`} />
              {q && <button onClick={() => { setQ(""); onSearch(""); }}><X className="w-4 h-4 text-muted-foreground" /></button>}
            </div>
          </div>
        )}

        {open && (
          <nav className="xl:hidden pb-4 grid grid-cols-2 sm:grid-cols-3 gap-1 animate-fade-in">
            {NAV_KEYS.map((k) => (
              <a key={k} href={`#${NAV_ID[k]}`} onClick={() => setOpen(false)}
                className={`px-3 py-2 text-sm rounded-md hover:bg-white/5 text-muted-foreground hover:text-gold ${lang === "bn" ? "bangla" : ""}`}>
                {t.nav[k]}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

/* ─────────── Section wrapper ─────────── */
function Section({ id, title, sub, icon: Icon, children, tone = "default" }: {
  id: string; title: string; sub: string; icon?: any; children: React.ReactNode; tone?: "default" | "alt";
}) {
  const { lang } = useLang();
  return (
    <section id={id} className={`relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden ${tone === "alt" ? "islamic-pattern" : ""}`}>
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none opacity-[0.04] text-gold">
        <StarPattern className="w-full h-full animate-float-slow" />
      </div>
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          {Icon && (
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full glass mb-4 text-gold">
              <Icon className="w-6 h-6" />
            </div>
          )}
          <h2 className={`text-4xl md:text-5xl font-bold text-gradient-gold mb-3 ${lang === "bn" ? "bangla" : ""}`}>{title}</h2>
          <div className="flex items-center justify-center gap-3 text-muted-foreground">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
            <p className={`text-sm md:text-base italic ${lang === "bn" ? "bangla" : ""}`}>{sub}</p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

const ImagePlaceholder = ({ label, className = "aspect-video" }: { label?: string; className?: string }) => {
  const { lang } = useLang();
  const t = useT();
  return (
    <div className={`relative ${className} rounded-xl glass overflow-hidden grid place-items-center group`}>
      <div className="absolute inset-0 islamic-pattern opacity-40" />
      <div className="relative text-center px-4">
        <div className="w-12 h-12 mx-auto mb-2 text-gold/60"><StarPattern className="w-full h-full" /></div>
        <p className={`text-xs uppercase tracking-widest text-muted-foreground ${lang === "bn" ? "bangla" : ""}`}>
          {label || t.ui.imagePlaceholder}
        </p>
      </div>
    </div>
  );
};

/* ─────────── Historical image with graceful fallback ─────────── */
function HistoricalImage({ src, alt, label, className = "aspect-video" }: {
  src: string; alt: string; label?: string; className?: string;
}) {
  const [err, setErr] = useState(false);
  const { lang } = useLang();
  if (err) return <ImagePlaceholder label={label || alt} className={className} />;
  return (
    <figure className={`relative ${className} rounded-xl overflow-hidden glass group`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setErr(true)}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent pointer-events-none" />
      {label && (
        <figcaption className={`absolute bottom-0 inset-x-0 p-3 text-xs uppercase tracking-widest text-gold ${lang === "bn" ? "bangla" : ""}`}>
          {label}
        </figcaption>
      )}
    </figure>
  );
}

/* ─────────── Narrative paragraphs ─────────── */
function Narrative({ section }: { section: keyof typeof narratives }) {
  const { lang } = useLang();
  const paras = narratives[section]?.[lang] ?? [];
  if (!paras.length) return null;
  return (
    <div className="max-w-4xl mx-auto glass rounded-2xl p-6 md:p-10 space-y-5 mt-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/50" />
        <ScrollText className="w-5 h-5 text-gold" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" />
      </div>
      {paras.map((p, i) => (
        <p key={i} className={`text-[15px] md:text-base leading-[1.9] text-foreground/85 first-letter:text-4xl first-letter:font-display first-letter:text-gold first-letter:mr-1 first-letter:float-left first-letter:leading-none ${lang === "bn" ? "bangla" : ""}`}>
          {p}
        </p>
      ))}
    </div>
  );
}

/* ─────────── Battle map SVG ─────────── */
function BattleMap({ data }: { data: (typeof battlesExtended)[keyof typeof battlesExtended]["map"] }) {
  const { lang } = useLang();
  const color = (c?: string) => {
    if (c === "red") return "oklch(0.62 0.22 25)";
    if (c === "cyan") return "oklch(0.7 0.15 220)";
    return "oklch(0.82 0.15 85)"; // gold default
  };
  return (
    <div className="glass rounded-xl p-4">
      <svg viewBox="0 0 400 250" className="w-full h-auto" role="img" aria-label="Battle map">
        <defs>
          <pattern id="sand" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.5" fill="oklch(0.55 0.06 85 / 0.4)" />
          </pattern>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        <rect x="0" y="0" width="400" height="250" fill="url(#sand)" opacity="0.5" />
        <path d={data.terrain} fill="oklch(0.32 0.1 160 / 0.55)" stroke="oklch(0.78 0.14 85 / 0.4)" strokeWidth="1" />
        {/* Arrows */}
        {data.arrows?.map((a, i) => (
          <line key={i} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2}
            stroke={color(a.color)} strokeWidth="2.2" strokeDasharray="5 4"
            style={{ color: color(a.color) }} markerEnd="url(#arrow)" opacity="0.9" />
        ))}
        {/* Features */}
        {data.features?.map((f, i) => (
          <g key={i}>
            <circle cx={f.x} cy={f.y} r={f.r || 5} fill={color(f.color)} opacity="0.8" />
            {f.label[lang] && (
              <text x={f.x + 10} y={f.y - 6} fontSize="9" fill="oklch(0.88 0.05 90)" className={lang === "bn" ? "bangla" : ""}>
                {f.label[lang]}
              </text>
            )}
          </g>
        ))}
        {/* Muslim marker */}
        <g>
          <circle cx={data.muslim.x} cy={data.muslim.y} r="10" fill="oklch(0.55 0.15 155)" stroke="oklch(0.82 0.15 85)" strokeWidth="2" />
          <text x={data.muslim.x} y={data.muslim.y + 4} fontSize="10" textAnchor="middle" fill="oklch(0.15 0.02 160)" fontWeight="bold">M</text>
          <text x={data.muslim.x} y={data.muslim.y + 24} fontSize="10" textAnchor="middle" fill="oklch(0.88 0.08 90)" className={lang === "bn" ? "bangla" : ""}>{data.muslim.label[lang]}</text>
        </g>
        {/* Enemy marker */}
        <g>
          <circle cx={data.enemy.x} cy={data.enemy.y} r="10" fill="oklch(0.4 0.15 25)" stroke="oklch(0.7 0.2 25)" strokeWidth="2" />
          <text x={data.enemy.x} y={data.enemy.y + 4} fontSize="10" textAnchor="middle" fill="oklch(0.95 0.02 90)" fontWeight="bold">E</text>
          <text x={data.enemy.x} y={data.enemy.y + 24} fontSize="10" textAnchor="middle" fill="oklch(0.88 0.08 90)" className={lang === "bn" ? "bangla" : ""}>{data.enemy.label[lang]}</text>
        </g>
      </svg>
      <p className={`mt-2 text-[11px] uppercase tracking-widest text-gold/70 text-center ${lang === "bn" ? "bangla" : ""}`}>
        {data.caption[lang]}
      </p>
    </div>
  );
}

/* ─────────── Hero ─────────── */
function Hero() {
  const t = useT();
  const { lang } = useLang();
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-royal" />
      <div className="absolute inset-0 opacity-[0.15]">
        <div className="absolute top-20 left-10 w-64 h-64 text-gold animate-float-slow"><StarPattern className="w-full h-full" /></div>
        <div className="absolute bottom-40 right-10 w-80 h-80 text-emerald animate-float-slow" style={{ animationDelay: "3s" }}><StarPattern className="w-full h-full" /></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 text-gold/50 animate-float-slow" style={{ animationDelay: "6s" }}><StarPattern className="w-full h-full" /></div>
      </div>

      <div className="absolute inset-x-0 top-16 h-full pointer-events-none flex justify-center">
        <IslamicArch className="w-full max-w-2xl h-full text-gold/20" />
      </div>

      <div className="absolute bottom-0 inset-x-0 h-48 text-gold/30 pointer-events-none">
        <MosqueSilhouette className="w-full h-full" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 py-20">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-gold text-xs uppercase tracking-[0.3em]">
          <Sparkles className="w-3 h-3" />
          <span className={lang === "bn" ? "bangla" : ""}>{t.hero.eyebrow}</span>
        </div>

        <div className="mb-4 text-7xl md:text-9xl font-arabic text-gradient-gold leading-none animate-shimmer" style={{ fontFamily: "Amiri, serif" }}>
          محمد ﷺ
        </div>

        <h1 className={`text-4xl md:text-6xl font-bold text-gradient-gold mb-4 ${lang === "bn" ? "bangla" : ""}`}>
          {t.hero.title}
        </h1>

        <p className={`text-lg md:text-xl text-gold/90 mb-6 italic ${lang === "bn" ? "bangla" : ""}`}>{t.hero.subtitle}</p>

        <p className={`text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>
          {t.hero.body}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#early" className={`group px-8 py-3.5 rounded-full bg-gradient-to-r from-[oklch(0.78_0.14_85)] to-[oklch(0.88_0.12_90)] text-primary-foreground font-semibold shadow-gold hover:scale-105 transition-transform flex items-center gap-2 ${lang === "bn" ? "bangla" : ""}`}>
            <BookOpen className="w-4 h-4" /> {t.hero.cta1}
          </a>
          <a href="#timeline" className={`group px-8 py-3.5 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition-colors flex items-center gap-2 ${lang === "bn" ? "bangla" : ""}`}>
            <Scroll className="w-4 h-4" /> {t.hero.cta2}
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 max-w-md mx-auto gap-6 text-center">
          {[["570", "CE"], ["23", "Years"], ["1.9B+", "Followers"]].map(([n, l]) => (
            <div key={n}>
              <div className="text-2xl md:text-3xl font-bold text-gradient-gold">{n}</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Sections ─────────── */
function EarlyLife() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="early" title={t.sections.earlyLife.title} sub={t.sections.earlyLife.sub} icon={HomeIcon}>
      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        <HistoricalImage src={IMG.kaaba} alt="The Holy Kaaba in Makkah" label="Al-Ka‘bah — Makkah" className="aspect-square lg:col-span-1" />
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          {t.sections.earlyLife.cards.slice(0, 4).map((c, i) => (
            <div key={i} className="glass rounded-xl p-6 hover:shadow-gold transition-all hover:-translate-y-1">
              <div className="flex items-center justify-between mb-3">
                <Crown className="w-5 h-5 text-gold" />
                <span className="text-xs text-gold/70">{c.year}</span>
              </div>
              <h3 className={`font-display text-lg mb-2 text-gold ${lang === "bn" ? "bangla" : ""}`}>{c.title}</h3>
              <p className={`text-sm text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {t.sections.earlyLife.cards.slice(4).map((c, i) => (
          <div key={i} className="glass rounded-xl p-6 hover:shadow-gold transition-all hover:-translate-y-1">
            <div className="flex items-center justify-between mb-3">
              <Heart className="w-5 h-5 text-emerald" />
              <span className="text-xs text-gold/70">{c.year}</span>
            </div>
            <h3 className={`font-display text-lg mb-2 text-gold ${lang === "bn" ? "bangla" : ""}`}>{c.title}</h3>
            <p className={`text-sm text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{c.body}</p>
          </div>
        ))}
      </div>
      <Narrative section="earlyLife" />
    </Section>
  );
}

function Nabuwat() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="nabuwat" title={t.sections.nabuwat.title} sub={t.sections.nabuwat.sub} icon={Feather} tone="alt">
      <div className="grid lg:grid-cols-5 gap-8 items-center mb-6">
        <div className="lg:col-span-2">
          <HistoricalImage src={IMG.jabalNour} alt="Jabal al-Nour, the Mountain of Light" label="Jabal al-Nour — Cave of Hira" className="aspect-[4/5]" />
        </div>
        <div className="lg:col-span-3 grid sm:grid-cols-1 gap-4">
          {t.sections.nabuwat.cards.map((c: any, i: number) => (
            <div key={i} className="glass rounded-xl p-6 hover:shadow-glow transition-all group">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full glass grid place-items-center text-gold group-hover:animate-glow-pulse">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className={`font-display text-lg text-gold ${lang === "bn" ? "bangla" : ""}`}>{c.title}</h3>
              </div>
              <p className={`text-sm text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
      <Narrative section="nabuwat" />
    </Section>
  );
}

function Wahi() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="wahi" title={t.sections.wahi.title} sub={t.sections.wahi.sub} icon={BookOpen}>
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          <HistoricalImage src={IMG.caveHira} alt="Cave of Hira entrance" label="Cave of Hira (Ghar Hira)" className="aspect-[4/5]" />
          <div className="glass rounded-xl p-5 text-center">
            <div className="text-4xl font-arabic text-gradient-gold mb-2" style={{ fontFamily: "Amiri, serif" }}>اقرأ</div>
            <p className={`text-xs text-muted-foreground ${lang === "bn" ? "bangla" : ""}`}>Iqra — Read</p>
          </div>
          <HistoricalImage src={IMG.quran} alt="Historic Qur'an manuscript" label="Early Qur’an manuscript" className="aspect-video" />
        </div>
        <div className="lg:col-span-3 relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-emerald to-transparent" />
          {t.sections.wahi.events.map((e: any, i: number) => (
            <div key={i} className="relative pl-14 pb-8 last:pb-0 group">
              <div className="absolute left-2 top-1 w-5 h-5 rounded-full bg-gold shadow-gold group-hover:scale-125 transition-transform" />
              <div className="glass rounded-xl p-5">
                <h4 className={`font-display text-lg text-gold mb-1 ${lang === "bn" ? "bangla" : ""}`}>{e.t}</h4>
                <p className={`text-sm text-muted-foreground ${lang === "bn" ? "bangla" : ""}`}>{e.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Makkah() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="makkah" title={t.sections.makkah.title} sub={t.sections.makkah.sub} icon={Compass} tone="alt">
      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        <HistoricalImage src={IMG.masjidHaram} alt="Masjid al-Haram in Makkah" label="Masjid al-Haram — Makkah" className="aspect-video lg:col-span-2 lg:row-span-2" />
        <HistoricalImage src={IMG.calligraphy} alt="Muhammad calligraphy" label="Calligraphy of ‘Muhammad ﷺ’" className="aspect-square" />
        <HistoricalImage src={IMG.desert} alt="Arabian desert" label="The Arabian frontier" className="aspect-square" />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {t.sections.makkah.events.map((e: any, i: number) => (
          <div key={i} className="glass rounded-xl p-6 flex gap-5 hover:shadow-gold transition-all hover:-translate-y-1">
            <div className="shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-[oklch(0.32_0.1_160)] to-[oklch(0.55_0.15_155)] grid place-items-center text-background font-bold shadow-glow">
              {e.y}
            </div>
            <div className="min-w-0">
              <h4 className={`font-display text-lg text-gold mb-1 ${lang === "bn" ? "bangla" : ""}`}>{e.t}</h4>
              <p className={`text-sm text-muted-foreground ${lang === "bn" ? "bangla" : ""}`}>{e.d}</p>
            </div>
          </div>
        ))}
      </div>
      <Narrative section="makkah" />
    </Section>
  );
}

function Miraj() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="miraj" title={t.sections.miraj.title} sub={t.sections.miraj.sub} icon={Star}>
      <div className="mb-10">
        <HistoricalImage src={IMG.aqsa} alt="Al-Aqsa Mosque in Jerusalem" label="Masjid al-Aqsa — Jerusalem" className="aspect-[21/9] max-w-5xl mx-auto" />
      </div>
      <div className="relative">
        <div className="grid md:grid-cols-2 gap-6">
          {t.sections.miraj.story.map((s: any, i: number) => (
            <div key={i} className={`glass rounded-xl p-6 hover:shadow-glow transition-all ${i % 2 ? "md:translate-y-8" : ""}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-emerald grid place-items-center text-background font-bold shadow-gold">{i + 1}</div>
                <h4 className={`font-display text-lg text-gold ${lang === "bn" ? "bangla" : ""}`}>{s.t}</h4>
              </div>
              <p className={`text-sm text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Hijrah() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="hijrah" title={t.sections.hijrah.title} sub={t.sections.hijrah.sub} icon={Map} tone="alt">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {t.sections.hijrah.events.map((e: any, i: number) => (
            <div key={i} className="glass rounded-xl p-5 flex gap-4 hover:shadow-gold transition-all">
              <div className="shrink-0 w-8 h-8 rounded-full border-2 border-gold text-gold grid place-items-center text-sm font-bold">{i + 1}</div>
              <div>
                <h4 className={`font-display text-lg text-gold mb-1 ${lang === "bn" ? "bangla" : ""}`}>{e.t}</h4>
                <p className={`text-sm text-muted-foreground ${lang === "bn" ? "bangla" : ""}`}>{e.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <HistoricalImage src={IMG.caveThawr} alt="Cave of Thawr" label="Cave of Thawr" className="aspect-video" />
          <HistoricalImage src={IMG.quba} alt="Masjid Quba" label="Masjid Quba — first mosque of Islam" className="aspect-video" />
          {/* Journey route diagram */}
          <div className="glass rounded-xl p-5">
            <svg viewBox="0 0 400 160" className="w-full h-auto">
              <defs>
                <marker id="jr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,0 L10,5 L0,10 z" fill="oklch(0.82 0.15 85)" />
                </marker>
              </defs>
              <path d="M40 110 Q120 40 200 90 T360 40" fill="none" stroke="oklch(0.82 0.15 85)" strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#jr)" />
              <circle cx="40" cy="110" r="8" fill="oklch(0.82 0.15 85)" />
              <text x="40" y="135" fontSize="11" textAnchor="middle" fill="oklch(0.88 0.08 90)" className={lang === "bn" ? "bangla" : ""}>{lang === "en" ? "Makkah" : "মক্কা"}</text>
              <circle cx="130" cy="70" r="5" fill="oklch(0.55 0.15 155)" />
              <text x="130" y="60" fontSize="9" textAnchor="middle" fill="oklch(0.82 0.15 85)" className={lang === "bn" ? "bangla" : ""}>{lang === "en" ? "Cave Thawr" : "সাওর"}</text>
              <circle cx="360" cy="40" r="8" fill="oklch(0.55 0.15 155)" />
              <text x="360" y="25" fontSize="11" textAnchor="middle" fill="oklch(0.88 0.08 90)" className={lang === "bn" ? "bangla" : ""}>{lang === "en" ? "Madinah" : "মদীনা"}</text>
            </svg>
            <div className="text-center">
              <p className={`text-xs uppercase tracking-widest text-gold/70 mb-1 ${lang === "bn" ? "bangla" : ""}`}>Distance</p>
              <p className="font-display text-2xl text-gradient-gold">~450 km</p>
            </div>
          </div>
        </div>
      </div>
      <Narrative section="hijrah" />
    </Section>
  );
}

function Madinah() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="madinah" title={t.sections.madinah.title} sub={t.sections.madinah.sub} icon={Landmark}>
      <div className="mb-10">
        <HistoricalImage src={IMG.masjidNabawi} alt="Al-Masjid al-Nabawi in Madinah" label="Al-Masjid al-Nabawi — The Prophet’s Mosque" className="aspect-[21/9] max-w-5xl mx-auto" />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {t.sections.madinah.cards.map((c: any, i: number) => (
          <div key={i} className="glass rounded-xl p-6 hover:shadow-gold transition-all hover:-translate-y-1 group">
            <div className="w-12 h-12 rounded-lg glass grid place-items-center text-emerald mb-4 group-hover:text-gold transition-colors">
              <Landmark className="w-6 h-6" />
            </div>
            <h3 className={`font-display text-lg mb-2 text-gold ${lang === "bn" ? "bangla" : ""}`}>{c.title}</h3>
            <p className={`text-sm text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{c.body}</p>
          </div>
        ))}
      </div>
      <Narrative section="madinah" />
    </Section>
  );
}


function Battles() {
  const t = useT(); const { lang } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const battle = open !== null ? t.sections.battles.list[open] : null;
  const extKey = open !== null ? battleOrder[open] : null;
  const ext = extKey ? battlesExtended[extKey as keyof typeof battlesExtended] : null;

  useEffect(() => {
    document.body.style.overflow = open !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <Section id="battles" title={t.sections.battles.title} sub={t.sections.battles.sub} icon={Swords} tone="alt">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {t.sections.battles.list.map((b: any, i: number) => {
          const ek = battleOrder[i];
          const eb = ek ? battlesExtended[ek as keyof typeof battlesExtended] : null;
          return (
            <button key={i} onClick={() => setOpen(i)}
              className="group text-left glass rounded-xl overflow-hidden hover:shadow-gold hover:-translate-y-1 transition-all">
              <div className="relative aspect-[4/3] overflow-hidden">
                {eb?.image ? (
                  <HistoricalImage src={eb.image} alt={b.name} className="aspect-[4/3]" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[oklch(0.19_0.03_165)] to-[oklch(0.32_0.1_160)] grid place-items-center">
                    <Swords className="w-14 h-14 text-gold/40" />
                  </div>
                )}
                <div className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full bg-gold/20 text-gold border border-gold/30 backdrop-blur-sm z-10">{b.year}</div>
              </div>
              <div className="p-4">
                <h3 className={`font-display text-base text-gold mb-1 ${lang === "bn" ? "bangla" : ""}`}>{b.name}</h3>
                <div className={`text-xs text-muted-foreground flex items-center gap-1 ${lang === "bn" ? "bangla" : ""}`}>
                  {t.ui.readMore} <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {battle && (
        <div className="fixed inset-0 z-[60] grid place-items-center p-4 animate-fade-in" onClick={() => setOpen(null)}>
          <div className="absolute inset-0 bg-background/85 backdrop-blur-md" />
          <div onClick={(e) => e.stopPropagation()} className="relative glass-strong rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-y-auto animate-scale-in">
            <button onClick={() => setOpen(null)} className="absolute top-4 right-4 p-2 rounded-full glass hover:bg-white/10 z-10">
              <X className="w-4 h-4" />
            </button>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-gold to-emerald grid place-items-center text-background shadow-gold">
                  <Swords className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`font-display text-2xl text-gradient-gold ${lang === "bn" ? "bangla" : ""}`}>{battle.name}</h3>
                  <p className="text-xs text-gold/70">{battle.year}</p>
                </div>
              </div>

              {ext?.image && (
                <HistoricalImage src={ext.image} alt={battle.name} className="aspect-video mb-5" />
              )}

              {ext && (
                <>
                  <div className="mb-5">
                    <div className={`text-[10px] uppercase tracking-widest text-gold/70 mb-2 ${lang === "bn" ? "bangla" : ""}`}>
                      {lang === "en" ? "Battle Map" : "যুদ্ধের মানচিত্র"}
                    </div>
                    <BattleMap data={ext.map} />
                  </div>

                  <div className="glass rounded-xl p-5 mb-5 space-y-4">
                    <div className={`text-[10px] uppercase tracking-widest text-gold/70 ${lang === "bn" ? "bangla" : ""}`}>
                      {lang === "en" ? "Historical Account" : "ঐতিহাসিক বিবরণ"}
                    </div>
                    {ext.narrative[lang].map((p, i) => (
                      <p key={i} className={`text-[14px] leading-[1.85] text-foreground/85 ${lang === "bn" ? "bangla" : ""}`}>{p}</p>
                    ))}
                  </div>

                  <div className="glass rounded-xl p-5 mb-5">
                    <div className={`text-[10px] uppercase tracking-widest text-gold/70 mb-3 ${lang === "bn" ? "bangla" : ""}`}>
                      {lang === "en" ? "Key Figures" : "মূল ব্যক্তিত্ব"}
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {ext.keyFigures[lang].map((k, i) => (
                        <li key={i} className={`flex items-start gap-2 text-sm ${lang === "bn" ? "bangla" : ""}`}>
                          <Award className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                          <span>{k}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                {[["cause", battle.cause], ["strategy", battle.strategy], ["outcome", battle.outcome], ["lesson", battle.lesson]].map(([k, v]) => (
                  <div key={k as string} className="glass rounded-lg p-4">
                    <div className={`text-[10px] uppercase tracking-widest text-gold/70 mb-1 ${lang === "bn" ? "bangla" : ""}`}>{(t.ui as any)[k as string]}</div>
                    <p className={`text-sm ${lang === "bn" ? "bangla" : ""}`}>{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}


function Family() {
  const t = useT(); const { lang } = useLang();
  const [tab, setTab] = useState<"wives" | "children">("wives");
  return (
    <Section id="family" title={t.sections.family.title} sub={t.sections.family.sub} icon={Users}>
      <div className="flex justify-center gap-2 mb-10">
        {(["wives", "children"] as const).map((k) => (
          <button key={k} onClick={() => setTab(k)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${tab === k ? "bg-gradient-to-r from-[oklch(0.78_0.14_85)] to-[oklch(0.55_0.15_155)] text-background shadow-gold" : "glass text-muted-foreground hover:text-gold"} ${lang === "bn" ? "bangla" : ""}`}>
            {k === "wives" ? t.ui.wives : t.ui.children}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {(tab === "wives" ? t.sections.family.wives : t.sections.family.children).map((p: any, i: number) => (
          <div key={i} className="glass rounded-xl p-6 hover:shadow-gold transition-all hover:-translate-y-1">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[oklch(0.32_0.1_160)] to-[oklch(0.55_0.15_155)] grid place-items-center text-gold mb-4 shadow-glow">
              {tab === "wives" ? <Heart className="w-6 h-6" fill="currentColor" /> : <Star className="w-6 h-6" fill="currentColor" />}
            </div>
            <h3 className={`font-display text-lg text-gold mb-1 ${lang === "bn" ? "bangla" : ""}`}>{p.name}</h3>
            <p className={`text-xs uppercase tracking-widest text-emerald mb-3 ${lang === "bn" ? "bangla" : ""}`}>{p.role}</p>
            <p className={`text-sm text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Physical() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="physical" title={t.sections.physical.title} sub={t.sections.physical.sub} icon={Sparkles} tone="alt">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {t.sections.physical.traits.map((tr: any, i: number) => (
          <div key={i} className="glass rounded-xl p-6 text-center hover:shadow-gold transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full glass grid place-items-center text-gold group-hover:animate-glow-pulse">
              <Star className="w-6 h-6" />
            </div>
            <h4 className={`font-display text-base text-gold mb-2 ${lang === "bn" ? "bangla" : ""}`}>{tr.label}</h4>
            <p className={`text-xs text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{tr.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Teachings() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="teachings" title={t.sections.teachings.title} sub={t.sections.teachings.sub} icon={Quote}>
      <div className="grid md:grid-cols-2 gap-6">
        {t.sections.teachings.quotes.map((q: any, i: number) => (
          <div key={i} className="glass rounded-xl p-8 relative hover:shadow-gold transition-all group">
            <Quote className="absolute top-4 right-4 w-8 h-8 text-gold/20 group-hover:text-gold/40 transition-colors" />
            <p className={`font-display text-lg md:text-xl text-foreground leading-relaxed mb-4 italic ${lang === "bn" ? "bangla" : ""}`}>"{q.q}"</p>
            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-gold" />
              <span className={`text-xs uppercase tracking-widest text-gold ${lang === "bn" ? "bangla" : ""}`}>{q.topic}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Farewell() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="farewell" title={t.sections.farewell.title} sub={t.sections.farewell.sub} icon={Crown} tone="alt">
      <div className="mb-10 max-w-5xl mx-auto">
        <HistoricalImage src={IMG.arafat} alt="Mount Arafat, Jabal al-Rahmah" label="Jabal al-Rahmah — Mount Arafat" className="aspect-[21/9]" />
      </div>

      {/* Context */}
      <Narrative section="farewellContext" />

      {/* Journey points */}
      <div className="max-w-4xl mx-auto space-y-4 mt-12">
        {t.sections.farewell.points.map((p: any, i: number) => (
          <div key={i} className="glass rounded-xl p-6 flex gap-5 hover:shadow-gold transition-all">
            <div className="shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-gold to-emerald grid place-items-center text-background font-bold shadow-gold">{i + 1}</div>
            <div>
              <h4 className={`font-display text-xl text-gold mb-1 ${lang === "bn" ? "bangla" : ""}`}>{p.t}</h4>
              <p className={`text-sm md:text-base text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{p.d}</p>
            </div>
          </div>
        ))}
      </div>

      {/* The Full Sermon */}
      <div className="max-w-4xl mx-auto mt-16">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-gold text-xs uppercase tracking-[0.3em] mb-4">
            <ScrollText className="w-3 h-3" />
            <span>{lang === "en" ? "Khutbatul Wada‘" : "খুতবাতুল বিদা"}</span>
          </div>
          <h3 className={`font-display text-3xl md:text-4xl text-gradient-gold mb-2 ${lang === "bn" ? "bangla" : ""}`}>
            {lang === "en" ? "The Full Farewell Sermon" : "সম্পূর্ণ বিদায় হজ্জের খুতবা"}
          </h3>
          <p className={`text-sm text-muted-foreground italic ${lang === "bn" ? "bangla" : ""}`}>
            {lang === "en" ? "Delivered on the 9th of Dhul-Hijjah, 10 AH, at the plain of ‘Arafah" : "৯ যিলহজ ১০ হি., আরাফার ময়দান"}
          </p>
        </div>

        <div className="glass-strong rounded-2xl p-6 md:p-10 max-h-[70vh] overflow-y-auto space-y-8 shadow-gold">
          <div className="text-center text-3xl md:text-4xl font-arabic text-gradient-gold pb-4 border-b border-gold/20" style={{ fontFamily: "Amiri, serif" }}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>

          {farewellSermon.map((sec, i) => (
            <div key={i} className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-gold to-emerald grid place-items-center text-background text-sm font-bold shadow-gold">
                  {i + 1}
                </div>
                <h4 className={`font-display text-xl text-gold ${lang === "bn" ? "bangla" : ""}`}>{sec.title[lang]}</h4>
              </div>
              <blockquote className={`relative pl-6 border-l-2 border-gold/40 ${lang === "bn" ? "bangla" : ""}`}>
                <Quote className="absolute -left-3 -top-2 w-5 h-5 text-gold bg-background rounded-full p-0.5" />
                {sec.text[lang].split("\n\n").map((para, j) => (
                  <p key={j} className="text-[15px] md:text-base leading-[1.95] text-foreground/90 mb-4 italic">
                    {para}
                  </p>
                ))}
              </blockquote>
            </div>
          ))}

          <div className="text-center pt-6 border-t border-gold/20">
            <div className="text-2xl md:text-3xl font-arabic text-gradient-gold mb-2" style={{ fontFamily: "Amiri, serif" }}>
              اللَّهُمَّ اشْهَدْ
            </div>
            <p className={`text-xs uppercase tracking-widest text-gold/70 ${lang === "bn" ? "bangla" : ""}`}>
              {lang === "en" ? "‘O Allah, be my witness’" : "‘হে আল্লাহ, তুমি সাক্ষী থাকো’"}
            </p>
          </div>
        </div>
      </div>

      {/* Sermon Lessons */}
      <div className="max-w-6xl mx-auto mt-16">
        <div className="text-center mb-8">
          <h3 className={`font-display text-2xl md:text-3xl text-gradient-gold mb-2 ${lang === "bn" ? "bangla" : ""}`}>
            {lang === "en" ? "Key Lessons from the Sermon" : "খুতবার মূল শিক্ষা"}
          </h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sermonLessons[lang].map((l, i) => (
            <div key={i} className="glass rounded-xl p-6 hover:shadow-gold hover:-translate-y-1 transition-all">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-emerald grid place-items-center text-background mb-3 shadow-gold">
                <Award className="w-5 h-5" />
              </div>
              <h4 className={`font-display text-lg text-gold mb-2 ${lang === "bn" ? "bangla" : ""}`}>{l.t}</h4>
              <p className={`text-sm text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{l.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}


function Timeline() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="timeline" title={t.sections.timeline.title} sub={t.sections.timeline.sub} icon={Scroll}>
      <div className="relative max-w-5xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-emerald to-gold" />
        {t.sections.timeline.items.map((it: any, i: number) => (
          <div key={i} className={`relative mb-8 md:mb-12 md:grid md:grid-cols-2 md:gap-8 ${i % 2 ? "md:direction-rtl" : ""}`}>
            <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-4 w-4 h-4 rounded-full bg-gold shadow-gold ring-4 ring-background z-10`} />
            <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}>
              <div className="glass rounded-xl p-5 hover:shadow-gold transition-all inline-block w-full">
                <div className={`text-xs uppercase tracking-widest text-gold mb-1 ${lang === "bn" ? "bangla" : ""}`}>{it.y}</div>
                <h4 className={`font-display text-lg text-foreground mb-1 ${lang === "bn" ? "bangla" : ""}`}>{it.t}</h4>
                <p className={`text-sm text-muted-foreground ${lang === "bn" ? "bangla" : ""}`}>{it.d}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Legacy() {
  const t = useT(); const { lang } = useLang();
  return (
    <Section id="legacy" title={t.sections.legacy.title} sub={t.sections.legacy.sub} icon={Sparkles} tone="alt">
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {t.sections.legacy.points.map((p: any, i: number) => (
          <div key={i} className="glass rounded-xl p-8 hover:shadow-glow transition-all hover:-translate-y-1">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold to-emerald grid place-items-center text-background mb-4 shadow-gold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className={`font-display text-xl text-gold mb-3 ${lang === "bn" ? "bangla" : ""}`}>{p.t}</h3>
            <p className={`text-sm md:text-base text-muted-foreground leading-relaxed ${lang === "bn" ? "bangla" : ""}`}>{p.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-16 max-w-3xl mx-auto text-center glass-strong rounded-2xl p-10">
        <div className="text-5xl md:text-6xl font-arabic text-gradient-gold mb-4" style={{ fontFamily: "Amiri, serif" }}>
          اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ
        </div>
        <p className={`text-muted-foreground italic ${lang === "bn" ? "bangla" : ""}`}>{useT().footer}</p>
      </div>
    </Section>
  );
}

/* ─────────── Extras ─────────── */
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setP(Math.min(1, Math.max(0, scrolled)));
    };
    window.addEventListener("scroll", on, { passive: true });
    on();
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed top-16 left-0 right-0 z-40 h-0.5 bg-transparent pointer-events-none">
      <div className="h-full bg-gradient-to-r from-gold via-emerald to-gold transition-[width]" style={{ width: `${p * 100}%` }} />
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-br from-gold to-emerald grid place-items-center text-background shadow-gold hover:scale-110 transition-transform animate-fade-in"
      aria-label="Back to top">
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

function FloatingDeco() {
  return (
    <>
      <div className="fixed top-1/4 -left-16 w-64 h-64 text-gold/[0.04] pointer-events-none animate-float-slow z-0">
        <StarPattern className="w-full h-full" />
      </div>
      <div className="fixed bottom-1/4 -right-16 w-72 h-72 text-emerald/[0.05] pointer-events-none animate-float-slow z-0" style={{ animationDelay: "5s" }}>
        <StarPattern className="w-full h-full" />
      </div>
    </>
  );
}

/* ─────────── Root Index ─────────── */
function Index() {
  const [q, setQ] = useState("");
  const { lang } = useLang();
  const t = useT();

  // Simple client-side search: filter which nav items match
  const searchMatches = useMemo(() => {
    if (!q.trim()) return null;
    const needle = q.toLowerCase();
    const all = translations[lang];
    const res: { id: string; title: string }[] = [];
    NAV_KEYS.forEach((k) => {
      const label = all.nav[k].toLowerCase();
      if (label.includes(needle)) res.push({ id: NAV_ID[k], title: all.nav[k] });
    });
    return res;
  }, [q, lang]);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <FloatingDeco />
      <Navbar onSearch={setQ} />
      <ScrollProgress />

      {searchMatches && (
        <div className="fixed top-28 left-1/2 -translate-x-1/2 z-40 glass-strong rounded-xl p-3 min-w-[280px] max-w-md animate-fade-in">
          {searchMatches.length === 0 ? (
            <p className={`text-sm text-muted-foreground text-center py-2 ${lang === "bn" ? "bangla" : ""}`}>
              {lang === "en" ? "No matches" : "কিছু পাওয়া যায়নি"}
            </p>
          ) : (
            <div className="space-y-1">
              {searchMatches.map((m) => (
                <a key={m.id} href={`#${m.id}`} onClick={() => setQ("")}
                  className={`block px-3 py-2 rounded-md hover:bg-white/5 text-sm text-gold ${lang === "bn" ? "bangla" : ""}`}>
                  {m.title}
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <main>
        <Hero />
        <EarlyLife />
        <Nabuwat />
        <Wahi />
        <Makkah />
        <Miraj />
        <Hijrah />
        <Madinah />
        <Battles />
        <Family />
        <Physical />
        <Teachings />
        <Farewell />
        <Timeline />
        <Legacy />
      </main>

      <footer className="relative py-10 border-t border-gold/20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-2xl font-arabic text-gradient-gold mb-2" style={{ fontFamily: "Amiri, serif" }}>ﷺ</div>
          <p className={`text-xs text-muted-foreground ${lang === "bn" ? "bangla" : ""}`}>{t.footer}</p>
          <p className="text-[10px] text-muted-foreground/60 mt-4 tracking-widest uppercase">© Seerah Museum</p>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}

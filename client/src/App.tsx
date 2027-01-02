import { useEffect, useRef, useState, type FormEvent } from "react";
import { Gallery } from "./Gallery";
import {
  about,
  contact,
  directors,
  films,
  gallery,
  hero,
  house,
  type Film,
} from "./content";

type Route =
  | { page: "home" }
  | { page: "films" }
  | { page: "film"; slug: string }
  | { page: "directors" }
  | { page: "about" }
  | { page: "contact" };

function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, "") || "/";
  if (path === "/films") return { page: "films" };
  const filmMatch = path.match(/^\/films\/([\w-]+)$/);
  if (filmMatch?.[1]) return { page: "film", slug: filmMatch[1] };
  if (path === "/directors") return { page: "directors" };
  if (path === "/about") return { page: "about" };
  if (path === "/contact") return { page: "contact" };
  return { page: "home" };
}

function go(path: string) {
  window.location.hash = path;
}

const PAGE_TITLES: Record<Route["page"], string> = {
  home: "Meghauli Films",
  films: "Films — Meghauli Films",
  film: "Meghauli Films",
  directors: "The Directors — Meghauli Films",
  about: "About — Meghauli Films",
  contact: "Contact — Meghauli Films",
};

export function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  // Browser tab / bookmark title follows the page (film pages use the title).
  useEffect(() => {
    document.title =
      route.page === "film"
        ? `${films.find((f) => f.slug === route.slug)?.title ?? "Films"} — Meghauli Films`
        : PAGE_TITLES[route.page];
  }, [route]);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <Nav currentPage={route.page} />
      <main key={route.page + (route.page === "film" ? route.slug : "")}>
        {route.page === "home" && <Home />}
        {route.page === "films" && <FilmsPage />}
        {route.page === "film" && <FilmPage slug={route.slug} />}
        {route.page === "directors" && <DirectorsPage />}
        {route.page === "about" && <AboutPage />}
        {route.page === "contact" && <ContactPage />}
      </main>
      <Footer />
    </div>
  );
}

/* ---------------------------------- Nav ---------------------------------- */

const NAV_ITEMS: { label: string; path: string; page: Route["page"] }[] = [
  { label: "Films", path: "/films", page: "films" },
  { label: "Directors", path: "/directors", page: "directors" },
  { label: "About", path: "/about", page: "about" },
  { label: "Contact", path: "/contact", page: "contact" },
];

function Nav({ currentPage }: { currentPage: Route["page"] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-x-6 px-4 pt-safe min-[380px]:px-5 sm:flex-nowrap sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => go("/")}
          aria-label={`${house.name} — home`}
          className="min-h-11 shrink-0 py-3 text-left text-base font-black tracking-tight uppercase min-[380px]:text-lg"
        >
          Meghauli<span className="text-[var(--accent)]">.</span> Films
        </button>
        <nav aria-label="Primary" className="-mx-2 flex flex-wrap items-center gap-x-0.5 sm:mx-0 sm:gap-x-2 lg:gap-x-4">
          {NAV_ITEMS.map((item) => {
            const isCurrent =
              item.page === currentPage || (item.page === "films" && currentPage === "film");
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                aria-current={isCurrent ? "page" : undefined}
                className={`min-h-11 px-2 py-2 text-[13px] underline-offset-4 min-[380px]:text-sm sm:px-2.5 sm:text-[15px] ${
                  isCurrent
                    ? "font-semibold text-[var(--accent)] underline decoration-[var(--accent)] decoration-2"
                    : "hover:text-[var(--accent)] hover:underline hover:decoration-[var(--accent)] hover:decoration-2"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

/* --------------------------------- Pieces --------------------------------- */

function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[80rem] px-4 min-[380px]:px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs text-[var(--dim)]">{children}</p>;
}

function TextLink({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex min-h-11 items-center py-1 font-medium underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[var(--accent)]"
    >
      {children}
    </button>
  );
}

/** Fades a block up the first time it scrolls into view. */
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const TICKER_ITEMS = [
  "Zero Degree — Magh 15, 2083",
  "जिरो डिग्री",
  "“Yo rune film hoina”",
  "Behuli from Meghauli — now on YouTube",
  "बेहुली फ्रम मेघौली",
  "In cinemas 29 January 2027",
  "Sajan Kafle & Aakash Baral",
];

/** Cinema-lobby ticker strip. Decorative repetition; the facts live in the page. */
function Ticker() {
  const row = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker overflow-hidden border-y-2 border-[var(--text)] bg-[var(--accent)] py-2.5 text-[var(--on-accent)]" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center whitespace-nowrap">
                <span className="px-4 text-[13px] font-bold tracking-wide uppercase sm:px-5 sm:text-sm">{item}</span>
                <span className="text-base leading-none">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const RELEASE_AT = new Date("2027-01-29T00:00:00+05:45").getTime();

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, RELEASE_AT - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
    released: diff === 0,
  };
}

/** Tear-off ticket stub counting down to Zero Degree's release. */
function CountdownTicket({ dark = false }: { dark?: boolean }) {
  const { days, hours, minutes, seconds, released } = useCountdown();
  const units: { value: number; label: string }[] = [
    { value: days, label: "days" },
    { value: hours, label: "hrs" },
    { value: minutes, label: "min" },
    { value: seconds, label: "sec" },
  ];
  return (
    <div
      className={`relative overflow-hidden ${dark ? "bg-[var(--ink-text)] text-[var(--ink)]" : "bg-[var(--text)] text-[var(--bg)]"}`}
      role="timer"
      aria-label={
        released
          ? "Zero Degree is in cinemas now"
          : `Zero Degree opens in ${days} days, ${hours} hours and ${minutes} minutes`
      }
    >
      <div className="flex items-stretch">
        <div className="min-w-0 flex-1 px-4 py-4 min-[420px]:px-5 sm:px-7 sm:py-5">
          <p className="font-mono text-[11px] font-semibold tracking-[0.1em] uppercase opacity-70 sm:tracking-[0.18em]">
            {released ? "Now showing" : "Opens in"} · Magh 15, 2083
          </p>
          {released ? (
            <p className="mt-1 text-[clamp(1.6rem,8vw,2.5rem)] font-black tracking-tight uppercase">In cinemas now</p>
          ) : (
            <div className="mt-1 flex items-baseline gap-1.5 min-[420px]:gap-3 sm:gap-5" aria-hidden="true">
              {units.map((unit, i) => (
                <span key={unit.label} className="flex items-baseline gap-1.5 min-[420px]:gap-3 sm:gap-5">
                  {i > 0 && <span className="text-xl font-black opacity-40 sm:text-2xl">:</span>}
                  <span className="text-center">
                    <span className="block text-[clamp(1.8rem,9vw,3.25rem)] leading-none font-black tabular-nums tracking-tight">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] tracking-[0.1em] uppercase opacity-70 sm:tracking-[0.18em]">
                      {unit.label}
                    </span>
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="relative hidden w-24 shrink-0 items-center justify-center sm:flex" aria-hidden="true">
          <div className="ticket-tear absolute top-3 bottom-3 left-0 w-[1.5px] rotate-0 bg-none [background-image:linear-gradient(to_bottom,currentColor_55%,transparent_45%)] [background-repeat:repeat-y] [background-size:1.5px_10px]" />
          <p className="absolute top-1/2 left-1/2 w-max -translate-x-1/2 -translate-y-1/2 rotate-90 font-mono text-[9px] font-semibold tracking-[0.1em] whitespace-nowrap uppercase">
            Admit one · जिरो डिग्री
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- Home ---------------------------------- */

function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFilm = films[activeIndex] ?? films[0];
  if (!activeFilm) return null;
  const isZero = activeFilm.slug === "zero-degree";
  const behuliFrame = gallery.find((f) => f.caption.includes("Meena (still)"));
  const frameImage = isZero ? hero.image : (behuliFrame?.image ?? activeFilm.image);
  const frameAlt = isZero ? hero.alt : (behuliFrame?.alt ?? activeFilm.imageAlt);
  const frameCaption = isZero
    ? hero.caption
    : "Swastima Khadka as Meena in Behuli from Meghauli (2024) — now streaming free on YouTube.";

  return (
    <>
      {/* Opening statement, set like a newspaper front page: nameplate,
          dateline strip, red rules, and the introduction in columns
          with a drop cap. */}
      <Wrap className="pt-8 sm:pt-10 lg:pt-12">
        <div className="rise">
          {/* Dateline strip */}
          <div className="flex items-center justify-between gap-4 border-y border-[var(--text)]/70 py-2 font-mono text-[10px] font-medium tracking-[0.14em] uppercase min-[420px]:text-[11px] sm:tracking-[0.18em]">
            <span>Nepali feature films</span>
            <span className="hidden text-[var(--accent)] md:inline">Two films · One banner</span>
            <span className="text-right">
              <span className="hidden min-[520px]:inline">Behuli 2024 — </span>
              Zero Degree 2027
            </span>
          </div>

          {/* Nameplate */}
          <div className="pt-6 text-center sm:pt-8">
            <h1
              lang="ne"
              className="text-[clamp(2.15rem,9vw,5.25rem)] leading-[1.05] font-black tracking-tight"
            >
              मेघौली <span className="text-[var(--accent)]">फिल्म्स</span>
            </h1>
            <p className="mt-2 font-serif text-[clamp(1rem,3.4vw,1.6rem)] font-bold tracking-[0.34em] uppercase [text-indent:0.34em]">
              Meghauli Films
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-[var(--dim)] uppercase">
              A Nepali production banner
            </p>
          </div>

          {/* Thick black rule, red rule, thin rule — the front-page divide */}
          <div className="mt-6 border-t-[6px] border-[var(--text)] sm:mt-8" aria-hidden="true" />
          <div className="mt-[3px] h-[3px] bg-[var(--accent)]" aria-hidden="true" />
          <div className="mt-[3px] border-t border-[var(--text)]/70" aria-hidden="true" />
        </div>

        <div className="rise pt-7 sm:pt-8" style={{ animationDelay: "160ms" }}>
          <div>
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
              <span className="h-2 w-2 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
              Written &amp; directed by Sajan Kafle &amp; Aakash Baral
            </p>
            <div className="mt-4 text-[1.02rem] leading-[1.72] text-justify text-[var(--text)]/85 hyphens-auto sm:columns-2 sm:gap-8 sm:[column-rule:1px_solid_var(--border)] lg:columns-3 lg:gap-10">
              <p>
                <span
                  className="float-left mt-[0.06em] mr-2.5 font-serif text-[3.6em] leading-[0.78] font-extrabold text-[var(--accent)]"
                  aria-hidden="true"
                >
                  M
                </span>
                <span className="sr-only">M</span>eghauli Films is the
                production banner of writer-directors Sajan Kafle and Aakash
                Baral. Their first feature,{" "}
                <em className="font-serif text-[1.08em]">Behuli from Meghauli</em>,
                was released in 2024; their second,{" "}
                <em className="font-serif text-[1.08em]">Zero Degree</em>, opens
                in cinemas on 29 January 2027.
              </p>
              <p className="mt-4">
                The two first met in 2014 at an animation institute in
                Kathmandu, wanting to make a film quickly. It took them ten
                years — and both films since have stayed close to home: an
                ordinary Nepali family, a pressure everyone recognises, and
                comedy that comes from the situation itself.
              </p>
            </div>
          </div>
        </div>

        {/* Contents index, the way a paper lists what's inside */}
        <nav
          aria-label="The films"
          className="rise mt-8 border-y-2 border-[var(--text)] sm:mt-10"
          style={{ animationDelay: "220ms" }}
        >
          <div className="grid sm:grid-cols-2">
            {[...films].reverse().map((film, i) => (
              <button
                key={film.slug}
                type="button"
                onClick={() => go(`/films/${film.slug}`)}
                aria-label={`About ${film.title}`}
                className={`group flex min-h-14 items-baseline gap-3 px-1 py-3 text-left sm:px-4 ${
                  i === 0
                    ? "border-b border-[var(--border)] sm:border-r sm:border-b-0"
                    : ""
                }`}
              >
                <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-lg leading-tight font-bold break-words group-hover:text-[var(--accent)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4">
                    {film.title}
                    <span className="ml-2 align-middle font-sans text-[13px] font-medium text-[var(--dim)]">
                      {film.nepaliTitle}
                    </span>
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] tracking-[0.08em] text-[var(--dim)] uppercase">
                    {film.slug === "zero-degree"
                      ? "In cinemas 29 Jan 2027 · Magh 15, 2083"
                      : "Released 2024 · Now on YouTube"}
                  </span>
                </span>
                <span
                  className="ml-auto shrink-0 font-bold text-[var(--accent)] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </button>
            ))}
          </div>
        </nav>
      </Wrap>

      <Wrap className="mt-9 sm:mt-12">
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="group" aria-label="Choose a film to feature">
          {films.map((film, i) => (
            <button
              key={film.slug}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-pressed={i === activeIndex}
              className={`min-h-16 border-2 px-3 py-3 text-left transition-colors sm:px-4 ${
                i === activeIndex
                  ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                  : "border-[var(--border)] bg-transparent hover:border-[var(--text)]"
              }`}
            >
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase opacity-70">
                {String(i + 1).padStart(2, "0")} · {film.slug === "zero-degree" ? "Coming soon" : "Watch now"}
              </span>
              <span className="block text-[15px] leading-tight font-bold break-words sm:text-base">{film.title}</span>
            </button>
          ))}
        </div>

        <figure className="mt-4">
          <div className="flex bg-[var(--ink)] p-0 shadow-[0_18px_44px_rgb(26_23_18/0.28)]">
            <div className="film-edge w-4 shrink-0 min-[420px]:w-5 sm:w-7" aria-hidden="true" />
            <div className="relative min-w-0 flex-1 overflow-hidden">
              {/* Zero Degree shows its official horizontal teaser poster
                  whole in a 16:9 frame, like a cinema hoarding; Behuli
                  fills the same landscape frame with a still and carries
                  the title overlay. */}
              <img
                key={activeFilm.slug}
                src={frameImage}
                alt={frameAlt}
                fetchPriority="high"
                decoding="async"
                className={
                  isZero
                    ? "frame-in aspect-[16/9] w-full object-cover"
                    : "frame-in aspect-[4/3] w-full object-cover min-[520px]:aspect-[16/9]"
                }
              />
              {!isZero && (
                <>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 pt-14 text-white sm:p-7 sm:pt-20">
                    <p className="font-mono text-[12px] tracking-[0.18em] uppercase opacity-85">
                      {activeFilm.nepaliTitle} · {activeFilm.format}
                    </p>
                    <p className="mt-1 text-[clamp(1.65rem,8vw,3.25rem)] leading-[0.98] font-black tracking-tight uppercase">
                      {activeFilm.title}
                    </p>
                    <p className="mt-1.5 font-mono text-[13px]">{activeFilm.status}</p>
                  </div>
                  <span className="stamp absolute top-3 right-3 bg-[var(--bg)]/90 text-[var(--accent)] sm:top-6 sm:right-6">
                    Now on YouTube
                  </span>
                </>
              )}
            </div>
            <div className="film-edge w-4 shrink-0 min-[420px]:w-5 sm:w-7" aria-hidden="true" />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-3">
            <Caption>{frameCaption}</Caption>
            <TextLink onClick={() => go(`/films/${activeFilm.slug}`)} label={`About ${activeFilm.title}`}>
              About {activeFilm.title} →
            </TextLink>
          </figcaption>
        </figure>

        <div className="mt-7">
          <CountdownTicket />
        </div>
      </Wrap>

      <div className="mt-14 sm:mt-20">
        <Ticker />
      </div>

      {/* Films — a list, the way studios actually list them. */}
      <Wrap className="pt-16 sm:pt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-[clamp(1.7rem,7vw,2.5rem)] leading-tight font-black tracking-tight uppercase">Films</h2>
          <TextLink onClick={() => go("/films")} label="All films">
            All films
          </TextLink>
        </div>
        <p className="mt-3 max-w-xl leading-relaxed text-[var(--text)]/75">
          Two films so far. The first took a bride from Meghauli to cinemas
          across Nepal; the second carries a deep freezer up a hill in Kaski.
        </p>
        <div className="mt-8 border-t-2 border-[var(--text)]">
          {films.map((film, i) => (
            <Reveal key={film.slug} delay={i * 90}>
              <FilmRow film={film} index={i} />
            </Reveal>
          ))}
        </div>
      </Wrap>

      {/* About teaser */}
      <Wrap className="pt-16 sm:pt-24">
        <div className="grid items-start gap-10 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <h2 className="text-[clamp(1.7rem,7vw,2.5rem)] leading-tight font-bold tracking-tight">
              {about.heading} {about.headingRest}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed sm:text-lg text-[var(--text)]/80">
              {about.paragraphs[0]}
            </p>
            <p className="mt-6">
              <TextLink onClick={() => go("/about")} label="More about the house">
                More about us
              </TextLink>
            </p>
          </div>
          <figure className="print tape -rotate-1 sm:col-span-5 sm:col-start-8 sm:mt-6">
            <img
              src={about.image}
              alt={about.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="pt-2.5">
              <Caption>{about.imageCaption}</Caption>
            </figcaption>
          </figure>
        </div>
      </Wrap>

      {/* The directors — their story, briefly. */}
      <Wrap className="pt-16 sm:pt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-[clamp(1.7rem,7vw,2.5rem)] leading-tight font-black tracking-tight uppercase">The directors</h2>
          <TextLink onClick={() => go("/directors")} label="The full story of both directors">
            Their story in full
          </TextLink>
        </div>
        <p className="mt-3 max-w-xl leading-relaxed text-[var(--text)]/75">
          Sajan Kafle and Aakash Baral met in 2014 at an animation institute
          in Kathmandu, both wanting to make a film quickly. It took ten
          years — writing for other directors, a shelved first draft, and
          four drafts in a Baneshwor hostel — before{" "}
          <em>Behuli from Meghauli</em>.
        </p>
        <div className="mt-8 grid gap-10 border-t-2 border-[var(--text)] pt-8 sm:grid-cols-2 sm:gap-12">
          {directors.people.map((person) => (
            <div key={person.name}>
              <h3 className="text-2xl font-bold tracking-tight">{person.name}</h3>
              <p className="mt-1 font-mono text-[13px] text-[var(--dim)]">
                {person.nepaliName} · {person.origin}
              </p>
              <p className="mt-3 leading-relaxed text-[var(--text)]/80">
                {person.paragraphs[0]}
              </p>
              <figure className="mt-6">
                <img
                  src={person.image}
                  alt={person.imageAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top grayscale-[35%] transition duration-500 hover:rotate-0 hover:grayscale-0 sm:max-w-[420px]"
                />
                <figcaption className="mt-2.5">
                  <Caption>{person.imageCaption}</Caption>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </Wrap>

      {/* Behind the scenes — little photos constantly sliding past,
          like two strips of film running in opposite directions. */}
      <Wrap className="pt-16 sm:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-[clamp(1.7rem,7vw,2.5rem)] leading-tight font-black tracking-tight uppercase">Posters, stills &amp; set</h2>
          <p className="font-mono text-[13px] text-[var(--dim)]">Always sliding · touch to pause · tap one to see it big</p>
        </div>
        <p className="mt-3 max-w-xl leading-relaxed text-[var(--text)]/75">
          Every poster both films have had, stills from the screen, and the
          cast and crew on set — a tractor in Meghauli, a horse and a deep
          freezer in Kaski.
        </p>
      </Wrap>
      <div className="pb-20 sm:pb-28">
        <Gallery />
      </div>

      {/* Contact band */}
      <section className="bg-[var(--ink)] text-[var(--ink-text)]">
        <Wrap className="py-14 sm:py-20">
          <p className="font-mono text-[13px] tracking-[0.18em] text-[var(--ink-dim)] uppercase">
            जिरो डिग्री · A dark comedy
          </p>
          <h2 className="mt-3 max-w-3xl text-[clamp(2rem,9vw,3.75rem)] leading-[0.98] font-black tracking-tight uppercase">
            Zero Degree. <span className="text-[var(--accent)]">Magh 15.</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg text-[var(--ink-text)]/75">
            Bijay Baral, Sanisha Bhattarai and Rajan Bhusal in a dark comedy
            about a village, a freezer, and the children who haven't come
            home yet. In cinemas 29 January 2027 — “yo rune film hoina.”
          </p>
          <div className="mt-8 max-w-2xl">
            <CountdownTicket dark />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => go("/films/zero-degree")}
              className="inline-flex min-h-12 w-full items-center justify-center px-7 py-3.5 text-center font-semibold bg-[var(--accent)] text-[var(--on-accent)] hover:opacity-85 min-[480px]:w-auto"
            >
              About the film
            </button>
            <a
              href="https://www.youtube.com/watch?v=Mvew0m3AXzk"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center border-2 border-[var(--ink-text)]/40 px-7 py-3.5 text-center font-semibold hover:border-[var(--ink-text)] min-[480px]:w-auto"
            >
              Watch the teaser ↗
            </a>
          </div>
        </Wrap>
      </section>
    </>
  );
}

function FilmRow({ film, index }: { film: Film; index: number }) {
  const upcoming = film.slug === "zero-degree";
  return (
    <article className="border-b border-[var(--border)]">
      <button
        type="button"
        onClick={() => go(`/films/${film.slug}`)}
        aria-label={`${film.title} — ${film.format}, ${film.status}`}
        className="group grid w-full grid-cols-[92px_minmax(0,1fr)] items-center gap-4 px-0.5 py-6 text-left min-[420px]:grid-cols-[118px_minmax(0,1fr)] min-[420px]:gap-5 sm:grid-cols-[64px_220px_minmax(0,1fr)_auto] sm:gap-8 sm:py-8 lg:grid-cols-[72px_244px_minmax(0,1fr)_auto]"
      >
        <span className="hidden text-5xl font-black text-transparent transition-colors [-webkit-text-stroke:1.5px_var(--dim)] group-hover:[-webkit-text-stroke:1.5px_var(--accent)] sm:block" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className={`block shadow-[0_10px_28px_rgb(26_23_18/0.22)] transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02] ${index % 2 ? "rotate-1" : "-rotate-1"}`}>
          <span className="block overflow-hidden bg-[var(--surface)] p-1.5 pb-5">
            <img
              src={film.image}
              alt={film.imageAlt}
              loading="lazy"
              className={`w-full object-cover object-top ${upcoming ? "aspect-[4/5]" : "aspect-[3/4]"}`}
            />
          </span>
        </span>
        <span className="min-w-0">
          <span className="stamp text-[var(--accent)]">{upcoming ? "Coming soon" : "Now showing · YouTube"}</span>
          <span className="mt-3 block text-[clamp(1.45rem,6.8vw,3rem)] leading-[1.02] font-black tracking-tight break-words uppercase transition-colors group-hover:text-[var(--accent)]">
            {film.title}
          </span>
          <span className="mt-2 block font-mono text-[13px] break-words text-[var(--dim)]">
            {film.nepaliTitle} · {film.format}
          </span>
          <span className="mt-0.5 block font-mono text-[13px] font-semibold break-words text-[var(--accent)]">
            {film.status}
          </span>
          <span className="mt-3 hidden max-w-lg leading-relaxed text-[var(--text)]/70 sm:block">
            {upcoming
              ? "A deep freezer, a road that doesn't quite exist, and the children who haven't come home yet."
              : "Meena is about thirty, and everyone in Meghauli has an opinion about when she should marry."}
          </span>
        </span>
        <span className="hidden h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--text)] text-xl transition-all group-hover:translate-x-1 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--on-accent)] sm:flex" aria-hidden="true">
          →
        </span>
      </button>
    </article>
  );
}

/* ---------------------------------- Films --------------------------------- */

function FilmsPage() {
  return (
    <Wrap className="pt-10 pb-20 sm:pt-16 sm:pb-28">
      <h1 className="text-[clamp(2.75rem,12vw,4.75rem)] leading-none font-black tracking-tight uppercase">Films<span className="text-[var(--accent)]">.</span></h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg text-[var(--text)]/80">
        Everything under the banner so far — one film released, one on its
        way to cinemas.
      </p>
      <div className="mt-10 border-t-2 border-[var(--text)]">
        {films.map((film, i) => (
          <Reveal key={film.slug} delay={i * 90}>
            <FilmRow film={film} index={i} />
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-xl leading-relaxed text-[var(--text)]/75">
        <em>Behuli from Meghauli</em> is streaming free on YouTube now;{" "}
        <em>Zero Degree</em> opens in cinemas on 29 January 2027.
      </p>
    </Wrap>
  );
}

function FilmPage({ slug }: { slug: string }) {
  const film = films.find((f) => f.slug === slug) ?? films[0];
  if (!film) return null;
  const position = films.indexOf(film);
  const next = films[(position + 1) % films.length] ?? film;

  return (
    <article className="pb-20 sm:pb-28">
      <Wrap className="pt-10 sm:pt-16">
        <TextLink onClick={() => go("/films")} label="Back to all films">
          ← All films
        </TextLink>
        <h1 className="mt-8 text-[clamp(2rem,9vw,3.75rem)] leading-[0.98] font-black tracking-tight break-words uppercase">{film.title}</h1>
        <p className="mt-3 font-mono text-sm text-[var(--dim)]">
          {film.nepaliTitle} · {film.format}
        </p>
        <p className="mt-1 font-mono text-sm text-[var(--accent)]">{film.status}</p>
      </Wrap>

      <Wrap className="mt-10">
        <figure className="relative mx-auto max-w-xl">
          <div className="print tape -rotate-1">
            <img
              src={film.image}
              alt={film.imageAlt}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          {/* The Zero Degree poster already carries its Magh 15 date, so
              only Behuli gets the stamp. */}
          {film.slug !== "zero-degree" && (
            <span className="stamp absolute right-2 bottom-14 bg-[var(--bg)]/90 text-[var(--accent)] sm:-right-6">
              Dashain 2081
            </span>
          )}
          <figcaption className="mt-3">
            <Caption>{film.imageCaption}</Caption>
          </figcaption>
        </figure>
        {film.slug === "zero-degree" && (
          <div className="mx-auto mt-8 max-w-2xl">
            <CountdownTicket />
          </div>
        )}
      </Wrap>

      <Wrap className="mt-12">
        <div className="grid gap-12 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <h2 className="text-xl font-bold">About the film</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed sm:text-lg text-[var(--text)]/85">
              {film.synopsis}
            </p>
            <h2 className="mt-10 text-xl font-bold">Cast</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-[var(--text)]/85">{film.cast}</p>
            <ul className="mt-8 max-w-xl space-y-3">
              {film.facts.map((fact) => (
                <li key={fact} className="leading-relaxed text-[var(--text)]/75">
                  — {fact}
                </li>
              ))}
            </ul>
            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {film.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center py-1 font-medium underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[var(--accent)]"
                >
                  {link.label} ↗
                </a>
              ))}
            </p>
          </div>
          <div className="sm:col-span-4 sm:col-start-9">
            <h2 className="text-xl font-bold">Credits</h2>
            <dl className="mt-3 border-t-2 border-[var(--text)]">
              {film.credits.map((credit) => (
                <div
                  key={credit.role}
                  className="flex flex-col gap-0.5 border-b border-[var(--border)] py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="font-mono text-[13px] text-[var(--dim)]">{credit.role}</dt>
                  <dd className="font-medium break-words sm:text-right">{credit.name}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-[var(--dim)]">
              Credits as announced by the production and reported in the press.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-[var(--border)] pt-8">
          <p className="font-mono text-[13px] text-[var(--dim)]">The other film</p>
          <button
            type="button"
            onClick={() => go(`/films/${next.slug}`)}
            aria-label={`Next film: ${next.title}`}
            className="mt-2 text-left text-[clamp(1.6rem,7vw,2.5rem)] leading-tight font-bold tracking-tight break-words hover:text-[var(--accent)]"
          >
            {next.title} →
          </button>
        </div>
      </Wrap>
    </article>
  );
}

/* -------------------------------- Directors ------------------------------- */

function DirectorsPage() {
  return (
    <article className="pb-20 sm:pb-28">
      <Wrap className="pt-10 sm:pt-16">
        <p className="font-mono text-[13px] text-[var(--dim)]">The directors</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.1rem,9vw,3.75rem)] leading-[1.05] font-bold tracking-tight break-words">
          {directors.heading}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-[var(--text)]/85">
          {directors.intro}
        </p>
      </Wrap>

      {/* The two of them, one at a time — each with his own photograph
          below his story. */}
      <Wrap className="pt-12 sm:pt-16">
        <div className="grid gap-14 sm:grid-cols-2 sm:gap-12">
          {directors.people.map((person) => (
            <section key={person.name} aria-label={person.name}>
              <h2 className="text-[clamp(1.7rem,7vw,2.25rem)] leading-tight font-bold tracking-tight">{person.name}</h2>
              <p className="mt-1.5 font-mono text-[13px] text-[var(--dim)]">
                {person.nepaliName} · {person.origin}
              </p>
              <div className="mt-5 space-y-5">
                {person.paragraphs.map((paragraph, i) => (
                  <p key={i} className="leading-relaxed text-[var(--text)]/85">
                    {paragraph}
                  </p>
                ))}
              </div>
              <figure className="mt-8">
                <img
                  src={person.image}
                  alt={person.imageAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top grayscale-[35%] transition duration-500 hover:rotate-0 hover:grayscale-0 sm:max-w-[420px]"
                />
                <figcaption className="mt-2.5">
                  <Caption>{person.imageCaption}</Caption>
                </figcaption>
              </figure>
              <h3 className="mt-10 font-mono text-[13px] text-[var(--dim)]">Credits</h3>
              <dl className="mt-2 border-t-2 border-[var(--text)]">
                {person.credits.map((credit) => (
                  <div
                    key={`${credit.year}-${credit.title}`}
                    className="border-b border-[var(--border)] py-3"
                  >
                    <dt className="font-medium">
                      <span className="font-mono text-[13px] text-[var(--accent)]">
                        {credit.year}
                      </span>{" "}
                      {credit.title}
                    </dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-[var(--text)]/70">
                      {credit.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </Wrap>

      {/* Together — the road from 2014 to Zero Degree. */}
      <Wrap className="pt-16 sm:pt-24">
        <h2 className="text-[clamp(1.7rem,7vw,2.5rem)] leading-tight font-bold tracking-tight">How they got here</h2>
        <div className="mt-8 border-t-2 border-[var(--text)]">
          {directors.together.map((step) => (
            <div
              key={step.year}
              className="group grid gap-2 border-b border-[var(--border)] py-7 sm:grid-cols-12 sm:gap-6"
            >
              <p className="sm:col-span-3">
                <span className="stamp text-[var(--accent)] transition-transform group-hover:rotate-0">{step.year}</span>
              </p>
              <div className="sm:col-span-9">
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-[var(--text)]/80">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <blockquote className="mt-14 max-w-2xl">
          <p className="text-[clamp(1.65rem,7vw,2.5rem)] leading-[1.12] font-black tracking-tight uppercase">
            “{directors.quote.text}”
          </p>
          <cite className="mt-3 block font-mono text-[13px] text-[var(--dim)] not-italic">
            {directors.quote.attribution}
          </cite>
        </blockquote>

        <p className="mt-12 flex flex-wrap gap-x-6 gap-y-2">
          <TextLink onClick={() => go("/films")} label="See their films">
            See their films
          </TextLink>
          <TextLink onClick={() => go("/about")} label="About Meghauli Films">
            About the banner
          </TextLink>
        </p>
      </Wrap>
    </article>
  );
}

/* ---------------------------------- About --------------------------------- */

function AboutPage() {
  return (
    <article className="pb-20 sm:pb-28">
      <Wrap className="pt-10 sm:pt-16">
        <p className="font-mono text-[13px] text-[var(--dim)]">About</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.1rem,9vw,3.75rem)] leading-[1.05] font-bold tracking-tight break-words">
          {about.heading} {about.headingRest}
        </h1>
      </Wrap>

      <Wrap className="mt-10">
        <figure>
          <img
            src={about.image}
            alt={about.imageAlt}
            className="aspect-[16/10] w-full object-cover sm:aspect-[21/10]"
          />
          <figcaption className="mt-2.5">
            <Caption>{about.imageCaption}</Caption>
          </figcaption>
        </figure>
      </Wrap>

      <Wrap className="mt-12">
        <div className="max-w-2xl space-y-6">
          {about.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-lg leading-relaxed font-medium sm:text-xl"
                  : "text-base leading-relaxed sm:text-lg text-[var(--text)]/85"
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <h2 className="mt-16 text-[clamp(1.7rem,7vw,2.25rem)] leading-tight font-bold tracking-tight">What the films share</h2>
        <dl className="mt-6 border-t-2 border-[var(--text)]">
          {about.principles.map((principle) => (
            <div
              key={principle.title}
              className="grid gap-1 border-b border-[var(--border)] py-5 sm:grid-cols-12 sm:gap-6"
            >
              <dt className="text-lg font-semibold break-words sm:col-span-4 sm:text-xl">{principle.title}</dt>
              <dd className="max-w-xl leading-relaxed text-[var(--text)]/75 sm:col-span-8">
                {principle.text}
              </dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-16 text-[clamp(1.7rem,7vw,2.25rem)] leading-tight font-bold tracking-tight">The two directors</h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed sm:text-lg text-[var(--text)]/80">
          Sajan from Butwal, Aakash from Nawalparasi and Palpa — ten years
          from an animation institute in Kathmandu to a Dashain release.
        </p>
        <p className="mt-5">
          <TextLink onClick={() => go("/directors")} label="Read the story of both directors">
            Read their story
          </TextLink>
        </p>
      </Wrap>
    </article>
  );
}

/* --------------------------------- Contact -------------------------------- */

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(contact.subjects[0] ?? "Other");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const [sending, setSending] = useState(false);
  const submit = {
    isPending: sending,
    mutate: async () => {
      setSending(true);
      try {
        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
        if (!accessKey) throw new Error("Contact delivery is not configured yet.");
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            name: name.trim(),
            email: email.trim(),
            subject: `[Meghauli Films] ${subject}`,
            message: message.trim(),
            from_name: "Meghauli Films website",
          }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.success) throw new Error("That didn't send. Please try again.");
        setSent(true);
      } catch (error) {
        setErrors({ form: error instanceof Error ? error.message : "That didn't send. Please try again." });
      } finally { setSending(false); }
    },
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "We need a name to reply to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "That email address doesn't look complete.";
    if (!message.trim()) next.message = "Write us a line or two, at least.";
    setErrors(next);
    if (Object.keys(next).length === 0) submit.mutate();
  };

  const fieldClass =
    "min-h-12 w-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-base text-[var(--text)] placeholder:text-[var(--dim)]/70 focus:border-[var(--accent)] focus:outline-none";
  const labelClass = "mb-1.5 block font-medium";

  return (
    <Wrap className="pt-10 pb-20 sm:pt-16 sm:pb-28">
      <p className="font-mono text-[13px] text-[var(--dim)]">Contact</p>
      <h1 className="mt-3 text-[clamp(2.1rem,9vw,3.75rem)] leading-[1.05] font-bold tracking-tight">Write to us</h1>

      <div className="mt-10 grid gap-10 sm:grid-cols-12 sm:gap-12">
        <div className="sm:col-span-4">
          <p className="max-w-sm text-base leading-relaxed sm:text-lg text-[var(--text)]/85">{contact.intro}</p>
          <dl className="mt-8 border-t-2 border-[var(--text)]">
            {contact.details.map((detail) => (
              <div key={detail.label} className="border-b border-[var(--border)] py-4">
                <dt className="font-mono text-[13px] text-[var(--dim)]">{detail.label}</dt>
                <dd className="mt-0.5 font-medium break-words">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="sm:col-span-7 sm:col-start-6">
          {sent ? (
            <div className="border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7" role="status">
              <p className="text-2xl font-bold tracking-tight">
                Thanks, {name.trim().split(" ")[0]} — it's with us.
              </p>
              <p className="mt-3 max-w-md leading-relaxed break-words text-[var(--text)]/80">
                We'll reply to {email.trim()} directly. Nothing sent here
                goes unread.
              </p>
              <p className="mt-6">
                <TextLink onClick={() => go("/films")} label="Browse the films">
                  Meanwhile, the films
                </TextLink>
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-6">
              <div>
                <label htmlFor="enquiry-name" className={labelClass}>
                  Your name
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  autoComplete="name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                  className={fieldClass}
                />
                {errors.name && (
                  <p id="enquiry-name-error" role="alert" className="mt-1.5 text-sm text-[var(--accent)]">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="enquiry-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "enquiry-email-error" : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p id="enquiry-email-error" role="alert" className="mt-1.5 text-sm text-[var(--accent)]">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="enquiry-subject" className={labelClass}>
                  What's it about?
                </label>
                <select
                  id="enquiry-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={fieldClass}
                >
                  {contact.subjects.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="enquiry-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what it's about…"
                  rows={7}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "enquiry-message-error" : undefined}
                  className={`${fieldClass} resize-y leading-relaxed`}
                />
                {errors.message && (
                  <p id="enquiry-message-error" role="alert" className="mt-1.5 text-sm text-[var(--accent)]">
                    {errors.message}
                  </p>
                )}
              </div>
              {errors.form && (
                <p className="text-sm text-[var(--accent)]" role="alert">
                  {errors.form}
                </p>
              )}
              <button
                type="submit"
                disabled={submit.isPending}
                className="min-h-12 w-full bg-[var(--text)] px-8 py-3.5 font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] disabled:opacity-40 sm:w-auto"
              >
                {submit.isPending ? "Sending…" : "Send"}
              </button>
            </form>
          )}
        </div>
      </div>
    </Wrap>
  );
}

/* ---------------------------------- Footer --------------------------------- */

function Footer() {
  return (
    <footer className="overflow-hidden bg-[var(--ink)] text-[var(--ink-text)]">
      <Wrap className="pt-12">
        <p className="outline-type text-[clamp(1.9rem,9.3vw,7rem)] leading-[0.85] font-black tracking-tight whitespace-nowrap uppercase select-none" aria-hidden="true">
          Meghauli Films
        </p>
      </Wrap>
      <Wrap className="py-10">
        <div>
          <p className="text-xl font-bold tracking-tight">{house.name}</p>
          <p className="mt-1.5 font-mono text-[13px] text-[var(--ink-dim)]">{house.nameNote}</p>
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-[var(--ink-dim)]">
          Meghauli Films · Behuli from Meghauli (2024) · Zero Degree (2027).
          Posters and stills © their respective productions.
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-dim)]">
          This is an unofficial, fan-made website. It is not affiliated with
          or endorsed by Meghauli Films.
        </p>
        <p className="mt-4 font-mono text-xs text-[var(--ink-dim)]">
          © {new Date().getFullYear()} {house.name}
        </p>
      </Wrap>
    </footer>
  );
}

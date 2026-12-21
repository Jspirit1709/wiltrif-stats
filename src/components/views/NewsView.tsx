import React from "react";
import { ExternalLink } from "lucide-react";
import { tl, tk, currentLang, type Lang } from "../../i18n";
import { IS_WEB } from "../../platform";
import { RosterMoves } from "../hub/RosterMoves";

interface NewsViewProps {
  onOpenUrl: (url: string) => void;
}

interface Source {
  name: string;
  url: string;
  /** English (translated with tl) for the main list; written in the language itself for the local lists */
  blurb: string;
}

/** Riot's official esports news in each app language (there is no Simplified Chinese edition; LPL's site is below). */
const RIOT_NEWS: Partial<Record<Lang, string>> = {
  es: "es-MX",
};

/** Outlets we link to. Descriptions are general; Wiltrif does not scrape or republish their articles. */
const SOURCES: Source[] = [
  {
    name: "Riot LoL Esports",
    url: "https://lolesports.com/en-US/news",
    blurb: tk(
      "Official announcements, tournament formats, rulebook changes and schedules.",
    ),
  },
  {
    name: "Sheep Esports",
    url: "https://www.sheepesports.com",
    blurb: tk("Roster moves, transfer news and industry reporting."),
  },
  {
    name: "Inven Global",
    url: "https://www.invenglobal.com/esports",
    blurb: tk(
      "LCK coverage, interviews and Korean scene reporting in English.",
    ),
  },
  {
    name: "Dot Esports",
    url: "https://dotesports.com/league-of-legends",
    blurb: tk("Match recaps, patch and meta coverage."),
  },
  {
    name: "Dexerto",
    url: "https://www.dexerto.com/league-of-legends/",
    blurb: tk(
      "Fast League of Legends news, from roster rumors to big results.",
    ),
  },
  {
    name: "ONE Esports",
    url: "https://www.oneesports.gg/category/league-of-legends/",
    blurb: tk("League of Legends esports news and features from every region."),
  },
  {
    name: "Leaguepedia",
    url: "https://lol.fandom.com/wiki/League_of_Legends_Esports_Wiki",
    blurb: tk(
      "The esports wiki: rosters, transfers, results and every tournament.",
    ),
  },
];

/**
 * Outlets in the app's language, shown first when it's picked (names and descriptions in that language, so they
 * aren't translation keys). Every link checked on 2026-10-16.
 */
const LOCAL: Partial<Record<Lang, Source[]>> = {
  es: [
    {
      name: "Sheep Esports en español",
      url: "https://www.sheepesports.com/es",
      blurb: "Fichajes, rumores y noticias de la escena, en español.",
    },
    {
      name: "Dexerto en español",
      url: "https://www.dexerto.es/league-of-legends/",
      blurb: "Noticias de League of Legends y sus competiciones.",
    },
    {
      name: "MARCA eSports",
      url: "https://www.marca.com/videojuegos/esports.html",
      blurb: "Noticias de esports del diario deportivo MARCA.",
    },
  ],
};

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

const Card: React.FC<{
  s: Source;
  text: string;
  onOpenUrl: (url: string) => void;
}> = ({ s, text, onOpenUrl }) => (
  <a
    href={s.url}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => {
      if (IS_WEB && (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0)) return;
      e.preventDefault();
      onOpenUrl(s.url);
    }}
    className="block text-left bg-rw-panel border border-rw-border hover:border-rw-accent p-4 rounded-lg transition-all group"
  >
    <div className="flex items-center justify-between gap-2 mb-1.5">
      <span className="text-sm font-bold text-rw-text group-hover:text-rw-accent transition-colors">
        {s.name}
      </span>
      <span className="inline-flex items-center gap-1.5 shrink-0">
        <span className="text-[10px] font-mono text-rw-muted">{hostOf(s.url)}</span>
        <ExternalLink className="w-3.5 h-3.5 text-rw-teal shrink-0" />
      </span>
    </div>
    <p className="text-xs text-rw-muted leading-relaxed">{text}</p>
  </a>
);

export const NewsView: React.FC<NewsViewProps> = ({ onOpenUrl }) => {
  const lang = currentLang();
  const local = LOCAL[lang] || [];
  const riot = RIOT_NEWS[lang];
  // Riot's own news comes in the reader's language where it exists
  const main = SOURCES.map((s, i) =>
    i === 0 && riot ? { ...s, url: `https://lolesports.com/${riot}/news` } : s,
  );
  return (
    <div className="p-4 space-y-4 page-5xl rw-capped overflow-y-auto h-full select-none">
      <RosterMoves />
      <div className="pb-1 border-b border-rw-border">
        <h2 className="text-xs font-semibold text-rw-text uppercase tracking-wider flex items-center gap-1.5">
          {tl("News Sources")}
        </h2>
        <div className="text-[11px] text-rw-muted mt-0.5">
          {tl(
            "Links to LoL Esports outlets. Wiltrif does not show live headlines here.",
          )}
        </div>
      </div>

      {local.length > 0 && (
        <>
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-rw-muted">
            {tl("In your language")}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 3xl:grid-cols-3">
            {local.map((s) => (
              <Card key={s.name} s={s} text={s.blurb} onOpenUrl={onOpenUrl} />
            ))}
          </div>
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-rw-muted pt-1">
            {tl("International")}
          </h3>
        </>
      )}
      <div className="grid gap-3 sm:grid-cols-2 3xl:grid-cols-3">
        {main.map((s) => (
          <Card key={s.name} s={s} text={tl(s.blurb)} onOpenUrl={onOpenUrl} />
        ))}
      </div>

      {/* fan-made tools worth knowing, with credit to the people behind them */}
      <div className="pt-2 border-t border-rw-border space-y-3">
        <div>
          <h2 className="text-xs font-semibold text-rw-text uppercase tracking-wider flex items-center gap-1.5">
            {tl("Community picks")}
          </h2>
          <div className="text-[11px] text-rw-muted mt-0.5">{tl("Fan-made projects we love. Not ours: all credit to their makers.")}</div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 3xl:grid-cols-3">
          <Card
            s={{ name: "NerdFinder", url: "https://nerdfinder.gg/", blurb: "" }}
            text={tl(
              "Search Riot's LoL Esports event photos by who's in them: any player, any team, two players in the same shot. Made by Alessandra Ogawa, Gabriela Albuquerque and Pedro Fracassi, starting as a computer-vision class project at Insper. Photos belong to Riot Games.",
            )}
            onOpenUrl={onOpenUrl}
          />
        </div>
      </div>
    </div>
  );
};

/** About Wiltrif: what it is, what it promises, and where the data comes from. */
import React from "react";
import { tl, tk } from "../../i18n";
import { card, HubLink, Section, usePageTitle } from "./ui";

const LINKS: [string, string][] = [
  ["https://github.com/Jspirit1709/wiltrif-stats", tk("GitHub")],
  ["https://www.twitch.tv/LoLWorldChampionship", tk("24/7 stream on Twitch")],
  ["https://www.youtube.com/@LoLWorldChampionships", tk("YouTube")],
  ["https://x.com/LoLWorldChamp", tk("X (Twitter)")],
];

export const AboutMePage: React.FC<{ onOpenUrl?: (url: string) => void }> = ({ onOpenUrl }) => {
  usePageTitle(tl("About Wiltrif"));
  // the desktop app opens links in the browser
  const ext = (url: string) => ({
    href: url,
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: (e: React.MouseEvent) => {
      if (onOpenUrl) {
        e.preventDefault();
        onOpenUrl(url);
      }
    },
  });
  const link = "text-rw-accent hover:underline font-semibold";
  return (
    <div className="space-y-3 text-xs leading-relaxed">
      <div className={card}>
        <div className="space-y-2">
          <h1 className="text-lg font-bold text-rw-text">{tl("About Wiltrif")}</h1>
          <p className="text-rw-sub">
            {tl(
              "Wiltrif is a free, fast companion for pro League of Legends: live scores, schedules, standings, stats, match prep and draft tools for analysts, casters, coaches and fans.",
            )}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {LINKS.map(([url, label]) => (
              <a
                key={url}
                {...ext(url)}
                className="px-2.5 py-1 rounded-lg border border-rw-border bg-rw-bg text-rw-text hover:border-rw-accent/60 hover:text-rw-accent"
              >
                {tl(label)}
              </a>
            ))}
          </div>
        </div>
      </div>

      <Section title={tl("What it does")}>
        <p className="text-rw-sub">
          {tl(
            "Live scores and schedules for every league on Riot's esports calendar, standings and brackets, head-to-head records, a pro stats database covering every game since 2011, draft boards and tendency stats, match prep for analysts and casters, power rankings, custom alerts and spoiler-free modes for live broadcasts.",
          )}
        </p>
      </Section>

      <Section title={tl("My promises")}>
        <ul className="list-disc pl-4 space-y-1 text-rw-sub">
          <li>{tl("Free, always. No paid tiers, ever.")}</li>
          <li>{tl("No ads, and I'll never sell your data.")}</li>
          <li>{tl("No account needed. Accounts are optional, only to sync your settings between devices.")}</li>
          <li>
            {tl(
              "To see what people use, the app counts each browser once a day, with its theme and language, and how many open each team, player, tournament, league and champion page (for Most viewed on the stats home). No cookie, and nothing that says who you are.",
            )}
          </li>
          <li>{tl("Wiltrif is free for everyone.")}</li>
        </ul>
      </Section>

      <Section title={tl("How it's made")}>
        <div className="space-y-2 text-rw-sub">
          <p>
            {tl("Stats come from Leaguepedia and Oracle's Elixir, and live scores from Riot's esports schedule.")}{" "}
            {tl("Player photos come from Riot and Leaguepedia.")}{" "}
            <HubLink to={{ kind: "about" }} className={link}>
              {tl("How we count")}
            </HubLink>
          </p>
          <p>
            {tl("Wiltrif is open source under the MIT license. Bug reports and contributions are welcome on GitHub.")}
          </p>
        </div>
      </Section>
    </div>
  );
};

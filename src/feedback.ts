/** Where feedback and "wrong stat" reports go: a GitHub issue on the Wiltrif repo, with a short form filled in. */
import { tl } from "./i18n";
import { APP_VERSION } from "./version";

const ISSUES_NEW = "https://github.com/Jspirit1709/wiltrif-stats/issues/new";

const issue = (title: string, body: string): string =>
  `${ISSUES_NEW}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;

/** The stats pages' link for "Report a wrong stat", with the page it's about filled in. */
export const reportUrl = (page: string): string =>
  issue(
    "Wiltrif stats: wrong number",
    `Page: ${page}\n\nWhat looks wrong:\n\nWhat it should be (and where you saw it):\n`,
  );

/** The footer's "Feedback": ideas and fixes, as a prefilled GitHub issue. */
export const feedbackUrl = (page: string): string =>
  issue(tl("Wiltrif feedback"), [
    tl("Fill this out with anything you'd like to see added or fixed."),
    "",
    tl("What would you like added or fixed?"),
    "",
    "",
    tl("Where in Wiltrif (a page or a link)?"),
    "",
    "",
    `Wiltrif ${APP_VERSION} · ${page}`,
  ].join("\n"));

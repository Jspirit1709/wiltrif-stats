/**
 * The flag shown by the language picker. This build is Spanish-only, so there is a single flag,
 * drawn here (Windows shows flag emoji as two letters). It is 3:2 (30 x 20 units), simplified to
 * read at 18 pixels wide.
 */
import React from "react";
import type { Lang } from "../i18n";

const FLAGS: Record<Exclude<Lang, "en">, React.ReactNode> = {
  es: (
    <>
      <rect width="30" height="20" fill="#aa151b" />
      <rect y="5" width="30" height="10" fill="#f1bf00" />
    </>
  ),
};

export const Flag: React.FC<{ lang: Lang; className?: string }> = ({ lang, className }) => (
  <svg viewBox="0 0 30 20" className={className} aria-hidden="true" focusable="false">
    {FLAGS[lang]}
    <rect width="30" height="20" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" />
  </svg>
);

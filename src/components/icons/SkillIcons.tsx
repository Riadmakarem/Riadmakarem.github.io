import type { ReactElement } from "react";

/** Logos das tecnologias (viewBox 60x60). Dimensione via className. */
const icons: Record<string, ReactElement> = {
  html: (
    <>
      <path d="M10 5l5 50 15 5 15-5 5-50H10z" fill="#E44D26" />
      <path d="M30 53l12.1-3.4 4.3-48.1H30V53z" fill="#F16529" />
      <path
        d="M30 23.2h-7.7l.5 5.7H30v5.7h-6.7l.4 4.7H30v5.7l-6.1-1.7-.4-4.7h-5.7l.8 9.1 11.4 3.2V23.2z"
        fill="#EBEBEB"
      />
      <path
        d="M30 23.2v5.7h6.7l-.4 4.7H30v5.7l6.1-1.7.4-4.7h5.7l-.8 9.1-11.4 3.2V23.2z"
        fill="#fff"
      />
    </>
  ),
  css: (
    <>
      <path d="M10 5l5 50 15 5 15-5 5-50H10z" fill="#264DE4" />
      <path d="M30 53l12.1-3.4 4.3-48.1H30V53z" fill="#2965F1" />
      <path
        d="M30 23.2h-7.7l.5 5.7H30v5.7h-6.7l.4 4.7H30v5.7l-6.1-1.7-.4-4.7h-5.7l.8 9.1 11.4 3.2V23.2z"
        fill="#EBEBEB"
      />
      <path
        d="M30 23.2v5.7h6.7l-.4 4.7H30v5.7l6.1-1.7.4-4.7h5.7l-.8 9.1-11.4 3.2V23.2z"
        fill="#fff"
      />
    </>
  ),
  javascript: (
    <>
      <rect width="60" height="60" rx="10" fill="#F7DF1E" />
      <path
        d="M34.5 44.5c.8 1.3 1.8 2.3 3.7 2.3 1.6 0 2.6-.8 2.6-1.9 0-1.3-1-1.7-2.8-2.4l-.9-.4c-2.6-1.1-4.3-2.5-4.3-5.4 0-2.7 2-4.7 5.1-4.7 2.2 0 3.8.8 4.9 2.8l-2.7 1.7c-.6-1.1-1.2-1.5-2.2-1.5-.9 0-1.5.6-1.5 1.5 0 1.1.6 1.5 2.1 2.2l.9.4c3.1 1.3 4.8 2.6 4.8 5.6 0 3.2-2.5 5-5.8 5-3.2 0-5.3-1.5-6.3-3.5l2.8-1.6zm-12.2.3c.5.9 1 1.7 2.2 1.7 1.1 0 1.8-.4 1.8-2V34h3.3v10.6c0 3.4-2 5-4.8 5-2.6 0-4.1-1.3-4.9-2.9l2.4-1.4z"
        fill="#000"
      />
    </>
  ),
  python: (
    <>
      <path
        d="M30 12c-8 0-8 3.5-8 8v4h8v1H18c-4.5 0-8 2.5-8 8s3.5 8 8 8h3v-5c0-4.5 3.5-8 8-8h8c4 0 7-3.5 7-7.5v-6.5c0-4-3.5-8-8-8h-6zm-3 4c1 0 2 1 2 2s-1 2-2 2-2-1-2-2 1-2 2-2z"
        fill="#3776AB"
      />
      <path
        d="M30 48c8 0 8-3.5 8-8v-4h-8v-1h12c4.5 0 8-2.5 8-8s-3.5-8-8-8h-3v5c0 4.5-3.5 8-8 8h-8c-4 0-7 3.5-7 7.5v6.5c0 4 3.5 8 8 8h6zm3-4c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z"
        fill="#FFD43B"
      />
    </>
  ),
  flutter: (
    <>
      <path d="M15 30L30 15l15 15-7.5 7.5L30 30l-7.5 7.5L15 30z" fill="#02569B" />
      <path d="M22.5 37.5L30 30l7.5 7.5L30 45l-7.5-7.5z" fill="#0175C2" />
      <path d="M30 30l7.5 7.5L45 30l-7.5-7.5L30 30z" fill="#54C5F8" />
    </>
  ),
  dart: (
    <>
      <path
        d="M15 15l12 12-12 12 12 12h12l12-12-12-12 12-12L39 15H27L15 15z"
        fill="#0175C2"
      />
      <path d="M27 27l12-12h-12v12z" fill="#54C5F8" />
      <path d="M27 33l12 12V33H27z" fill="#01579B" />
    </>
  ),
  nodejs: (
    <>
      <path
        d="M30 8c-1.5 0-3 .4-4.2 1.2L12 17.8c-2.5 1.4-4 4-4 6.9v14.6c0 2.9 1.5 5.5 4 6.9l13.8 8.6c2.5 1.4 5.5 1.4 8 0L47.8 46.2c2.5-1.4 4-4 4-6.9V24.7c0-2.9-1.5-5.5-4-6.9L34 9.2C32.8 8.4 31.4 8 30 8z"
        fill="#339933"
      />
      <path
        d="M30 15c-8.3 0-15 6.7-15 15s6.7 15 15 15 15-6.7 15-15-6.7-15-15-15zm-2 22V23l12 7-12 7z"
        fill="#fff"
      />
    </>
  ),
};

/** Renderiza o logo da skill a partir da chave `icon` definida em skills.ts. */
export function SkillIcon({
  name,
  className = "h-12 w-12",
}: {
  name: string;
  className?: string;
}) {
  const paths = icons[name];
  if (!paths) return null;
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      {paths}
    </svg>
  );
}

"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  text: string;
  /** Velocidade de digitação em ms por caractere. */
  speed?: number;
  /** Atraso antes de começar a digitar, em ms. */
  startDelay?: number;
  className?: string;
};

/**
 * Efeito de máquina de escrever. O texto completo fica sempre disponível
 * para leitores de tela e buscadores (span sr-only), enquanto a versão
 * visível é animada. Respeita prefers-reduced-motion.
 */
export function Typewriter({
  text,
  speed = 42,
  startDelay = 400,
  className,
}: TypewriterProps) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setTyped(text);
      return;
    }

    let index = 0;
    let intervalId: ReturnType<typeof setInterval>;
    const startId = setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1;
        setTyped(text.slice(0, index));
        if (index >= text.length) clearInterval(intervalId);
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(startId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {typed}
        <span className="ml-0.5 inline-block animate-caret text-brand-2">|</span>
      </span>
    </span>
  );
}

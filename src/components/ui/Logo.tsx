import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

/** Logo da RIADCODE, compartilhada entre cabeçalho e rodapé. */
export function Logo({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <Link
      href={`/${locale}/`}
      aria-label="riadcode — home"
      className={`inline-flex items-center ${className ?? ""}`}
    >
      <Image
        src="/images/riadcode-logo.webp"
        alt="riadcode"
        width={720}
        height={204}
        priority
        className="h-10 w-auto sm:h-11"
      />
    </Link>
  );
}

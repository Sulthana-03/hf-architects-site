import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

/** The per-letter hover animation text used by every theme button. */
export function AnimatedText({ text }: { text: string }) {
  return (
    <span className="btn-animated-text" data-text={text}>
      {Array.from(text).map((char, i) => {
        const c = char === " " ? " " : char;
        return (
          <span key={i} data-text={c}>
            {c}
          </span>
        );
      })}
    </span>
  );
}

type Variant = "primary" | "secondary" | "quinary";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  label,
}: {
  href: string;
  children: string;
  variant?: Variant;
  /** Fuller accessible name when several links share the same visible text. */
  label?: string;
}) {
  return (
    <Link className={`btn-${variant}`} href={href} aria-label={label}>
      <AnimatedText text={children} />
    </Link>
  );
}

export function SubmitButton({
  children,
  ...rest
}: { children: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="submit" className="btn-secondary" {...rest}>
      <AnimatedText text={children} />
    </button>
  );
}

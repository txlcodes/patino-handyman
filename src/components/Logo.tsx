import Image from "next/image";
import { site } from "@/lib/site";

function HouseMark({ className = "h-14 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 110"
      className={className}
      role="img"
      aria-label={`${site.name} logo`}
    >
      {/* double roofline, like the real flyer icon */}
      <path
        d="M6 66 L54 16 L100 54 L146 16 L194 66"
        fill="none"
        stroke="#e8791d"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* chimney */}
      <rect x="130" y="8" width="12" height="26" fill="#e8791d" />
      {/* window */}
      <rect x="30" y="60" width="10" height="10" fill="#e8791d" />
      <rect x="44" y="60" width="10" height="10" fill="#e8791d" />
      {/* crossed hammer + wrench, centered under the peak notch */}
      <g transform="translate(100 66) rotate(45)">
        <rect x="-3" y="-22" width="6" height="34" rx="2" fill="#e8791d" />
        <rect x="-11" y="-26" width="22" height="9" rx="2" fill="#e8791d" />
      </g>
      <g transform="translate(100 66) rotate(-45)">
        <rect x="-3" y="-22" width="6" height="30" rx="2" fill="#e8791d" />
        <path d="M-9 -26 h18 v8 a9 9 0 0 1 -18 0 z" fill="#e8791d" />
      </g>
    </svg>
  );
}

export default function Logo({
  dark = false,
  className = "h-20 w-auto md:h-[6rem]",
}: {
  dark?: boolean;
  className?: string;
}) {
  if (site.logo.mode === "image") {
    return (
      <Image
        src="/images/logo.png"
        alt={`${site.name} — ${site.city}`}
        width={1440}
        height={754}
        priority
        className={`${className} rounded-lg shadow-md`}
      />
    );
  }

  if (site.logo.mode === "housemark") {
    const main = dark ? "text-linen" : "text-soot";
    const sub = dark ? "text-sand/80" : "text-bark";
    return (
      <span className="inline-flex items-center gap-3" aria-label={`${site.name} — ${site.city}`}>
        <HouseMark className={className} />
        <span className="hidden flex-col leading-none sm:flex">
          <span className={`whitespace-nowrap font-display text-xl font-bold uppercase tracking-[0.1em] ${main}`}>
            Patiño
          </span>
          <span className={`mt-1 whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${sub}`}>
            {site.logo.tagline}
          </span>
        </span>
      </span>
    );
  }

  // wordmark fallback — used when the client has no vector logo file
  const main = dark ? "text-linen" : "text-soot";
  const sub = dark ? "text-sand/80" : "text-bark";
  const rule = dark ? "bg-linen/70" : "bg-soot/70";

  const Rule = () => (
    <span className="flex w-full items-center gap-1.5" aria-hidden>
      <span className="h-1 w-1 rounded-full bg-ember" />
      <span className={`h-px flex-1 ${rule}`} />
      <span className="h-1 w-1 rounded-full bg-ember" />
    </span>
  );

  return (
    <span
      className="inline-flex w-fit flex-col items-center gap-1"
      aria-label={`${site.name} — ${site.city}`}
    >
      <Rule />
      <span
        className={`whitespace-nowrap font-display text-xl font-bold uppercase tracking-[0.18em] leading-none md:text-2xl ${main}`}
      >
        {site.name}
      </span>
      <Rule />
      <span
        className={`whitespace-nowrap text-[0.58rem] font-semibold uppercase tracking-[0.22em] ${sub}`}
      >
        {site.logo.tagline}
      </span>
    </span>
  );
}

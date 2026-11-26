import icon from "@/assets/images/logo-icon.png";

/**
 * Brend detalji Flat Burgera:
 * - Wave: talasasta linija iz njihovog logoa kao prelaz između sekcija (boja = currentColor).
 * - Ticker: traka sa njihovim sloganima, kao najava na kiosku.
 * - Sticker: okrugla nalepnica kao na njihovom omotu.
 */
export function Wave({ id, flip = false, className = "" }: { id: string; flip?: boolean; className?: string }) {
  return (
    <svg aria-hidden className={`block h-[18px] w-full md:h-[22px] ${flip ? "rotate-180" : ""} ${className}`} preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="56" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 11 Q14 0 28 11 T56 11 V22 H0 Z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

const Mark = () => (
  <span
    aria-hidden
    className="inline-block h-[0.8em] w-[1em] shrink-0 bg-current"
    style={{ WebkitMaskImage: `url(${icon.src})`, maskImage: `url(${icon.src})`, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}
  />
);

export function Ticker({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (k: number) => (
    <span key={k} aria-hidden={k > 0} className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8">
          {t}
          <Mark />
        </span>
      ))}
    </span>
  );
  return (
    <div className={`overflow-hidden whitespace-nowrap py-3.5 font-display text-[1.6rem] font-extrabold italic uppercase leading-none md:py-4 md:text-[2rem] ${className}`}>
      <div className="marquee flex w-max">{[0, 1].map(row)}</div>
    </div>
  );
}

export function Sticker({ top, bottom, className = "" }: { top: string; bottom: string; className?: string }) {
  return (
    <div aria-hidden className={`grid h-28 w-28 rotate-[-12deg] place-items-center rounded-full border-[3px] border-current text-center md:h-36 md:w-36 ${className}`}>
      <span className="font-display font-extrabold italic uppercase leading-[0.95]">
        <span className="block text-[1.05rem] md:text-[1.3rem]">{top}</span>
        <span className="block text-[1.6rem] md:text-[2.1rem]">{bottom}</span>
      </span>
    </div>
  );
}

import icon from "@/assets/images/logo-icon.png";

/**
 * Logo: originalna ikonica sa Wolt-a (kao maska, pa prati boju teksta) + natpis "FLAT BURGER".
 * shortcut: natpis je složen fontom sajta jer originalni fajl logotipa nije javno dostupan — zameniti SVG-om od vlasnika.
 */
export function Logo({ height = 40, className = "" }: { height?: number; className?: string }) {
  const iconW = Math.round((height * icon.width) / icon.height);
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} role="img" aria-label="Flat Burger">
      <span
        aria-hidden
        className="block bg-current transition-[width,height] duration-500"
        style={{
          width: iconW,
          height,
          WebkitMaskImage: `url(${icon.src})`,
          maskImage: `url(${icon.src})`,
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      />
      <span aria-hidden className="font-display font-extrabold uppercase leading-none tracking-[0.01em] transition-[font-size] duration-500" style={{ fontSize: height * 0.62 }}>
        Flat Burger
      </span>
    </span>
  );
}

import Image from "next/image";
import { business } from "@/data/business";
import { img } from "@/lib/images";
import { Button, Reveal } from "./ui";
import { h2, label, section, wrap } from "./styles";

// VERIFIKOVANO: festivali iz Instagram objava
const festivals = ["Burger Festival", "Los Silos", "FOMO"];

export function About() {
  return (
    <section id="o-nama" aria-labelledby="o-nama-naslov" className={`bg-basil text-paper ${section}`}>
      <div className={`${wrap} grid items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-24`}>
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[6px]">
          <Image src={img.smash} alt="Kuglice junećeg mesa se pritiskaju na vreloj ravnoj ploči" fill placeholder="blur" sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className={`${label} text-crust`}>{business.slogan}</p>
          <h2 id="o-nama-naslov" className={`${h2} mt-4`}>
            Tanko. Hrskavo. <span className="text-crust">Sočno.</span>
          </h2>
          <div className="mt-8 max-w-md space-y-5 text-lg leading-relaxed text-paper/85">
            <p>
              Flat Burger je street food mesto u Dečanskoj 4, u centru Beograda. Kuglice junećeg mesa pritiskamo na vrelu ravnu ploču, dok ivice ne postanu hrskave —
              pa dve tanke pljeskavice, otopljen sir i domaći sosovi.
            </p>
            <p>Burger u ruci, svet može da čeka. Navratite na kiosk ili poručite preko Wolt-a.</p>
          </div>
          <p className={`${label} mt-9 text-paper/70`}>Viđamo se i na festivalima</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {festivals.map((f) => (
              <li key={f} className="rounded-full border border-paper/30 px-4 py-1.5 font-label text-[0.8rem] font-semibold uppercase tracking-[0.1em]">
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button variant="link" href="#lokacija">
              Kako do nas
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

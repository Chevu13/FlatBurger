import Image from "next/image";
import { burgers } from "@/data/menu";
import { menuPhotos } from "@/lib/menuPhotos";
import { Button, Reveal } from "./ui";
import { accent, h2, label, wrap } from "./styles";
import { business } from "@/data/business";

/** Svi burgeri, sa fotografijama sa Wolt-a u njihovom omotu. */
export function Signature() {
  return (
    <section id="meni" aria-labelledby="burgeri-naslov" className="bg-paper pt-20 pb-14 md:pt-28 md:pb-16">
      <div className={wrap}>
        <Reveal className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 id="burgeri-naslov" className={h2}>
            Flat <span className={accent}>burgeri</span>
          </h2>
          <p className={`${label} text-muted md:pb-2`}>Svaki: 2 × 60 g junećeg mesa</p>
        </Reveal>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:grid-cols-4">
          {burgers.map((b, i) => (
            <li key={b.id}>
              <Reveal delay={i * 0.06}>
                <div className="group relative aspect-square overflow-hidden rounded-[6px] bg-[#e9e9ee]">
                  <Image
                    src={menuPhotos[b.id]}
                    alt={`${b.name} u Flat Burger omotu`}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <h3 className="mt-4 font-display text-[1.65rem] font-extrabold uppercase leading-none md:text-[1.9rem]">{b.name}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-soft md:text-[1.02rem]">{b.ingredients}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href={business.wolt.url} className="w-full sm:w-auto">
            Naruči na Wolt-u
          </Button>
          <p className="text-[0.95rem] text-muted sm:ml-4">Cene i meni sa prilogom i pićem — na Wolt-u.</p>
        </div>
      </div>
    </section>
  );
}

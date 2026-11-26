import Image from "next/image";
import { business } from "@/data/business";
import { burgers } from "@/data/menu";
import { menuPhotos } from "@/lib/menuPhotos";
import { Wave } from "./Brand";
import { Button, Reveal } from "./ui";
import { h2, label, wrap } from "./styles";

/** Sva četiri burgera na brend plavoj, sa fotografijama sa Wolt-a u njihovom omotu. */
export function Signature() {
  return (
    <section id="meni" aria-labelledby="burgeri-naslov" className="relative bg-basil text-paper">
      <Wave id="wave-burgeri-top" className="text-crust" flip />
      <div className={`${wrap} pt-16 pb-20 md:pt-20 md:pb-24`}>
        <Reveal className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 id="burgeri-naslov" className={h2}>
            Četiri flata. <span className="text-crust">Nula kompromisa.</span>
          </h2>
          <p className={`${label} text-crust md:pb-2`}>Svaki: 2 × 60 g junećeg mesa</p>
        </Reveal>

        <ul className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
          {burgers.map((b, i) => (
            <li key={b.id}>
              <Reveal delay={i * 0.06} className="group h-full overflow-hidden rounded-[10px] bg-paper text-ink transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.6deg]">
                <div className="relative aspect-square overflow-hidden bg-[#e9e9ee]">
                  <Image
                    src={menuPhotos[b.id]}
                    alt={`${b.name} u Flat Burger omotu`}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="p-4 md:p-5">
                  <h3 className="font-display text-[1.5rem] font-extrabold italic uppercase leading-none md:text-[1.85rem]">{b.name}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft md:text-[1rem]">{b.ingredients}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button variant="cheese" href={business.wolt.url} className="w-full sm:w-auto">
            Naruči na Wolt-u
          </Button>
          <p className="text-[0.95rem] text-paper/75 sm:ml-4">Cene i meni sa prilogom i Coca-Colom — na Wolt-u.</p>
        </div>
      </div>
      <Wave id="wave-burgeri-bottom" className="text-cream" />
    </section>
  );
}

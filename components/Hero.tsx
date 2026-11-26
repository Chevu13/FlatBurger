import Image from "next/image";
import { business } from "@/data/business";
import { img } from "@/lib/images";
import { Button } from "./ui";
import { label, wrap } from "./styles";

export function Hero() {
  return (
    <section id="pocetna" className="relative overflow-hidden bg-ink lg:min-h-[100svh] lg:bg-cream">
      {/* Fotografija: gornji deo ekrana na telefonu, desna polovina na desktopu */}
      <div className="hero-in absolute inset-x-0 top-0 h-[50svh] overflow-hidden lg:inset-auto lg:top-24 lg:right-10 lg:bottom-10 lg:h-auto lg:w-[48%] lg:rounded-[6px]">
        <Image src={img.hero} alt="Četiri Flat burgera u brendiranom omotu, u rukama u plavim rukavicama" fill priority placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,17,28,.45),transparent_25%,transparent_55%,#10111c_98%)] lg:hidden" />
      </div>

      <div className={`${wrap} relative z-10 flex min-h-[84svh] flex-col justify-end pt-28 pb-10 text-paper lg:min-h-[100svh] lg:justify-center lg:pb-0 lg:text-ink`}>
        <div className="hero-in hero-in-delay lg:w-[46%]">
          <p className={`${label} text-crust lg:text-basil`}>Smash burgeri · {business.street}, Beograd</p>
          <h1 className="mt-4 font-display text-[clamp(3.6rem,13vw,6.75rem)] lg:text-[clamp(4rem,7.4vw,6.75rem)] font-extrabold uppercase leading-[0.86]">
            Everything
            <span className="block">
              is <span className="text-crust lg:text-basil">flat.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-[26rem] text-[1.12rem] leading-relaxed text-paper/85 lg:mt-7 lg:text-ink-soft">
            Dve tanke pljeskavice od junećeg mesa, hrskave ivice, otopljen sir i domaći sosovi.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={business.wolt.url} className="w-full sm:w-auto">
              Naruči na Wolt-u
            </Button>
            <Button variant="ghost" href="#meni" className="w-full sm:w-auto">
              Pogledaj meni
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

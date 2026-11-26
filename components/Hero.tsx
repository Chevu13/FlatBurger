import Image from "next/image";
import { business } from "@/data/business";
import { img } from "@/lib/images";
import { Sticker, Ticker } from "./Brand";
import { Button } from "./ui";
import { label, wrap } from "./styles";

// VERIFIKOVANO: slogani iz njihovih objava i plakata
const slogans = ["Everything is flat", "Dečanska 4", "2 × 60 g junetine", "Burger in hand, the world can wait", "Biraj stranu: batat ili pomfrit"];

export function Hero() {
  return (
    <>
      <section id="pocetna" className="relative flex min-h-[88svh] items-end overflow-hidden bg-ink text-paper lg:min-h-[94svh] lg:items-center">
        <Image
          src={img.hero}
          alt="Četiri Flat burgera u brendiranom omotu, u rukama u plavim rukavicama"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="hero-in object-cover object-[50%_40%] lg:object-[70%_50%]"
        />
        {/* Tamni preliv za čitljiv tekst: odozdo na telefonu, sleva na desktopu */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#10111c_8%,rgba(16,17,28,.55)_50%,rgba(16,17,28,.25))] lg:bg-[linear-gradient(to_right,rgba(16,17,28,.92)_10%,rgba(16,17,28,.55)_48%,rgba(16,17,28,0)_75%)]" />

        <div className="absolute top-24 right-5 hidden min-[400px]:block md:top-28 md:right-10 lg:top-auto lg:right-[8%] lg:bottom-[14%]">
          <Sticker top="Smash" bottom="Burger" className="text-crust" />
        </div>

        <div className={`${wrap} relative z-10 pt-32 pb-12 lg:pb-0`}>
          <div className="hero-in hero-in-delay max-w-[40rem]">
            <p className={`${label} text-crust`}>Smash burgeri · {business.street}, Beograd</p>
            <h1 className="mt-4 font-display text-[clamp(3.8rem,14vw,8.5rem)] font-extrabold italic uppercase leading-[0.84]">
              Everything
              <span className="block">
                is <span className="text-crust">flat.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-[27rem] text-[1.12rem] leading-relaxed text-paper/85">
              Dve tanke pljeskavice od junećeg mesa, hrskave ivice, otopljen sir i domaći sosovi.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="cheese" href={business.wolt.url} className="w-full sm:w-auto">
                Naruči na Wolt-u
              </Button>
              <Button variant="ghost" href="#meni" className="w-full sm:w-auto">
                Pogledaj meni
              </Button>
            </div>
          </div>
        </div>
      </section>
      <Ticker items={slogans} className="bg-crust text-ink" />
    </>
  );
}

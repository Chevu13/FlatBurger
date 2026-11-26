import { business } from "@/data/business";
import { Button, Reveal } from "./ui";
import { accent, h2, label, section, wrap } from "./styles";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const link = "underline decoration-ink/25 underline-offset-4 transition-colors hover:text-basil";

export function Locations() {
  return (
    <section id="lokacija" aria-labelledby="lokacija-naslov" className={`bg-cream ${section}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <Reveal className="lg:col-span-5">
          <h2 id="lokacija-naslov" className={h2}>
            Vidimo se u <span className={accent}>Dečanskoj</span>
          </h2>

          <div className="mt-10 rounded-[6px] border border-basil bg-paper p-6 md:p-7">
            <p className={`${label} flex items-center gap-2 text-basil`}>
              <span aria-hidden className="h-2 w-2 rounded-full bg-tomato" />
              Centar, Beograd
            </p>
            <a href={business.maps} {...ext} className={`mt-3 block w-fit font-display text-[2.1rem] font-extrabold uppercase leading-none ${link}`}>
              {business.street}
            </a>
            <a href={business.phone.href} className={`mt-3 inline-block text-lg ${link}`}>
              {business.phone.display}
            </a>
            <dl className="mt-6 grid grid-cols-[auto_auto] justify-start gap-x-6 gap-y-1 text-[1.02rem]">
              {business.hours.map((h) => (
                <div key={h.label} className="contents">
                  <dt className="text-muted">{h.label}</dt>
                  <dd className="tabular-nums">
                    {h.open} – {h.close}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={business.wolt.url} className="w-full sm:w-auto">
              Naruči na Wolt-u
            </Button>
            <Button variant="ghost" href={business.maps} className="w-full sm:w-auto">
              Uputstva
            </Button>
          </div>
          <p className="mt-6 text-[0.95rem] text-muted">
            Instagram:{" "}
            <a href={business.instagram.url} {...ext} className={`text-ink ${link}`}>
              {business.instagram.handle}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-ink/5 lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]">
          <iframe
            title={`Mapa: ${business.name}, ${business.street}`}
            src={business.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[.4]"
          />
        </Reveal>
      </div>
    </section>
  );
}

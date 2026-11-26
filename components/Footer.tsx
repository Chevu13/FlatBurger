import { business } from "@/data/business";
import { navLinks } from "@/data/nav";
import { Logo } from "./Logo";
import { wrap } from "./styles";

export function Footer() {
  return (
    <footer className="bg-ink pt-14 pb-24 text-paper/80 md:pb-10">
      <div className={wrap}>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <Logo height={44} className="text-paper" />

          <nav aria-label="Brza navigacija">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-[0.95rem] sm:flex sm:gap-8">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-crust">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <address className="space-y-1.5 text-[0.95rem] not-italic md:text-right">
            <a href={business.maps} target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-crust">
              {business.street}, {business.city}
            </a>
            <a href={business.phone.href} className="block transition-colors hover:text-crust">
              {business.phone.display}
            </a>
            <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className="block text-crust transition-colors hover:text-paper">
              {business.instagram.handle}
            </a>
          </address>
        </div>

        <p aria-hidden className="mt-14 font-display text-[clamp(3rem,11.5vw,10rem)] font-extrabold italic uppercase leading-[0.85] text-paper">
          Everything is <span className="text-crust">flat.</span>
        </p>

        <p className="mt-10 border-t border-paper/10 pt-6 text-sm text-paper/50">
          © {new Date().getFullYear()} {business.name} · {business.slogan}
        </p>
      </div>
    </footer>
  );
}

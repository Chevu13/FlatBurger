// Originalne fotografije sa @flatburger.bg. Statički import daje dimenzije i blur placeholder.
import hero from "@/assets/images/hero.jpg";
import smash from "@/assets/images/smash.jpg";
import kiosk from "@/assets/images/kiosk.jpg";
import zalogaj from "@/assets/images/zalogaj.jpg";
import tacna from "@/assets/images/tacna.jpg";
import prilozi from "@/assets/images/prilozi.jpg";
import noc from "@/assets/images/noc.jpg";
import ekipa from "@/assets/images/ekipa.jpg";

export const img = { hero, smash, kiosk, zalogaj, tacna, prilozi, noc, ekipa };

export type ImageKey = keyof typeof img;

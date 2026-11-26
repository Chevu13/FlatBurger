// Fotografije sa Wolt stranice lokala, isečene na kvadrat. Ključ = id stavke iz data/menu.ts.
import classicFlat from "@/assets/images/meni/classic-flat.jpg";
import crispyAlabama from "@/assets/images/meni/crispy-alabama.jpg";
import fancyFlat from "@/assets/images/meni/fancy-flat.jpg";
import baconJamFlat from "@/assets/images/meni/bacon-jam-flat.jpg";
import pomfrit from "@/assets/images/meni/pomfrit.jpg";
import batat from "@/assets/images/meni/batat.jpg";
import onionRings from "@/assets/images/meni/onion-rings.jpg";

export const menuPhotos: Record<string, typeof classicFlat> = {
  "classic-flat": classicFlat,
  "crispy-alabama": crispyAlabama,
  "fancy-flat": fancyFlat,
  "bacon-jam-flat": baconJamFlat,
  pomfrit,
  batat,
  "onion-rings": onionRings,
};

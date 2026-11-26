/**
 * JELOVNIK — jedino mesto gde se menjaju proizvodi i sastojci.
 * Izvor: Wolt stranica lokala (nazivi i sastojci). Cene se namerno ne prikazuju — vode na Wolt.
 */
export type Tag = "vege" | "ljuta";

export type MenuItem = { id: string; name: string; ingredients: string; tags?: Tag[] };
export type MenuGroup = { label: string; note: string; items: MenuItem[] };
export type MenuCategory = { id: string; label: string; intro: string; groups: MenuGroup[]; compact?: boolean };

/** Burgeri: dve tanke pljeskavice od po 60 g junećeg mesa (VERIFIKOVANO, Wolt). */
export const burgers: MenuItem[] = [
  { id: "classic-flat", name: "Classic Flat", ingredients: "Čedar sir, flat sos, kiseli krastavac, crveni luk, senf, kečap" },
  { id: "crispy-alabama", name: "Crispy Alabama", ingredients: "Emmentaler sir, bacon mayo, hrskavi luk, pohovani kiseli krastavčići, domaći beli BBQ sos (Alabama)" },
  { id: "fancy-flat", name: "Fancy Flat", ingredients: "Čedar sir, džem od luka, iceberg, pančeta, tartuf mayo" },
  { id: "bacon-jam-flat", name: "Bacon Jam Flat", ingredients: "Čedar sir, džem od slanine, iceberg, paradajz, BBQ sos" },
];

/** Sve uz burger. */
export const menu: MenuCategory[] = [
  {
    id: "prilozi",
    label: "Prilozi",
    intro: "Za uz burger — ili kao meni, uz Coca-Colu.",
    groups: [
      {
        label: "Prilozi",
        note: "",
        items: [
          { id: "pomfrit", name: "Pomfrit classic", ingredients: "Hrskavi pomfrit, 200 g", tags: ["vege"] },
          { id: "batat", name: "Batat", ingredients: "Pomfrit od slatkog krompira, 200 g", tags: ["vege"] },
          { id: "onion-rings", name: "Onion rings", ingredients: "Pohovani kolutovi luka, 8 komada", tags: ["vege"] },
        ],
      },
    ],
  },
  {
    id: "sosovi",
    label: "Sosovi",
    intro: "Domaći sosovi za dodatnu porciju ukusa.",
    compact: true,
    groups: [
      { label: "Naši sosovi", note: "", items: ["Flat sos", "Beli BBQ sos (Alabama)", "Bacon mayo", "Tartuf sos"].map((n) => ({ id: n, name: n, ingredients: "" })) },
      { label: "Klasici", note: "", items: ["BBQ sos", "Sriracha sos", "Kečap"].map((n) => ({ id: n, name: n, ingredients: "" })) },
    ],
  },
  {
    id: "pica",
    label: "Pića",
    intro: "Hladno uz topao burger.",
    compact: true,
    groups: [
      { label: "Sokovi", note: "", items: ["Coca-Cola", "Coca-Cola Zero", "Fuze Tea breskva", "Limunada", "Ultra Energy"].map((n) => ({ id: n, name: n, ingredients: "" })) },
      { label: "Voda i pivo", note: "", items: ["Rosa", "Rosa gazirana", "Heineken"].map((n) => ({ id: n, name: n, ingredients: "" })) },
    ],
  },
];

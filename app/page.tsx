import { SiteHeader } from "@/components/site-header";
import { RevealInit } from "@/components/reveal-init";

const IMG = {
  hero: "https://images.unsplash.com/photo-1781478436850-936ca1e146e9",
  interior: "https://images.unsplash.com/photo-1687648431656-da99da578d50",
  wineTable: "https://images.unsplash.com/photo-1754490822973-4406c61a2630",
  fish: "https://images.unsplash.com/photo-1680405104108-a249b7c3ddf9",
  steak: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659",
  dessert: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976",
  lantern: "https://images.unsplash.com/photo-1769272587875-02e2ac381b79",
  bar: "https://images.unsplash.com/photo-1531973968078-9bb02785f13d",
  fishSmoke: "https://images.unsplash.com/photo-1723437515844-fd3cb91ef1df",
  steakPlate: "https://images.unsplash.com/photo-1568376794508-ae52c6ab3929",
  wineGlasses: "https://images.unsplash.com/photo-1675965218658-bd6f516742ac",
  domes: "https://images.unsplash.com/photo-1772129147088-7ba1d27e8d68",
};

function img(url: string, w: number, q = 80) {
  return `${url}?auto=format&fit=crop&w=${w}&q=${q}`;
}

const MENU = [
  {
    cat: "Za početak",
    image: IMG.wineTable,
    dishes: [
      { name: "Dalmatinski plato", desc: "Domaći pršut, ovčji sir u maslinovom ulju, masline i smokvin pekmez." },
      { name: "Tartar od tune", desc: "Svježa tuna, avokado, kapari i limunova kora, uz hrskavi prepečenac." },
      { name: "Buzara od dagnji", desc: "Dagnje iz Novigradskog mora u bijelom vinu, češnjaku i peršinu." },
    ],
  },
  {
    cat: "Iz mora",
    image: IMG.fish,
    dishes: [
      { name: "Riba dana s gradela", desc: "Cijela riba dnevnog ulova, blitva s krumpirom i maslinovo ulje prve berbe." },
      { name: "Crni rižot sa sipom", desc: "Kremasti rižot s tintom sipe, kap maslaca i hrskavi parmezan." },
      { name: "Škampi na buzaru", desc: "Jadranski škampi u umaku od rajčice, vina i mrvica, uz domaći kruh." },
    ],
  },
  {
    cat: "S vatre",
    image: IMG.steak,
    dishes: [
      { name: "Biftek s tartufima", desc: "Zreli biftek pripremljen na otvorenoj vatri, umak od crnog tartufa, mladi krumpir." },
      { name: "Rebarca s roštilja", desc: "Sočna janjeća rebarca, ružmarin i češnjak, pečena polako na žaru." },
      { name: "Pašticada s makarunima", desc: "Govedina lagano kuhana u prošeku, uz ručno valjane makarune." },
    ],
  },
  {
    cat: "Slatki hirovi",
    image: IMG.dessert,
    dishes: [
      { name: "Čokoladni fondant", desc: "Topli fondant s tekućim srcem i kuglicom vanilije." },
      { name: "Rozata s bademima", desc: "Dalmatinska rozata s karamelom od ružine vodice i prženim bademima." },
    ],
  },
];

const GALLERY = [
  { src: IMG.lantern, alt: "Vrt osvijetljen lampionima u sumrak", tall: true },
  { src: IMG.bar, alt: "Stilski uređen bar u toplom drvu i svjetlu" },
  { src: IMG.fishSmoke, alt: "Riba s gradela servirana uz dim i lampione" },
  { src: IMG.steakPlate, alt: "Odrezak s povrćem na bijelom tanjuru", wide: true },
  { src: IMG.wineGlasses, alt: "Postavljeni stol s čašama vina" },
  { src: IMG.domes, alt: "Terasa s prozirnim paviljonima i svjetlima u sumrak" },
];

export default function Home() {
  return (
    <>
      <RevealInit />
      <SiteHeader />

      {/* HERO */}
      <section className="relative h-screen min-h-[640px] overflow-hidden flex items-end">
        <div className="absolute inset-0">
          <img
            id="heroImg"
            src={img(IMG.hero, 1900)}
            alt="Terasa restorana Kapric osvijetljena lampicama u sumrak"
            className="h-full w-full object-cover scale-[1.14] will-change-transform"
          />
          <div className="absolute inset-0" style={{ background: "var(--hero-vignette)" }} />
          <div className="absolute inset-0" style={{ background: "var(--hero-glow)" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20">
          <span className="text-label reveal block mb-5" style={{ color: "var(--rose-300, #D99BA0)" }}>
            Restoran &amp; Bar · Stari grad, Zadar
          </span>
          <h1
            className="font-display reveal max-w-[16ch]"
            style={{ fontSize: "var(--hero-title-size)", lineHeight: "var(--hero-title-leading)", color: "#FCF8F1" }}
          >
            Mali <em className="italic" style={{ color: "var(--rose-300, #D99BA0)" }}>hir</em> okusa u srcu Zadra.
          </h1>
          <p className="reveal mt-6 max-w-[42ch] text-[1.05rem]" style={{ color: "#E7D3B4" }}>
            Meso s otvorene vatre, svježa riba dana i birana vina — na terasi gdje se vrijeme usporava, do kasno u noć.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#kontakt"
              className="rounded-full px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-medium transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--rose)", color: "#FCF8F1" }}
            >
              Rezerviraj stol
            </a>
            <a
              href="#jelovnik"
              className="border-b pb-1 text-[0.9rem] transition-colors hover:text-[var(--rose-300,_#D99BA0)]"
              style={{ borderColor: "rgba(231,211,180,0.4)", color: "#FCF8F1" }}
            >
              Pogledaj jelovnik →
            </a>
          </div>
        </div>
      </section>

      {/* STATS / SOCIAL PROOF */}
      <div className="border-b" style={{ background: "var(--card)", borderColor: "var(--surface-line)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-14 px-6 py-8 text-center">
          <div>
            <div className="font-display text-4xl" data-count="4.8" data-dec="1" style={{ color: "var(--foreground)" }}>
              4.8
            </div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>★ TripAdvisor ocjena</div>
          </div>
          <div>
            <div className="font-display text-4xl" data-count="129" data-suffix="+" style={{ color: "var(--foreground)" }}>
              129+
            </div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>Recenzija</div>
          </div>
          <div>
            <div className="font-display text-4xl" style={{ color: "var(--foreground)" }}>#32</div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>Od 291 restorana u Zadru</div>
          </div>
        </div>
      </div>

      {/* MANIFESTO */}
      <section id="dozivljaj" className="py-28 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-label reveal block mb-6" style={{ color: "var(--rose)" }}>Naš doživljaj</span>
          <p className="font-display reveal text-[clamp(1.6rem,3.2vw,2.5rem)] leading-snug" style={{ color: "var(--foreground)" }}>
            Kapric je hir — mala razmaženost koju priuštite sebi, u vrijeme kada se prepustite mirisu vatre, čaši vina i tanjuru koji ne žuri.{" "}
            <em className="italic" style={{ color: "var(--rose)" }}>Ovdje se večeri pamte.</em>
          </p>
        </div>
      </section>

      {/* MENU */}
      <section id="jelovnik" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-16 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--rose)" }}>Jelovnik</span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)]" style={{ color: "var(--foreground)" }}>
              S vatre i <em className="italic" style={{ color: "var(--rose)" }}>mora</em>
            </h2>
          </div>

          <div className="flex flex-col gap-8">
            {MENU.map((group, i) => (
              <div
                key={group.cat}
                className={`reveal grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
                style={{ background: "var(--card)" }}
              >
                <div className="min-h-[280px] md:min-h-[360px] overflow-hidden">
                  <img src={img(group.image, 900)} alt={group.cat} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="flex flex-col justify-center p-9 md:p-12">
                  <div className="text-label mb-4" style={{ color: "var(--rose)" }}>{group.cat}</div>
                  <div className="flex flex-col">
                    {group.dishes.map((d) => (
                      <div key={d.name} className="border-b py-4 last:border-none" style={{ borderColor: "var(--surface-line)" }}>
                        <div className="font-display text-xl" style={{ color: "var(--foreground)" }}>{d.name}</div>
                        <div className="mt-1 text-[0.92rem]" style={{ color: "var(--muted-foreground)" }}>{d.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="prica" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2">
          <div className="reveal h-[420px] md:h-[540px] overflow-hidden rounded-2xl">
            <img src={img(IMG.interior, 1000)} alt="Stilski uređen interijer restorana Kapric" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div>
            <span className="text-label reveal block mb-5" style={{ color: "var(--rose)" }}>Naša priča</span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-6" style={{ color: "var(--foreground)" }}>
              Hir koji je postao <em className="italic" style={{ color: "var(--rose)" }}>dom</em>
            </h2>
            <p className="reveal mb-4 max-w-[46ch]" style={{ color: "var(--muted-foreground)" }}>
              Kapric je započeo kao mala razmaženost — želja da u srcu Zadra, na korak od morskih orgulja, stvorimo mjesto gdje se vrijeme usporava. Ime nosimo s razlogom: kapric je hir, nešto što činimo iz čistog užitka.
            </p>
            <p className="reveal mb-4 max-w-[46ch]" style={{ color: "var(--muted-foreground)" }}>
              Meso biramo pažljivo i pripremamo na otvorenoj vatri, ribu donosimo svježu s dnevnog ulova, a vinsku kartu gradimo od domaćih i svjetskih etiketa. Svaka večer traje onoliko dugo koliko gost poželi.
            </p>
            <p className="reveal font-display italic text-lg" style={{ color: "var(--rose)" }}>
              — obitelj Kapric, Zadar
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="galerija" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-14 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--rose)" }}>Galerija</span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)]" style={{ color: "var(--foreground)" }}>
              Trenuci <em className="italic" style={{ color: "var(--rose)" }}>za pamćenje</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g) => (
              <figure
                key={g.src}
                className={`reveal overflow-hidden rounded-xl ${g.tall ? "row-span-2 h-[220px] md:h-full" : "h-[220px]"} ${
                  g.wide ? "col-span-2" : ""
                }`}
              >
                <img src={img(g.src, 700)} alt={g.alt} className="h-full w-full object-cover" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="kontakt" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-0 overflow-hidden rounded-2xl md:grid-cols-2" style={{ background: "var(--background)" }}>
          <div className="p-9 md:p-14">
            <span className="text-label reveal block mb-5" style={{ color: "var(--rose)" }}>Posjetite nas</span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-8" style={{ color: "var(--foreground)" }}>
              U srcu <em className="italic" style={{ color: "var(--rose)" }}>starog Zadra</em>
            </h2>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--rose)" }}>Adresa</div>
              <p style={{ color: "var(--muted-foreground)" }}>Ul. Kraljskog Dalmatina 1, 23000 Zadar</p>
            </div>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--rose)" }}>Rezervacije</div>
              <p style={{ color: "var(--muted-foreground)" }}>Stol rezervirajte pozivom ili mailom.</p>
              <a href="tel:+385998354689" className="font-display text-2xl mt-1 inline-block" style={{ color: "var(--rose)" }}>
                +385 99 835 4689
              </a>
            </div>

            <div className="reveal mb-8">
              <div className="text-label mb-2" style={{ color: "var(--rose)" }}>Radno vrijeme</div>
              <div className="flex justify-between max-w-[280px] border-b border-dotted py-1.5" style={{ borderColor: "var(--surface-line)", color: "var(--foreground)" }}>
                <span>Svaki dan</span><span>12:00 – 23:00</span>
              </div>
            </div>

            <a
              href="tel:+385998354689"
              className="reveal inline-block rounded-full px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-medium"
              style={{ background: "var(--rose)", color: "#FCF8F1" }}
            >
              Rezerviraj stol
            </a>
          </div>
          <div className="reveal min-h-[360px]">
            <iframe
              src="https://maps.google.com/maps?q=Kapric+restoran+Ul.+kraljskog+Dalmatina+1+Zadar&output=embed"
              loading="lazy"
              title="Kapric — Zadar"
              className="h-full w-full min-h-[360px] border-0 grayscale-[10%]"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-20 pb-9" style={{ background: "var(--ink-deep, #1B0F1A)" }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-3">
            <div>
              <div className="font-display text-2xl mb-4" style={{ color: "#FCF8F1" }}>
                Kapric<span style={{ color: "var(--rose-300, #D99BA0)" }}>.</span>
              </div>
              <p className="max-w-[34ch] text-sm" style={{ color: "#B7A488" }}>
                Restoran i bar u srcu starog Zadra. Meso s vatre, svježa riba i vina birana s pažnjom — večeri koje se pamte.
              </p>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "var(--rose-300, #D99BA0)" }}>Izbornik</h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "#B7A488" }}>
                <a href="#jelovnik" className="hover:text-[var(--rose-300,_#D99BA0)]">Jelovnik</a>
                <a href="#prica" className="hover:text-[var(--rose-300,_#D99BA0)]">Naša priča</a>
                <a href="#galerija" className="hover:text-[var(--rose-300,_#D99BA0)]">Galerija</a>
                <a href="#kontakt" className="hover:text-[var(--rose-300,_#D99BA0)]">Kontakt</a>
              </div>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "var(--rose-300, #D99BA0)" }}>Kontakt</h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "#B7A488" }}>
                <a href="tel:+385998354689" className="font-display text-lg" style={{ color: "#FCF8F1" }}>+385 99 835 4689</a>
                <a href="mailto:kapric.zadar@gmail.com" className="hover:text-[var(--rose-300,_#D99BA0)]">kapric.zadar@gmail.com</a>
                <p>Ul. Kraljskog Dalmatina 1, Zadar</p>
              </div>
            </div>
          </div>
          <div
            className="flex flex-wrap justify-between gap-3 border-t pt-6 text-xs"
            style={{ borderColor: "rgba(183,164,136,0.25)", color: "#B7A488" }}
          >
            <span>© 2026 Kapric · Restoran &amp; Bar, Zadar</span>
            <span>4.8 ★ TripAdvisor · 129+ recenzija</span>
          </div>
        </div>
      </footer>
    </>
  );
}

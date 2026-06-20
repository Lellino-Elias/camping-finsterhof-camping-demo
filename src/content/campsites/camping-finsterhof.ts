import type { CampsiteConfig } from "../types";

/**
 * Campingplatz Finsterhof — Neulengbach, Wienerwald (Niederösterreich).
 * Bildarmer Lead: nur 2 verwertbare, eigene Fotos (Zufahrt/Eingang im Sonnenblumenfeld).
 * Darum bewusst schlanke Seite — Hero + Full-Bleed-Atempause nutzen beide echten Fotos;
 * Pillar-/Feature-/Galerie-Raster bleiben ehrlich ausgeblendet (kein Motiv-Falschbild).
 * Inhalt zu 100 % aus raw/digest abgeleitet. Du-Anrede. Original-Palette, heroVariant center.
 */
const IMG = "/campsites/camping-finsterhof";

const campingFinsterhof: CampsiteConfig = {
  name: "Campingplatz Finsterhof",
  shortName: "Finsterhof",
  slug: "camping-finsterhof",
  ort: "Neulengbach",
  region: "Niederösterreich",
  brandKind: "Naturcamping",
  regionLong: "Wienerwald · Niederösterreich · Österreich",

  heroVariant: "center",

  claim: "Naturcamping im Wienerwald, wie damals",
  claimEmphasis: "wie damals",
  emailDetail: "euer Naturcamping im Wienerwald seit über 50 Jahren",
  intro:
    "Ein Familienbetrieb in dritter Generation, mitten im Wienerwald: ganzjährig geöffnet, mit Spielplatz, Tieren und Workshops — hier campst du naturnah und ohne Eile, so wie früher.",

  statement: {
    text: "Seit über 50 Jahren campst du am Finsterhof wie damals — naturnah, familiär und mitten im Grünen.",
    emphasis: "wie damals",
  },

  // Bildarm: keine motivtreuen Pillar-Fotos vorhanden → leer, Sektion blendet sich aus.
  pillars: [],

  usps: [
    "Seit über 50 Jahren",
    "Ganzjährig geöffnet",
    "Familienbetrieb, 3. Gen.",
    "Spielplatz & Tiere",
    "Workshops & Kurse",
    "Kinder bis 14 frei",
  ],

  trust: {
    heading: "Drei Generationen Naturcamping im Wienerwald",
    headingEmphasis: "Drei Generationen",
    intro:
      "Familie Köhler führt den Finsterhof in dritter Generation — ganzjährig geöffnet, mit Tieren und Spielplatz für deine Kinder, Workshops und einem Stück Wienerwald, das den Trubel draußen lässt.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-finsterhof.webp`, alt: "Zufahrt zum Campingplatz Finsterhof durch ein Sonnenblumenfeld im Wienerwald" },
  },

  breather: {
    image: { src: `${IMG}/natur-sonnenblumen.webp`, alt: "Sonnenblumen am Eingang des Campingplatz Finsterhof" },
    line: "Natur genießen, wie damals.",
  },

  // Bildarm: keine motivtreuen Amenity-Fotos → features leer, Sektion blendet sich aus.
  camping: {
    heading: "Camping am Finsterhof",
    intro:
      "Stellplätze für Urlauber und Dauercamper, ganzjährig geöffnet — mit Spielplatz, Tieren und Workshops mitten im Wienerwald.",
    features: [],
  },

  anreise: {
    heading: "Mitten im Wienerwald, leicht zu finden",
    modes: [
      { title: "Mit dem Auto", text: "Über die A1 Westautobahn bis zur Abfahrt Altlengbach, dann Richtung Neulengbach — ab dem Ort ist der Finsterhof beschildert." },
      { title: "Mit der Bahn", text: "Mit der Westbahn zum Bahnhof Neulengbach, von Wien rund 40 Minuten — die letzten Minuten zum Platz auf Anfrage." },
    ],
  },

  // Bildarm: weniger als 4 freie Fotos → Galerie blendet sich aus.
  galerie: {
    heading: "Eindrücke vom Finsterhof",
    headingEmphasis: "Finsterhof",
    intro: "Naturcamping im Wienerwald — ein paar Eindrücke vom Platz.",
    tag: "Wienerwald",
    images: [],
  },

  booking: {
    heading: "Dein Stellplatz im Wienerwald wartet",
    headingEmphasis: "im Wienerwald",
    intro: "Sag uns Zeitraum und Personen — Familie Köhler meldet sich persönlich mit Verfügbarkeit und den aktuellen Preisen.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise auf Basis der Preisliste 2013/14 — € 3,50 pro Person (Kinder bis 14 frei), zzgl. Stellplatz & Strompauschale € 1,50; aktuelle Preise bitte bestätigen. Kurtaxe € 0,36 pro Person/Nacht. Rabatt ab 8 Tagen.",
    highlight: { title: "Kinder bis 14 frei", text: "Kinder unter 14 Jahren übernachten kostenlos — Naturcamping, das für Familien leistbar bleibt." },
    categories: [
      { id: "stellplatz", label: "Wohnwagen", perNight: 14, perExtraGuest: 3.5 },
      { id: "wohnmobil", label: "Wohnmobil", perNight: 12, perExtraGuest: 3.5 },
      { id: "zelt", label: "Zelt", perNight: 11, perExtraGuest: 3.5 },
    ],
  },

  kontakt: {
    coords: { lat: 48.221817, lng: 15.912574 },
    tel: "+43 676 9400822",
    telHref: "tel:+436769400822",
    mail: "finsterhofcamping@gmail.com",
    facebook: "https://www.facebook.com/Campingplatz-Finsterhof-109292480900044",
    adresse: "Finsterhof 1c · 3040 Neulengbach · Niederösterreich",
  },

  languages: ["DE"],

  nav: [
    { label: "Finsterhof", href: "#top" },
    { label: "Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default campingFinsterhof;

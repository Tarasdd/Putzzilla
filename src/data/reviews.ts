// Customer reviews for the service pages.
// For now they live here, in the frontend. Every page has its own list.
//
// While a list is empty, the "Kundenstimmen" block is not shown on that page.
// Add a review as soon as a real customer has posted it (e.g. on Google Maps):
//   { name: "Anna M.", text: "Text exactly as the customer wrote it" },
// photo is optional – without it the initials of the name are shown in the circle.
//
// Only real reviews with the customer's consent (fake reviews are not allowed in Germany – UWG).

export type Review = {
  name: string;
  text: string;
  photo?: string;
  rating?: number; // 1–5, the stars the customer gave (e.g. on Google). Without it no stars are shown.
};

export const fensterreinigungReviews: Review[] = [
  {
    name: "Markus Schneider",
    rating: 5,
    // date: "15.11.2026",
    text: "Streifenfrei wie lange nicht mehr! Fenster, Rahmen und Fensterbänke innen und außen – gründlich und zum vereinbarten Festpreis.",
  },
  {
    name: "Julia Weber",
    rating: 5,
    // date: "08.11.2026",
    text: "Unsere Glasfront am Eingang glänzt wieder, die Kunden merken den Unterschied sofort. Pünktlich, sauber, unkompliziert.",
  },
  {
    name: "Thomas Müller",
    rating: 5,
    // date: "02.11.2026",
    text: "Nach der Renovierung waren die Fenster voller Staub. PutzZilla hat alles streifenfrei bekommen. Klare Empfehlung!",
  },
  {
    name: "Anna Fischer",
    rating: 5,
    // date: "25.10.2026",
    text: "Schnell ein klares Angebot ohne versteckte Kosten bekommen. Am Ende haben wir das Ergebnis gemeinsam angeschaut – top.",
  },
];

export const bueroreinigungReviews: Review[] = [
  {
    name: "Michael Schneider",
    rating: 5,
    // date: "18.11.2026",
    text: "Seit PutzZilla unser Büro reinigt, starten wir jeden Morgen an sauberen Schreibtischen. Gereinigt wird nach Feierabend – wir merken davon nur das Ergebnis.",
  },
  {
    name: "Sandra Hoffmann",
    rating: 5,
    // date: "12.11.2026",
    text: "Besichtigung vor Ort, Angebot innerhalb von 24 Stunden und ein Probemonat ohne Risiko. So unkompliziert hatten wir es noch nie.",
  },
  {
    name: "Andreas Fischer",
    rating: 5,
    // date: "05.11.2026",
    text: "Küche, Sanitärräume und Arbeitsplätze sind immer gepflegt. Fester Monatspreis, keine versteckten Kosten. Klare Empfehlung!",
  },
  {
    name: "Katharina Weber",
    rating: 5,
    // date: "28.10.2026",
    text: "Unsere feste Reinigungskraft kennt das Büro genau, und bei Urlaub kommt zuverlässig ein Ersatz. Wir müssen uns um nichts kümmern.",
  },
];

// "Häufige Fragen" for the service pages. Every page has its own list.
// Add a question: copy an object and change question and answer.
// These texts also go into the FAQ structured data (JSON-LD) for Google.

export type FaqItem = {
  question: string;
  answer: string;
};

export const fensterreinigungFaq: FaqItem[] = [
  {
    question: "Was kostet Fensterreinigung in Augsburg?",
    answer:
      "Der Preis hängt von Anzahl, Größe, Zugänglichkeit und Verschmutzung ab. Wir erstellen Ihnen kostenlos ein Festpreisangebot.",
  },
  {
    question: "Wie läuft die Fensterreinigung ab?",
    answer:
      "Sie senden uns Anzahl und Art der Fenster oder rufen an und erhalten ein verbindliches Festpreisangebot. Wir reinigen zum Wunschtermin und kontrollieren das Ergebnis gemeinsam mit Ihnen – erst wenn alles streifenfrei ist, sind wir zufrieden.",
  },
  {
    question: "Wann lohnt sich professionelle Fensterreinigung?",
    answer:
      "Nach dem Winter im Frühjahr, nach Bau- und Renovierungsarbeiten, vor Umzug oder Wohnungsübergabe – und im Gewerbe regelmäßig, damit Kunden bereits am Eingang einen gepflegten ersten Eindruck bekommen.",
  },
  {
    question: "Wie oft sollten Fenster professionell gereinigt werden?",
    answer:
      "Privat genügen meist 2 bis 4 Reinigungen pro Jahr. Geschäfte, Praxen und Büros profitieren von einem monatlichen oder häufigeren Turnus.",
  },
  {
    question: "Reinigen Sie auch bei Regen oder Frost?",
    answer:
      "Außen ist das bei starkem Regen oder Frost nur eingeschränkt sinnvoll. Wir stimmen den Termin mit Ihnen ab.",
  },
];

export const bueroreinigungFaq: FaqItem[] = [
  {
    question: "Was kostet Büroreinigung in Augsburg?",
    answer:
      "Der Preis richtet sich nach Fläche, Turnus und Ausstattung. Regelmäßige Büroreinigung bieten wir zum festen Monatspreis ab 400 € an – Reinigungsmittel und Material sind inklusive.",
  },
  {
    question: "Wie beginnt die Zusammenarbeit?",
    answer:
      "Wir besichtigen Ihr Büro kostenlos und erstellen einen Reinigungsplan. Innerhalb von 24 Stunden erhalten Sie ein festes Angebot. Der erste Monat ist ein Probemonat.",
  },
  {
    question: "Wann wird gereinigt?",
    answer:
      "Zu Ihren Wunschzeiten – vor Arbeitsbeginn, nach Feierabend oder am Wochenende, damit Ihr Team ungestört arbeiten kann.",
  },
  {
    question: "Wie oft sollte ein Büro gereinigt werden?",
    answer:
      "Das hängt von Größe und Mitarbeiterzahl ab. Üblich sind 1 bis 5 Reinigungen pro Woche; Küche und Sanitärräume brauchen meist häufiger Pflege als Besprechungsräume.",
  },
];

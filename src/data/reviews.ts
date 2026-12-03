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

export const fensterreinigungReviews: Review[] = [];

export const bueroreinigungReviews: Review[] = [];

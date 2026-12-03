// Service subpages shown in ServiceHeader (desktop tabs, dropdown, mobile menu).
// New page: add an entry here + a route in App.tsx.

// City in the URL. Change it here only — all links are built from it.
export const CITY_SLUG = "augsburg";

export type ServiceNavItem = {
  /** label in the dropdown and mobile menu */
  label: string;
  /** shorter label for the desktop tab, if the full one is too long */
  tabLabel?: string;
  /** page URL */
  path: string;
};

const path = (service: string) => `/${CITY_SLUG}/${service}`;

/** Desktop tabs. The current page is always shown first as the highlighted tab
 *  (see getHeaderTabs), the rest keep this order. */
export const mainServices: ServiceNavItem[] = [
  { label: "Fensterreinigung", path: path("fensterreinigung") },
  { label: "Unterhaltsreinigung", path: path("unterhaltsreinigung") },
  { label: "Grundreinigung", path: path("grundreinigung") },
  { label: "Baureinigung", path: path("baureinigung") },
];

/** Other services — on desktop only in the "alle Dienstleistungen" dropdown */
export const moreServices: ServiceNavItem[] = [
  { label: "Büroreinigung", path: path("bueroreinigung") },
  { label: "Sonderreinigung", path: path("sonderreinigung") },
  {
    label: "Grundstücksreinigung & Außenanlagenpflege",
    tabLabel: "Grundstücksreinigung",
    path: path("grundstuecksreinigung"),
  },
  { label: "Solaranlagenreinigung", path: path("solaranlagenreinigung") },
  { label: "Polsterreinigung", path: path("polsterreinigung") },
];

/** Every service: dropdown and mobile menu */
export const allServices: ServiceNavItem[] = [...mainServices, ...moreServices];

const TAB_COUNT = mainServices.length;

/** Desktop tabs for the given URL: the current page first, then the main tabs
 *  in their usual order (always 4 tabs, so the design never breaks). */
export function getHeaderTabs(pathname: string): ServiceNavItem[] {
  const current = allServices.find((item) => item.path === pathname);
  if (!current) return mainServices;
  const others = mainServices.filter((item) => item.path !== current.path);
  return [current, ...others].slice(0, TAB_COUNT);
}

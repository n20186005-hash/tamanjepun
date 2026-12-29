export const locales = ['ms', 'en', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ms';

export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; hreflang: string; shortLabel: string }> = {
  ms: { htmlLang: 'ms', ogLocale: 'ms_MY', hreflang: 'ms-MY', shortLabel: 'MS' },
  en: { htmlLang: 'en', ogLocale: 'en_MY', hreflang: 'en-MY', shortLabel: 'EN' },
  zh: { htmlLang: 'zh-Hans', ogLocale: 'zh_CN', hreflang: 'zh-Hans', shortLabel: '中文' }
};

/**
 * Peta laluan bagi setiap halaman. Kekunci yang sama digunakan oleh
 * hreflang, penukar bahasa, breadcrumb dan sitemap — jadi ms / en / zh
 * sentiasa saling menunjuk ke halaman yang sepadan, bukan ke laman utama.
 */
export const routes = {
  travelMap: { ms: '/bukit-tinggi-travel-map/', en: '/en/bukit-tinggi-travel-map/', zh: '/zh/bukit-tinggi-travel-map/' },
  home: { ms: '/', en: '/en/', zh: '/zh/' },
  tickets: { ms: '/tiket-masuk/', en: '/en/ticket-price/', zh: '/zh/ticket-price/' },
  transport: { ms: '/cara-ke-sana/', en: '/en/how-to-get-here/', zh: '/zh/how-to-get-here/' },
  photos: { ms: '/foto-kimono/', en: '/en/photos-kimono/', zh: '/zh/photos-kimono/' },
  weather: { ms: '/masa-terbaik-melawat/', en: '/en/best-time-to-visit-weather/', zh: '/zh/best-time-to-visit-weather/' },
  photography: { ms: '/panduan-foto/', en: '/en/photography-guide-spot-locations/', zh: '/zh/photography-guide-spot-locations/' },
  accessibility: { ms: '/akses-kerusi-roda/', en: '/en/wheelchair-stroller-accessibility/', zh: '/zh/wheelchair-stroller-accessibility/' },
  rainyday: { ms: '/itinerari-hari-hujan/', en: '/en/rainy-day-itinerary-alternatives/', zh: '/zh/rainy-day-itinerary-alternatives/' },
  restaurants: { ms: '/restoran-berdekatan/', en: '/en/restaurants-near-japanese-garden/', zh: '/zh/restaurants-near-japanese-garden/' },
  colmardining: { ms: '/panduan-makan-colmar/', en: '/en/colmar-tropicale-dining-guide/', zh: '/zh/colmar-tropicale-dining-guide/' },
  bentongfood: { ms: '/makanan-bentong/', en: '/en/bentong-local-food-near-bukit-tinggi/', zh: '/zh/bentong-local-food-near-bukit-tinggi/' },
  veghalal: { ms: '/makanan-halal-vegan/', en: '/en/vegetarian-and-halal-food-options/', zh: '/zh/vegetarian-and-halal-food-options/' },
  cafetea: { ms: '/kafe-dan-teh/', en: '/en/cafe-and-tea-spots-in-bukit-tinggi/', zh: '/zh/cafe-and-tea-spots-in-bukit-tinggi/' },
  familydining: { ms: '/makan-keluarga/', en: '/en/family-friendly-dining-options/', zh: '/zh/family-friendly-dining-options/' },
  budgetdining: { ms: '/makan-bajet/', en: '/en/budget-dining-and-snack-tips/', zh: '/zh/budget-dining-and-snack-tips/' },
  colmarvillage: { ms: '/colmar-tropika/', en: '/en/colmar-tropicale-french-village/', zh: '/zh/colmar-tropicale-french-village/' },
  rabbitpark: { ms: '/taman-arnab/', en: '/en/rabbit-park-bukit-tinggi/', zh: '/zh/rabbit-park-bukit-tinggi/' },
  botanical: { ms: '/taman-botani/', en: '/en/botanical-garden-flora-guide/', zh: '/zh/botanical-garden-flora-guide/' },
  kimonorental: { ms: '/sewa-kimono/', en: '/en/tatami-and-kimono-rental-guide/', zh: '/zh/tatami-and-kimono-rental-guide/' },
  adventurepark: { ms: '/taman-pengembaraan/', en: '/en/adventure-park-and-flying-fox/', zh: '/zh/adventure-park-and-flying-fox/' },
  organicfarm: { ms: '/ladang-organik/', en: '/en/organic-farm-bukit-tinggi/', zh: '/zh/organic-farm-bukit-tinggi/' },
  golfclub: { ms: '/kelab-golf/', en: '/en/golf-and-country-club-facilities/', zh: '/zh/golf-and-country-club-facilities/' },
  gentingcombo: { ms: '/genting-jepun/', en: '/en/genting-highlands-day-trip-combo/', zh: '/zh/genting-highlands-day-trip-combo/' },
  halfday: { ms: '/itinerari-separuh-hari/', en: '/en/half-day-itinerary-japanese-garden/', zh: '/zh/half-day-itinerary-japanese-garden/' },
  oneday: { ms: '/itinerari-sehari/', en: '/en/one-day-bukit-tinggi-full-itinerary/', zh: '/zh/one-day-bukit-tinggi-full-itinerary/' },
  drivekl: { ms: '/pandu-dari-kl/', en: '/en/driving-from-kuala-lumpur-route/', zh: '/zh/driving-from-kuala-lumpur-route/' },
  parking: { ms: '/tempat-letak-kereta/', en: '/en/parking-and-shuttle-bus-guide/', zh: '/zh/parking-and-shuttle-bus-guide/' },
  publictransport: { ms: '/pengangkutan-awam/', en: '/en/public-transport-and-grab-tips/', zh: '/zh/public-transport-and-grab-tips/' },
  history: { ms: '/sejarah-seni-bina/', en: '/en/history-and-architecture-story/', zh: '/zh/history-and-architecture-story/' },
  elderly: { ms: '/bersama-warga-emas/', en: '/en/visiting-with-elderly-parents/', zh: '/zh/visiting-with-elderly-parents/' },
  teambuilding: { ms: '/team-building/', en: '/en/corporate-team-building-and-events/', zh: '/zh/corporate-team-building-and-events/' },
  souvenir: { ms: '/cenderamata/', en: '/en/souvenir-and-gift-shopping-guide/', zh: '/zh/souvenir-and-gift-shopping-guide/' }
} as const;

export type RouteKey = keyof typeof routes;

export const routeKeys: RouteKey[] = ['home', 'tickets', 'transport', 'photos'];

export function pathFor(route: RouteKey, locale: Locale): string {
  return routes[route][locale];
}

/** Senarai alternatif untuk <link rel="alternate" hreflang="..."> termasuk x-default. */
export function alternatesFor(route: RouteKey) {
  const list = locales.map((locale) => ({ hreflang: localeMeta[locale].hreflang, path: pathFor(route, locale) }));
  return [...list, { hreflang: 'x-default', path: pathFor(route, defaultLocale) }];
}

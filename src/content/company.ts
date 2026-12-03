/**
 * Verified company facts, taken from skyblissindia.com and the company profile
 * brochure (Skybliss-profile-03.pdf). Language-neutral data only; all wording
 * lives in the dictionaries.
 */
export const company = {
  legalName: "SKY BLISS SHIPPING AGENCY PVT LTD",
  phones: [
    { display: "+91 22 4006 5116", tel: "+912240065116" },
    { display: "+91 81045 55437", tel: "+918104555437" },
  ],
  email: "info@skyblissindia.com",
  brochure: "/documents/sky-bliss-company-profile.pdf",
  /** Contact page and brochure ("Head Office"). */
  headOffice: {
    lines: ["204 & 205, B Wing, Mahaavir Icon", "Sector 15, CBD Belapur, Navi Mumbai", "Maharashtra 400614, India"],
    mapQuery: "Mahaavir Icon, Sector 15, CBD Belapur, Navi Mumbai, Maharashtra 400614",
  },
  /** Footer of the current website. Kept separate until the company confirms which office is current. */
  footerAddress: {
    lines: ["Office No. 41B, Neco Chambers", "Sector 11, CBD Belapur", "Navi Mumbai 400614, India"],
  },
  branches: ["Mundra", "Chennai", "Hazira", "Ludhiana"],
  containerTypes: ["20DC", "40HC", "20OT", "40OT", "20FR", "40FR", "20RF", "40RF"],
} as const;

/** Figures stated by the company on its website and brochure. */
export const stats = [
  { key: "countries", value: 22, suffix: "" },
  { key: "ports", value: 65, suffix: "+" },
  { key: "experience", value: 20, suffix: "+" },
  { key: "branches", value: 4, suffix: "" },
] as const;

export type RegionKey = "isc" | "gcc" | "redSea" | "farEast";

/** Ports served, by region (brochure). Coordinates are [longitude, latitude] for the network map. */
export const portRegions: { key: RegionKey; ports: { name: string; at: [number, number] }[] }[] = [
  {
    key: "isc",
    ports: [
      { name: "Nhava Sheva", at: [72.95, 18.95] },
      { name: "Mundra", at: [69.7, 22.74] },
      { name: "Chennai", at: [80.29, 13.09] },
      { name: "Vizag", at: [83.28, 17.69] },
      { name: "Tuticorin", at: [78.19, 8.76] },
      { name: "Kolkata", at: [88.36, 22.57] },
      { name: "Cochin", at: [76.27, 9.97] },
      { name: "Colombo", at: [79.85, 6.95] },
      { name: "Chittagong", at: [91.8, 22.33] },
      { name: "Karachi", at: [66.98, 24.85] },
    ],
  },
  {
    key: "gcc",
    ports: [
      { name: "UAE (all ports)", at: [55.03, 25.0] },
      { name: "Sohar", at: [56.63, 24.5] },
      { name: "Salalah", at: [54.0, 16.94] },
      { name: "Hamad", at: [51.6, 25.0] },
      { name: "Umm Qasr", at: [47.94, 30.03] },
      { name: "Kuwait", at: [47.92, 29.35] },
      { name: "Bahrain", at: [50.72, 26.13] },
      { name: "Dammam", at: [50.2, 26.5] },
    ],
  },
  {
    key: "redSea",
    ports: [
      { name: "Jeddah", at: [39.17, 21.48] },
      { name: "Aqaba", at: [35.0, 29.52] },
      { name: "Djibouti", at: [43.14, 11.6] },
      { name: "Sokhna", at: [32.35, 29.6] },
      { name: "Port Sudan", at: [37.22, 19.6] },
      { name: "Aden", at: [45.0, 12.8] },
      { name: "Hodeidah", at: [42.95, 14.8] },
    ],
  },
  {
    key: "farEast",
    ports: [
      { name: "Shanghai", at: [121.5, 31.23] },
      { name: "Ningbo", at: [121.55, 29.87] },
      { name: "Qingdao", at: [120.38, 36.07] },
      { name: "Port Klang", at: [101.39, 3.0] },
      { name: "Singapore", at: [103.82, 1.26] },
      { name: "Belawan", at: [98.69, 3.78] },
      { name: "Jakarta", at: [106.88, -6.1] },
      { name: "Surabaya", at: [112.73, -7.2] },
      { name: "Haiphong", at: [106.68, 20.86] },
      { name: "Ho Chi Minh City", at: [106.7, 10.77] },
      { name: "Bangkok", at: [100.57, 13.7] },
    ],
  },
];

export const serviceSlugs = [
  "nvocc",
  "global-container-trading",
  "sea-freight",
  "air-freight",
  "project-special-cargo",
  "customs-clearance",
  "reefer-cargo",
  "multimodal-transportation",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(value: string): value is ServiceSlug {
  return serviceSlugs.includes(value as ServiceSlug);
}

export const serviceImage = (slug: ServiceSlug) => `/images/services/${slug}.jpg`;

export type GalleryCategory = "vessels" | "ports" | "containers" | "air" | "project" | "logistics";

/** Existing company website photographs. `key` maps to the alt text in the dictionaries. */
export const galleryItems: { key: string; src: string; category: GalleryCategory }[] = [
  { key: "brandedContainers", src: "/images/brand/branded-containers.jpg", category: "containers" },
  { key: "brandedMultimodal", src: "/images/brand/branded-multimodal.jpg", category: "logistics" },
  { key: "vesselAerial", src: "/images/brand/vessel-aerial.jpg", category: "vessels" },
  { key: "containerShipCoast", src: "/images/gallery/container-ship-coast.jpg", category: "vessels" },
  { key: "tankerOpenSea", src: "/images/gallery/tanker-vessel-open-sea.jpg", category: "vessels" },
  { key: "gantryCranes", src: "/images/gallery/gantry-cranes-port.jpg", category: "ports" },
  { key: "containerYard", src: "/images/services/global-container-trading.jpg", category: "containers" },
  { key: "airCargo", src: "/images/services/air-freight.jpg", category: "air" },
  { key: "projectCargo", src: "/images/services/project-special-cargo.jpg", category: "project" },
  { key: "productTanker", src: "/images/gallery/product-tanker-underway.jpg", category: "vessels" },
  { key: "terminalLoading", src: "/images/gallery/container-loading-terminal.jpg", category: "ports" },
  { key: "companyTruck", src: "/images/gallery/sky-bliss-container-line-truck.jpg", category: "logistics" },
  { key: "reeferContainers", src: "/images/services/reefer-cargo.jpg", category: "containers" },
  { key: "containerShipAtSea", src: "/images/services/nvocc.jpg", category: "vessels" },
  { key: "customsPort", src: "/images/services/customs-clearance.jpg", category: "ports" },
  { key: "multimodal", src: "/images/services/multimodal-transportation.jpg", category: "logistics" },
  { key: "tankerLeavingPort", src: "/images/gallery/tanker-leaving-port.jpg", category: "vessels" },
  { key: "containerShipBlueSky", src: "/images/gallery/container-ship-blue-sky.jpg", category: "vessels" },
  { key: "seaFreightVessel", src: "/images/services/sea-freight.jpg", category: "vessels" },
  { key: "multimodalTrade", src: "/images/gallery/multimodal-trade.jpg", category: "logistics" },
  { key: "digitalLogistics", src: "/images/gallery/digital-logistics.jpg", category: "logistics" },
  { key: "warehouseCargo", src: "/images/gallery/warehouse-cargo.jpg", category: "logistics" },
];

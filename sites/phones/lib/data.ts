import pricesJson from "@/data/prices.json";
import appliancesJson from "@/data/appliances.json";

export type Offer = {
  shop: string;
  price: number;
  variant?: string;
  url: string;
  checked: string;
  stale: boolean;
};

export type Phone = {
  slug: string;
  name: string;
  nameFull: string;
  brand: string;
  variant: string;
  intro: string;
  specs: string[][];
  verdict: string;
  keywords: string[];
  offers: Offer[];
};

export type ApplianceModel = {
  name: string;
  capacity: string;
  note: string;
  offers: Offer[];
};

export type Category = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  buying: string;
  models: ApplianceModel[];
};

export const meta = pricesJson.meta;
export const phones = pricesJson.phones as Phone[];
export const categories = appliancesJson.categories as Category[];

export const phoneBySlug = (slug: string) => phones.find((p) => p.slug === slug);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export function formatPrice(value: number) {
  return `${numberFormat.format(value)}\u00A0ج.م`;
}

export function lowestPrice(offers: Offer[]) {
  return offers.reduce((min, o) => Math.min(min, o.price), offers[0]?.price ?? 0);
}

export function isStale(offer: Offer, now = new Date()) {
  if (offer.stale) return true;
  const checked = new Date(`${offer.checked}T00:00:00Z`);
  const days = (now.getTime() - checked.getTime()) / 86_400_000;
  return days > 7;
}

export function formatArabicDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export const checksDate = meta.checked;

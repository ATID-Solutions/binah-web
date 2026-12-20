import { ALL_MARKETING_PAGE_DETAILS } from "./marketing-pages";
import { sectors } from "../data/sectors";

export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL ?? "https://binah.co").replace(/\/$/, "");
export const SITE_NAME = "Binah";
export const DEFAULT_OG_IMAGE = "/binah-symbol-wordmark.png";

const baseMarketingPages = [
  {
    path: "/",
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    path: "/modulos",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/modulo-crm",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/modulo-retail",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/precios",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/nosotros",
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/privacidad",
    priority: "0.4",
    changefreq: "yearly",
  },
  {
    path: "/terminos",
    priority: "0.4",
    changefreq: "yearly",
  },
  {
    path: "/sms",
    priority: "0.5",
    changefreq: "monthly",
  },
  {
    path: "/en/privacy",
    priority: "0.4",
    changefreq: "yearly",
  },
  {
    path: "/en/terms",
    priority: "0.4",
    changefreq: "yearly",
  },
  {
    path: "/en/sms",
    priority: "0.5",
    changefreq: "monthly",
  },
] as const;

const generatedMarketingPages = [
  { path: "/sectores", priority: "0.9", changefreq: "weekly" },
  ...sectors.map(({ path }) => ({ path, priority: "0.8", changefreq: "weekly" })),
  {
    path: "/soluciones",
    priority: "0.9",
    changefreq: "weekly",
  },
  ...ALL_MARKETING_PAGE_DETAILS.map((page) => ({
    path: page.path,
    priority: page.sitemapPriority,
    changefreq: page.changefreq,
  })),
];

export const marketingPages = Array.from(
  new Map([...baseMarketingPages, ...generatedMarketingPages].map((page) => [page.path, page])).values(),
);

export const absoluteUrl = (path: string) => new URL(path, `${SITE_URL}/`).toString();

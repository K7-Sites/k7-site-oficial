import type { MetadataRoute } from "next";
import { pages } from "@/lib/niche-pages";

const siteUrl = "https://www.k7sites.com.br";

// Datas da última alteração relevante de conteúdo de cada página.
// Atualize ao mudar o conteúdo da página correspondente.
const lastModified = {
  home: "2026-12-05",
  landingPages: "2026-11-14",
  zonaNorte: "2026-11-18",
  nichePages: "2026-11-11",
  legal: "2026-12-03",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: lastModified.home,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/criacao-de-landing-pages`,
      lastModified: lastModified.landingPages,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/criacao-de-sites-na-zona-norte`,
      lastModified: lastModified.zonaNorte,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...pages.map(([slug]) => ({
      url: `${siteUrl}/${slug}`,
      lastModified: lastModified.nichePages,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["politica-de-privacidade", "termos-de-servico", "politica-de-reembolso"].map((path) => ({
      url: `${siteUrl}/${path}`,
      lastModified: lastModified.legal,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}

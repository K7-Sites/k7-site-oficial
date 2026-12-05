import type { Metadata } from "next";
import { CookieConsent } from "@/components/cookie-consent";
import { LegalFooter } from "@/components/legal-footer";
import { getNichePage, pages } from "@/lib/niche-pages";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import "./legal.css";
import "./whatsapp-tooltip.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.k7sites.com.br"),
  title: "Criação de Sites e Landing Pages que Geram Clientes | K7 Sites",
  description: "Sites e landing pages profissionais feitos sob medida para sua empresa. Solicite um orçamento sem compromisso.",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/k7-logo.png",
    shortcut: "/k7-preloader-logo.png",
  },
  openGraph: {
    title: "Criação de Sites e Landing Pages | K7 Sites",
    description: "Sites e landing pages profissionais feitos sob medida para sua empresa. Solicite um orçamento sem compromisso.",
    url: "https://www.k7sites.com.br/",
    siteName: "K7 Sites",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "K7 Sites — criação de sites e landing pages profissionais" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Criação de Sites e Landing Pages | K7 Sites",
    description: "Sites profissionais e landing pages estratégicas para valorizar sua marca e gerar novas oportunidades.",
    images: ["/og.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "K7 Sites",
      url: "https://www.k7sites.com.br/",
    },
    {
      "@type": "Organization",
      name: "K7 Sites",
      url: "https://www.k7sites.com.br/",
      logo: "https://www.k7sites.com.br/k7-logo.png",
      email: "k7sites@gmail.com",
      telephone: "+5511992108602",
    },
  ],
};

const segmentLinks = [
  { href: "/criacao-de-landing-pages", label: "Criação de landing pages" },
  ...pages.map(([slug, , kind]) => {
    const niche = getNichePage(slug)?.niche;
    return { href: `/${slug}`, label: `${kind === "site" ? "Sites" : "Landing pages"} para ${niche?.name ?? slug}` };
  }),
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "(function(){\n  window.dataLayer=window.dataLayer||[];\n  window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};\n  window.gtag('consent','default',{\n    analytics_storage:'denied',ad_storage:'denied',\n    ad_user_data:'denied',ad_personalization:'denied'\n  });\n  try {\n    var saved=JSON.parse(localStorage.getItem('k7_cookie_consent_v1')||'null');\n    if(saved&&saved.analytics===true){\n      window.gtag('consent','update',{analytics_storage:'granted'});\n    }\n  }catch(e){}\n})();" }} />
      </head>
      <body className={`${manrope.variable} ${sora.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <LegalFooter segmentLinks={segmentLinks} />
        <CookieConsent />

      </body>
    </html>
  );
}

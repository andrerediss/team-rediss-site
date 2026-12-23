import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { martialArtsYears } from "@/lib/years";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";

const WHATSAPP_PHONE = "+55-51-98922-5787";
const INSTAGRAM_URL = "https://instagram.com/andrerediss";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#andre`,
      name: "André Rediss",
      url: `${SITE_URL}/`,
      image: OG_IMAGE,
      jobTitle: "Personal Trainer & Muay Thai Coach",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Guaíba",
        addressRegion: "RS",
        addressCountry: "BR",
      },
      sameAs: [INSTAGRAM_URL],
      knowsAbout: [
        "Personal Trainer",
        "Muay Thai",
        "Musculação",
        "Artes Marciais",
        "Estética Corporal",
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: "Bacharelado em Educação Física",
        },
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Registro profissional",
          name: "CREF 040046-G/RS",
        },
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "certificate",
          name: "Treinador de Muay Thai capacitado pela CBMTT (2009)",
        },
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#negocio`,
      name: "André Rediss — Personal Trainer e Muay Thai",
      alternateName: "Team Rediss",
      url: `${SITE_URL}/`,
      image: OG_IMAGE,
      logo: OG_IMAGE,
      telephone: WHATSAPP_PHONE,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Guaíba",
        addressRegion: "RS",
        addressCountry: "BR",
      },
      areaServed: { "@type": "City", name: "Guaíba" },
      founder: { "@id": `${SITE_URL}/#andre` },
      sameAs: [INSTAGRAM_URL],
      makesOffer: [
        {
          "@type": "Offer",
          url: `${SITE_URL}/treinar/personal`,
          itemOffered: { "@type": "Service", name: "Personal Trainer" },
        },
        {
          "@type": "Offer",
          url: `${SITE_URL}/treinar/muaythai`,
          itemOffered: { "@type": "Service", name: "Muay Thai Particular" },
        },
      ],
    },
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou mudou de endereço.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "André Rediss — Personal Trainer & Muay Thai Coach em Guaíba" },
      {
        name: "description",
        content: `Personal Trainer e Treinador de Muay Thai em Guaíba - RS. Mais de ${martialArtsYears()} anos de Artes Marciais.`,
      },
      { name: "author", content: "André Rediss" },
      { property: "og:title", content: "André Rediss — Personal Trainer & Muay Thai Coach" },
      {
        property: "og:description",
        content: `Personal Trainer e Treinador de Muay Thai em Guaíba - RS. Mais de ${martialArtsYears()} anos de Artes Marciais.`,
      },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "1200" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "André Rediss" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "André Rediss — Personal Trainer & Muay Thai Coach" },
      {
        name: "twitter:description",
        content: `Personal Trainer e Treinador de Muay Thai em Guaíba - RS. Mais de ${martialArtsYears()} anos de Artes Marciais.`,
      },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-FCP9VR5LBD"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FCP9VR5LBD');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}

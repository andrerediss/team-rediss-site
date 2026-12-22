export const SITE_URL = "https://andrerediss.com";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

type PageSeo = {
  /** Caminho da página, começando com "/" (ex.: "/treinar/personal"). */
  path: string;
  title: string;
  description: string;
  /** Título curto para a prévia em redes sociais. Usa `title` quando omitido. */
  socialTitle?: string;
};

/**
 * Metadados de uma página: título, descrição, canonical e as tags de prévia
 * (Open Graph / Twitter), que de outro modo seriam herdadas da home.
 */
export function pageSeo({ path, title, description, socialTitle }: PageSeo) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const shareTitle = socialTitle ?? title;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: shareTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: shareTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

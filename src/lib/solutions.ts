import { createClient } from '../prismicio';

export interface Solution {
  name: string;
  category: string;
  description: string;
  logo: string | null;
  url: string | null;
}

/**
 * Récupère les solutions publiées dans Prismic.
 * Pas de .catch() silencieux : si Prismic ne répond pas, le build échoue et
 * Vercel garde la version actuellement en ligne au lieu de publier un site vide.
 */
export async function getSolutions(): Promise<Solution[]> {
  const client = createClient();

  let docs;
  try {
    docs = await client.getAllByType('solution');
  } catch (error) {
    throw new Error(
      `Impossible de récupérer les solutions depuis Prismic : ${error instanceof Error ? error.message : error}`,
    );
  }

  return docs.map((doc) => ({
    name: doc.data.company_name as string,
    category: ((doc.data.category as string) || '').trim(),
    description: doc.data.description as string,
    logo: (doc.data.logo as { url?: string })?.url || null,
    url: (doc.data.website_url as string) || null,
  }));
}

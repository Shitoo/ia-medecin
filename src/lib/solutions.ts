import { createClient } from '../prismicio';
import fiches from '../data/fiches.json';
import { AUTRES, FAMILLES, type Famille } from './familles';
import { typo } from './typo';

export type Fiche = (typeof fiches)['Nabla'];

export interface Solution {
  name: string;
  slug: string;
  category: string;
  description: string;
  logo: string | null;
  url: string | null;
  fiche: Fiche | null;
  /** Page détaillée si elle existe, sinon site de l'éditeur. */
  lien: string;
}

export interface FamilleAvecSolutions extends Famille {
  items: Solution[];
}

export const slugifier = (nom: string) =>
  nom
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Logos absents de Prismic. Un logo ajouté dans Prismic passe toujours en premier. */
const LOGOS_LOCAUX = [
  'azmed', 'gleamer', 'implicity', 'incepto', 'lifen', 'loquii',
  'mammoscreen', 'milvue', 'semeia', 'vera-health',
];

/** L'ordre d'affichage suit celui des fiches ; une nouvelle solution arrive à la fin. */
const ORDRE = Object.keys(fiches);
const rang = (nom: string) => {
  const i = ORDRE.indexOf(nom);
  return i === -1 ? ORDRE.length : i;
};

let promesse: Promise<Solution[]> | undefined;

/**
 * Récupère les solutions publiées dans Prismic (une seule fois par build).
 * Pas de .catch() silencieux : si Prismic ne répond pas, le build échoue et
 * Vercel garde la version actuellement en ligne au lieu de publier un site vide.
 */
export function getSolutions(): Promise<Solution[]> {
  promesse ??= charger();
  return promesse;
}

async function charger(): Promise<Solution[]> {
  let docs;
  try {
    docs = await createClient().getAllByType('solution');
  } catch (error) {
    throw new Error(
      `Impossible de récupérer les solutions depuis Prismic : ${error instanceof Error ? error.message : error}`,
    );
  }

  return docs
    .map((doc) => {
      const name = ((doc.data.company_name as string) || '').trim();
      const slug = slugifier(name);
      const url = (doc.data.website_url as string) || null;
      const fiche = (fiches as Record<string, unknown>)[name] as Fiche | undefined;
      return {
        name,
        slug,
        category: ((doc.data.category as string) || '').trim(),
        description: typo((doc.data.description as string) || ''),
        logo:
          (doc.data.logo as { url?: string })?.url ||
          (LOGOS_LOCAUX.includes(slug) ? `/logos/${slug}.webp` : null),
        url,
        fiche: fiche ?? null,
        lien: fiche ? `/solutions/${slug}/` : (url ?? '/#solutions'),
      };
    })
    .filter((s) => s.name)
    .sort((a, b) => rang(a.name) - rang(b.name));
}

export const familleDe = (s: Solution): Famille =>
  FAMILLES.find((f) => f.categories.includes(s.category)) ?? AUTRES;

export const grouper = (solutions: Solution[]): FamilleAvecSolutions[] =>
  [...FAMILLES, AUTRES]
    .map((f) => ({ ...f, items: solutions.filter((s) => familleDe(s).id === f.id) }))
    .filter((f) => f.items.length > 0);

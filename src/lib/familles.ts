export interface Famille {
  id: string;
  label: string;
  sub: string;
  color: string;
  line: string;
  tint: string;
  /** Catégories Prismic rangées dans cette famille (texte exact du champ « Catégorie »). */
  categories: string[];
  icone: string;
}

export const FAMILLES: Famille[] = [
  {
    id: "c",
    label: "Consulter",
    sub: "Transcription et comptes rendus de consultation",
    color: "#6d35d3",
    line: "#d9c8fa",
    tint: "#f6f1fe",
    categories: ["Comptes rendus médicaux"],
    icone: '<svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="#6d35d3" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5.7" y="1.5" width="4.6" height="8" rx="2.3"/><path d="M3 7.5a5 5 0 0 0 10 0M8 12.5v2"/></svg>',
  },
  {
    id: "i",
    label: "Interpréter",
    sub: "Radiologie et anatomopathologie",
    color: "#006c96",
    line: "#b3dcec",
    tint: "#e8f5fa",
    categories: ["Radiologie","Anatomopathologie"],
    icone: '<svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="#006c96" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5V3a1 1 0 0 1 1-1h2M11 2h2a1 1 0 0 1 1 1v2M14 11v2a1 1 0 0 1-1 1h-2M5 14H3a1 1 0 0 1-1-1v-2M2 8h12"/></svg>',
  },
  {
    id: "p",
    label: "Prescrire et s’informer",
    sub: "Questions cliniques, médicament et littérature scientifique",
    color: "#08734f",
    line: "#b5e2d2",
    tint: "#e6f6ef",
    categories: ["Assistant médical","Aide à la prescription","Information sur le médicament","Littérature scientifique"],
    icone: '<svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="#08734f" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5l1.6 4.9 4.9 1.6-4.9 1.6L8 14.5 6.4 9.6 1.5 8l4.9-1.6z"/></svg>',
  },
  {
    id: "s",
    label: "Suivre et organiser",
    sub: "Télésurveillance, administratif et cabinet",
    color: "#a62a72",
    line: "#f0c6de",
    tint: "#fceef6",
    categories: ["Télésurveillance","Gestion administrative","Gestion de cabinet"],
    icone: '<svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="#a62a72" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="11" rx="2"/><path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3"/></svg>',
  },
];

/** Accueille une catégorie Prismic nouvelle, tant qu'elle n'est pas rangée ci-dessus. */
export const AUTRES: Famille = {
  id: 'a',
  label: 'Autres usages',
  sub: 'Les dernières solutions ajoutées',
  color: '#2c1fea',
  line: '#c9c5fa',
  tint: '#eceafd',
  categories: [],
  icone: '<svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="#2c1fea" stroke-width="1.4" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>',
};

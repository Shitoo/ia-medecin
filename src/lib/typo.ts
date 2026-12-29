/** Typographie française : apostrophes courbes et espaces insécables. */
export const typo = (texte: string) =>
  texte
    .replace(/'/g, '’')
    .replace(/ ([?!:;»%€])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(\d) (M[€$])/g, '$1\u00a0$2');

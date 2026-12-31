import type { TermeGlossaire } from '../contenu/types'

/** Mélange une liste (algorithme de Fisher-Yates). Renvoie une copie. */
export function melanger<T>(liste: T[], aleatoire: () => number = Math.random): T[] {
  const copie = [...liste]
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(aleatoire() * (i + 1))
    ;[copie[i], copie[j]] = [copie[j], copie[i]]
  }
  return copie
}

/** Met en minuscules et retire les accents : « Électricité » → « electricite ».
 *  Sert à chercher sans se soucier des accents ni des majuscules. */
export function normaliser(texte: string): string {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, "'")
    .toLowerCase()
    .trim()
}


/** Filtre le glossaire : cherche dans le mot, ses synonymes et sa définition.
 *  Les mots dont le nom correspond passent en premier. */
export function chercherGlossaire(termes: TermeGlossaire[], recherche: string): TermeGlossaire[] {
  const tries = [...termes].sort((a, b) => a.terme.localeCompare(b.terme, 'fr'))
  const q = normaliser(recherche)
  if (!q) return tries
  const dansNom = (t: TermeGlossaire) => [t.terme, ...(t.synonymes ?? [])].some((s) => normaliser(s).includes(q))
  const nom = tries.filter(dansNom)
  const definition = tries.filter((t) => !dansNom(t) && normaliser(t.definition).includes(q))
  return [...nom, ...definition]
}

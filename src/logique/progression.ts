/*
 * PROGRESSION — enregistrée dans le navigateur (localStorage), sans compte.
 * Fonctions « pures » : elles reçoivent un état et renvoient un NOUVEL état,
 * sans rien modifier. C'est plus simple à tester (voir tests/progression.test.ts).
 */
import type { Module } from '../contenu/types'
import type { ResultatExamen } from './entrainement'

export interface ResultatLecon {
  vue: boolean
  tentatives: number
  meilleur?: number // en pourcentage
  dernier?: number
}

export interface Erreur {
  lecon: string
  fois: number
  date: string
}

export interface Etat {
  version: 1
  lecons: Record<string, ResultatLecon>
  /** Questions ratées, par identifiant de question. */
  erreurs: Record<string, Erreur>
  /** Résultats des examens blancs (module 8). Absent dans les anciennes sauvegardes. */
  examens?: ResultatExamen[]
}

export interface Reponse {
  questionId: string
  correct: boolean
}

/** Score (%) à partir duquel une leçon est considérée comme réussie.
 *  Choisi « à la main » : ce n'est pas une règle officielle. */
export const SEUIL_REUSSITE = 80

const CLE = 'cap-electricien:progression'

export const etatVide = (): Etat => ({ version: 1, lecons: {}, erreurs: {} })

function resultat(etat: Etat, id: string): ResultatLecon {
  return etat.lecons[id] ?? { vue: false, tentatives: 0 }
}

export function marquerVue(etat: Etat, leconId: string): Etat {
  const r = resultat(etat, leconId)
  if (r.vue) return etat
  return { ...etat, lecons: { ...etat.lecons, [leconId]: { ...r, vue: true } } }
}

/** Met à jour la liste des erreurs : une bonne réponse retire la question,
 *  une mauvaise l'ajoute (ou augmente son compteur). */
function majErreurs(erreurs: Record<string, Erreur>, leconDe: (q: string) => string, reponses: Reponse[], date: string) {
  const suivant = { ...erreurs }
  for (const r of reponses) {
    if (r.correct) delete suivant[r.questionId]
    else suivant[r.questionId] = { lecon: leconDe(r.questionId), fois: (suivant[r.questionId]?.fois ?? 0) + 1, date }
  }
  return suivant
}

export function pourcentage(reponses: Reponse[]): number {
  if (reponses.length === 0) return 0
  return Math.round((reponses.filter((r) => r.correct).length / reponses.length) * 100)
}

export function enregistrerQuiz(etat: Etat, leconId: string, reponses: Reponse[], date = new Date().toISOString()): Etat {
  const r = resultat(etat, leconId)
  const score = pourcentage(reponses)
  return {
    ...etat,
    lecons: {
      ...etat.lecons,
      [leconId]: { ...r, vue: true, tentatives: r.tentatives + 1, dernier: score, meilleur: Math.max(score, r.meilleur ?? 0) },
    },
    erreurs: majErreurs(etat.erreurs, () => leconId, reponses, date),
  }
}

/** Révision des erreurs : ne change pas les scores des leçons. */
export function enregistrerRevision(etat: Etat, reponses: Reponse[], date = new Date().toISOString()): Etat {
  return { ...etat, erreurs: majErreurs(etat.erreurs, (q) => etat.erreurs[q]?.lecon ?? '', reponses, date) }
}

export function leconReussie(etat: Etat, leconId: string): boolean {
  return (etat.lecons[leconId]?.meilleur ?? 0) >= SEUIL_REUSSITE
}

export interface Avancement {
  total: number
  /** Leçons dont le quiz a atteint le seuil de réussite. */
  reussies: number
  /** Leçons ouvertes ou tentées, mais pas encore réussies. */
  commencees: number
  /** Pourcentage de leçons réussies (0 à 100). */
  pourcent: number
  /** Pourcentage de leçons commencées non réussies (pour la 2e couleur de la barre). */
  pourcentCommencees: number
}

function avancementDe(etat: Etat, ids: string[]): Avancement {
  const total = ids.length
  const reussies = ids.filter((id) => leconReussie(etat, id)).length
  const commencees = ids.filter((id) => !leconReussie(etat, id) && (etat.lecons[id]?.vue || (etat.lecons[id]?.tentatives ?? 0) > 0)).length
  const pc = (n: number) => (total ? Math.round((n / total) * 100) : 0)
  return { total, reussies, commencees, pourcent: pc(reussies), pourcentCommencees: pc(commencees) }
}

export function avancementModule(etat: Etat, module: Module): Avancement {
  return avancementDe(etat, module.lecons.map((l) => l.id))
}

/** Avancement sur toutes les leçons des modules disponibles. */
export function avancementGlobal(etat: Etat, modules: Module[]): Avancement & { scoreMoyen?: number; quizFaits: number } {
  const ids = modules.filter((m) => m.statut === 'disponible').flatMap((m) => m.lecons.map((l) => l.id))
  const meilleurs = ids.map((id) => etat.lecons[id]?.meilleur).filter((s): s is number => s !== undefined)
  return {
    ...avancementDe(etat, ids),
    quizFaits: meilleurs.length,
    scoreMoyen: meilleurs.length ? Math.round(meilleurs.reduce((a, b) => a + b, 0) / meilleurs.length) : undefined,
  }
}

/* ---------- Lecture / écriture dans le navigateur ---------- */

function estEtat(x: unknown): x is Etat {
  if (typeof x !== 'object' || x === null) return false
  const e = x as Record<string, unknown>
  return e.version === 1 && typeof e.lecons === 'object' && e.lecons !== null && typeof e.erreurs === 'object' && e.erreurs !== null && (e.examens === undefined || Array.isArray(e.examens))
}

/** Lit la progression. En cas de problème (navigation privée, données
 *  abîmées), on repart d'un état vide plutôt que de planter. */
export function charger(stockage: Pick<Storage, 'getItem'> | undefined = globalThis.localStorage): Etat {
  try {
    const brut = stockage?.getItem(CLE)
    if (!brut) return etatVide()
    const lu: unknown = JSON.parse(brut)
    return estEtat(lu) ? lu : etatVide()
  } catch {
    return etatVide()
  }
}

export function sauver(etat: Etat, stockage: Pick<Storage, 'setItem'> | undefined = globalThis.localStorage): boolean {
  try {
    stockage?.setItem(CLE, JSON.stringify(etat))
    return true
  } catch {
    return false
  }
}

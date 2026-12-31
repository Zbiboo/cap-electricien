/*
 * ENTRAÎNEMENT — révision par thème et examen blanc (module 8).
 * Fonctions « pures » : faciles à tester (voir tests/entrainement.test.ts).
 */
import type { Module, Question } from '../contenu/types'
import { melanger } from './outils'
import type { Erreur, Etat, Reponse } from './progression'

/** Une question avec la leçon et le module d'où elle vient. */
export interface QuestionTiree {
  question: Question
  leconId: string
  moduleId: string
}

/** Toutes les questions des modules choisis (seulement les modules disponibles). */
export function questionsDe(modules: Module[], ids?: string[]): QuestionTiree[] {
  return modules
    .filter((m) => m.statut === 'disponible' && (!ids || ids.includes(m.id)))
    .flatMap((m) => m.lecons.flatMap((l) => l.quiz.map((q) => ({ question: q, leconId: l.id, moduleId: m.id }))))
}

/** Révision par thème : n questions au hasard parmi les modules choisis. */
export function tirerTheme(modules: Module[], ids: string[], n: number, aleatoire: () => number = Math.random): QuestionTiree[] {
  return melanger(questionsDe(modules, ids), aleatoire).slice(0, n)
}

/** Examen blanc : n questions réparties équitablement entre tous les modules
 *  disponibles (on prend une question de chaque module à tour de rôle). */
export function tirerExamen(modules: Module[], n: number, aleatoire: () => number = Math.random): QuestionTiree[] {
  const parModule = modules
    .filter((m) => m.statut === 'disponible')
    .map((m) => melanger(questionsDe([m]), aleatoire))
  const tirees: QuestionTiree[] = []
  let tour = 0
  while (tirees.length < n && parModule.some((liste) => liste.length > tour)) {
    for (const liste of parModule) {
      if (tirees.length < n && liste[tour]) tirees.push(liste[tour])
    }
    tour++
  }
  // On mélange l'ordre final pour ne pas avoir module 1, module 2… dans l'ordre.
  return melanger(tirees, aleatoire)
}

/* ---------- Formats d'examen ---------- */

export interface FormatExamen {
  id: 'court' | 'complet'
  nom: string
  questions: number
  /** Durée en minutes. */
  minutes: number
}

/** Une minute par question : réglage choisi « à la main », pas une règle officielle. */
export const FORMATS: FormatExamen[] = [
  { id: 'court', nom: 'Examen court', questions: 20, minutes: 20 },
  { id: 'complet', nom: 'Examen complet', questions: 40, minutes: 40 },
]

/* ---------- Correction ---------- */

export interface ResultatModule {
  moduleId: string
  bonnes: number
  total: number
}

export interface Correction {
  bonnes: number
  total: number
  /** Note sur 20, arrondie au demi-point. */
  note: number
  parModule: ResultatModule[]
  reponses: Reponse[]
}

/** Arrondit au demi-point le plus proche (13,26 → 13,5). */
export const arrondiDemi = (x: number) => Math.round(x * 2) / 2

/** `choisies` : pour chaque question, le texte de la réponse choisie (absent = sans réponse, compté faux). */
export function corriger(tirees: QuestionTiree[], choisies: Record<string, string>): Correction {
  const reponses: Reponse[] = tirees.map(({ question }) => ({
    questionId: question.id,
    correct: question.choix.some((c) => c.correct && c.texte === choisies[question.id]),
  }))
  const parModule: ResultatModule[] = []
  tirees.forEach((t, i) => {
    let ligne = parModule.find((p) => p.moduleId === t.moduleId)
    if (!ligne) parModule.push((ligne = { moduleId: t.moduleId, bonnes: 0, total: 0 }))
    ligne.total++
    if (reponses[i].correct) ligne.bonnes++
  })
  parModule.sort((a, b) => a.moduleId.localeCompare(b.moduleId))
  const bonnes = reponses.filter((r) => r.correct).length
  const total = tirees.length
  return { bonnes, total, note: total ? arrondiDemi((bonnes / total) * 20) : 0, parModule, reponses }
}

/* ---------- Enregistrement ---------- */

export interface ResultatExamen {
  date: string
  format: FormatExamen['id']
  note: number
  bonnes: number
  total: number
  /** Temps réellement passé, en secondes. */
  duree: number
}

/** On garde les 20 derniers examens : assez pour voir ses progrès. Choisi à la main. */
export const MAX_EXAMENS = 20

/** Ajoute les questions ratées à « Mes erreurs », retire celles réussies. Ne touche pas aux scores des leçons. */
export function enregistrerEntrainement(etat: Etat, tirees: QuestionTiree[], reponses: Reponse[], date = new Date().toISOString()): Etat {
  const erreurs: Record<string, Erreur> = { ...etat.erreurs }
  for (const r of reponses) {
    const t = tirees.find((x) => x.question.id === r.questionId)
    if (!t) continue
    if (r.correct) delete erreurs[r.questionId]
    else erreurs[r.questionId] = { lecon: t.leconId, fois: (erreurs[r.questionId]?.fois ?? 0) + 1, date }
  }
  return { ...etat, erreurs }
}

export function enregistrerExamen(etat: Etat, tirees: QuestionTiree[], c: Correction, format: FormatExamen['id'], duree: number, date = new Date().toISOString()): Etat {
  const avecErreurs = enregistrerEntrainement(etat, tirees, c.reponses, date)
  const resultat: ResultatExamen = { date, format, note: c.note, bonnes: c.bonnes, total: c.total, duree }
  return { ...avecErreurs, examens: [...(etat.examens ?? []), resultat].slice(-MAX_EXAMENS) }
}

/** Affiche un temps en minutes:secondes (125 → « 2:05 »). */
export function minutesSecondes(secondes: number): string {
  const s = Math.max(0, Math.round(secondes))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

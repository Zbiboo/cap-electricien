/*
 * Vérifie le module 8 : tirage des questions, correction, enregistrement.
 */
import { describe, expect, it } from 'vitest'
import { MODULES } from '../src/contenu/modules'
import {
  arrondiDemi, corriger, enregistrerEntrainement, enregistrerExamen, FORMATS, MAX_EXAMENS, minutesSecondes, questionsDe, tirerExamen, tirerTheme,
} from '../src/logique/entrainement'
import { etatVide } from '../src/logique/progression'

/** Hasard « reproductible » pour des tests stables. */
function hasardFixe(graine = 1) {
  let x = graine
  return () => ((x = (x * 16807) % 2147483647) - 1) / 2147483646
}

describe('Tirage des questions', () => {
  it('révision par thème : seulement les modules choisis, sans doublon', () => {
    const t = tirerTheme(MODULES, ['m2', 'm5'], 15, hasardFixe())
    expect(t).toHaveLength(15)
    expect(new Set(t.map((q) => q.question.id)).size).toBe(15)
    for (const q of t) expect(['m2', 'm5']).toContain(q.moduleId)
  })
  it('« toutes » les questions d’un module', () => {
    const toutes = questionsDe(MODULES, ['m1'])
    expect(tirerTheme(MODULES, ['m1'], Infinity, hasardFixe())).toHaveLength(toutes.length)
  })
  it.each(FORMATS.map((f) => [f.id, f.questions] as const))('examen %s : %i questions, réparties entre tous les modules', (_id, n) => {
    const t = tirerExamen(MODULES, n, hasardFixe(7))
    expect(t).toHaveLength(n)
    expect(new Set(t.map((q) => q.question.id)).size).toBe(n)
    const cours = MODULES.filter((m) => m.statut === 'disponible')
    const compte = cours.map((m) => t.filter((q) => q.moduleId === m.id).length)
    // Répartition équitable : écart d'au plus 1 question entre modules.
    expect(Math.max(...compte) - Math.min(...compte)).toBeLessThanOrEqual(1)
  })
})

describe('Correction', () => {
  const t = tirerTheme(MODULES, ['m1'], 4, hasardFixe(3))
  const bonne = (i: number) => t[i].question.choix.find((c) => c.correct)!.texte
  const fausse = (i: number) => t[i].question.choix.find((c) => !c.correct)!.texte

  it('compte les bonnes réponses ; sans réponse = faux ; note sur 20', () => {
    const c = corriger(t, { [t[0].question.id]: bonne(0), [t[1].question.id]: bonne(1), [t[2].question.id]: fausse(2) })
    expect(c.bonnes).toBe(2)
    expect(c.total).toBe(4)
    expect(c.note).toBe(10)
    expect(c.parModule).toEqual([{ moduleId: 'm1', bonnes: 2, total: 4 }])
    expect(c.reponses.map((r) => r.correct)).toEqual([true, true, false, false])
  })
  it('arrondit la note au demi-point', () => {
    expect(arrondiDemi(13.26)).toBe(13.5)
    expect(arrondiDemi(13.2)).toBe(13)
  })
  it('affiche le temps en minutes:secondes', () => {
    expect(minutesSecondes(125)).toBe('2:05')
    expect(minutesSecondes(-3)).toBe('0:00')
  })
})

describe('Enregistrement', () => {
  const t = tirerTheme(MODULES, ['m3'], 2, hasardFixe(5))
  it('les questions ratées vont dans « Mes erreurs », avec leur leçon', () => {
    const e = enregistrerEntrainement(etatVide(), t, [{ questionId: t[0].question.id, correct: false }, { questionId: t[1].question.id, correct: true }])
    expect(Object.keys(e.erreurs)).toEqual([t[0].question.id])
    expect(e.erreurs[t[0].question.id].lecon).toBe(t[0].leconId)
    expect(e.lecons).toEqual({})
  })
  it('l’historique des examens garde les plus récents', () => {
    let e = etatVide()
    const c = corriger(t, {})
    for (let i = 0; i < MAX_EXAMENS + 3; i++) e = enregistrerExamen(e, t, c, 'court', 60, `2026-12-${String(i + 1).padStart(2, '0')}`)
    expect(e.examens).toHaveLength(MAX_EXAMENS)
    expect(e.examens!.at(-1)!.date).toBe(`2026-12-${MAX_EXAMENS + 3}`)
    expect(Object.keys(e.erreurs)).toHaveLength(2)
  })
})

import { describe, expect, it } from 'vitest'
import {
  avancementGlobal, avancementModule, charger, enregistrerQuiz, enregistrerRevision, etatVide, leconReussie, marquerVue, pourcentage, sauver,
} from '../src/logique/progression'
import { chercherGlossaire, melanger, normaliser } from '../src/logique/outils'
import { MODULES } from '../src/contenu/modules'
import { GLOSSAIRE } from '../src/contenu/glossaire'

const D = '2026-12-31T10:00:00.000Z'

describe('Progression', () => {
  it('calcule un pourcentage arrondi', () => {
    expect(pourcentage([])).toBe(0)
    expect(pourcentage([{ questionId: 'a', correct: true }, { questionId: 'b', correct: false }, { questionId: 'c', correct: true }])).toBe(67)
  })

  it('marque une leçon comme vue sans modifier l’état d’origine', () => {
    const e0 = etatVide()
    const e1 = marquerVue(e0, 'm1-l1')
    expect(e1.lecons['m1-l1'].vue).toBe(true)
    expect(e0.lecons['m1-l1']).toBeUndefined()
    expect(marquerVue(e1, 'm1-l1')).toBe(e1) // déjà vue : rien ne change
  })

  it('enregistre un quiz : score, meilleur score et erreurs', () => {
    let e = enregistrerQuiz(etatVide(), 'm1-l1', [
      { questionId: 'q1', correct: true },
      { questionId: 'q2', correct: false },
    ], D)
    expect(e.lecons['m1-l1']).toMatchObject({ tentatives: 1, dernier: 50, meilleur: 50, vue: true })
    expect(e.erreurs.q2).toEqual({ lecon: 'm1-l1', fois: 1, date: D })

    // 2e essai : moins bien → le meilleur score est conservé
    e = enregistrerQuiz(e, 'm1-l1', [{ questionId: 'q1', correct: false }, { questionId: 'q2', correct: false }], D)
    expect(e.lecons['m1-l1']).toMatchObject({ tentatives: 2, dernier: 0, meilleur: 50 })
    expect(e.erreurs.q2.fois).toBe(2)
    expect(e.erreurs.q1.fois).toBe(1)

    // 3e essai : tout juste → les erreurs disparaissent
    e = enregistrerQuiz(e, 'm1-l1', [{ questionId: 'q1', correct: true }, { questionId: 'q2', correct: true }], D)
    expect(e.erreurs).toEqual({})
    expect(leconReussie(e, 'm1-l1')).toBe(true)
  })

  it('la révision retire les questions réussies et garde la leçon d’origine', () => {
    let e = enregistrerQuiz(etatVide(), 'm2-l3', [{ questionId: 'a', correct: false }, { questionId: 'b', correct: false }], D)
    e = enregistrerRevision(e, [{ questionId: 'a', correct: true }, { questionId: 'b', correct: false }], D)
    expect(Object.keys(e.erreurs)).toEqual(['b'])
    expect(e.erreurs.b).toMatchObject({ lecon: 'm2-l3', fois: 2 })
    expect(e.lecons['m2-l3'].tentatives).toBe(1) // la révision ne compte pas comme un essai
  })

  it('calcule l’avancement d’un module : réussies et commencées', () => {
    const m1 = MODULES[0]
    const n = m1.lecons.length
    let e = enregistrerQuiz(etatVide(), m1.lecons[0].id, [{ questionId: 'x', correct: true }], D) // réussie
    e = marquerVue(e, m1.lecons[1].id) // seulement ouverte
    e = enregistrerQuiz(e, m1.lecons[2].id, [{ questionId: 'y', correct: false }], D) // tentée, ratée
    expect(avancementModule(e, m1)).toEqual({
      total: n, reussies: 1, commencees: 2,
      pourcent: Math.round(100 / n), pourcentCommencees: Math.round(200 / n),
    })
  })

  it('calcule l’avancement global sur les seuls modules disponibles', () => {
    const dispo = MODULES.filter((m) => m.statut === 'disponible')
    const total = dispo.reduce((t, m) => t + m.lecons.length, 0)
    const vide = avancementGlobal(etatVide(), MODULES)
    expect(vide).toMatchObject({ total, reussies: 0, commencees: 0, pourcent: 0, quizFaits: 0 })
    expect(vide.scoreMoyen).toBeUndefined()

    let e = enregistrerQuiz(etatVide(), MODULES[0].lecons[0].id, [{ questionId: 'a', correct: true }], D) // 100 %
    e = enregistrerQuiz(e, MODULES[1].lecons[0].id, [{ questionId: 'b', correct: true }, { questionId: 'c', correct: false }], D) // 50 %
    const g = avancementGlobal(e, MODULES)
    expect(g).toMatchObject({ reussies: 1, commencees: 1, quizFaits: 2, scoreMoyen: 75 })
  })
})

describe('Sauvegarde dans le navigateur', () => {
  function fauxStockage() {
    const donnees = new Map<string, string>()
    return { getItem: (k: string) => donnees.get(k) ?? null, setItem: (k: string, v: string) => void donnees.set(k, v) }
  }

  it('relit ce qui a été sauvé', () => {
    const s = fauxStockage()
    const e = enregistrerQuiz(etatVide(), 'm1-l2', [{ questionId: 'q', correct: false }], D)
    expect(sauver(e, s)).toBe(true)
    expect(charger(s)).toEqual(e)
  })

  it('repart de zéro si les données sont absentes ou abîmées', () => {
    expect(charger(fauxStockage())).toEqual(etatVide())
    expect(charger({ getItem: () => '{pas du json' })).toEqual(etatVide())
    expect(charger({ getItem: () => '{"version":2}' })).toEqual(etatVide())
    expect(charger({ getItem: () => { throw new Error('bloqué') } })).toEqual(etatVide())
  })

  it('ne plante pas si le navigateur refuse l’écriture', () => {
    expect(sauver(etatVide(), { setItem: () => { throw new Error('plein') } })).toBe(false)
  })
})

describe('Outils', () => {
  it('mélange sans perdre ni dupliquer d’élément', () => {
    const l = [1, 2, 3, 4, 5]
    const m = melanger(l)
    expect([...m].sort()).toEqual(l)
    expect(l).toEqual([1, 2, 3, 4, 5])
  })
  it('normalise accents et majuscules', () => {
    expect(normaliser('  Électrisation ')).toBe('electrisation')
    expect(normaliser('Loi d’Ohm')).toBe("loi d'ohm")
  })
  it('cherche dans le glossaire sans tenir compte des accents', () => {
    const r = chercherGlossaire(GLOSSAIRE, 'electrocution')
    expect(r[0].terme).toBe('Électrocution')
  })
  it('trouve un mot par son synonyme ou son symbole', () => {
    expect(chercherGlossaire(GLOSSAIRE, 'kwh')[0].terme).toBe('Kilowattheure')
    expect(chercherGlossaire(GLOSSAIRE, 'Ω')[0].terme).toBe('Ohm')
  })
  it('sans recherche, renvoie tout le glossaire trié', () => {
    const r = chercherGlossaire(GLOSSAIRE, '')
    expect(r.length).toBe(GLOSSAIRE.length)
    expect(r[0].terme.localeCompare(r[1].terme, 'fr')).toBeLessThan(0)
  })
})

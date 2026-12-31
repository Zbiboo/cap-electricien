/*
 * Vérifie que le CONTENU respecte les règles de l'application.
 * Si vous ajoutez une leçon et qu'un test échoue, le message dit quoi corriger.
 */
import { describe, expect, it } from 'vitest'
import { MODULES, TOUTES_LES_LECONS, trouverLecon } from '../src/contenu/modules'
import { GLOSSAIRE } from '../src/contenu/glossaire'
import { SOURCES_CAP, SOURCES_NORMES } from '../src/contenu/sources'
import { SCHEMAS } from '../src/schemas'

describe('Modules', () => {
  it('il y a 8 modules, numérotés de 1 à 8', () => {
    expect(MODULES.map((m) => m.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })
  it('les modules 1 à 7 sont des cours, le module 8 regroupe les outils de révision', () => {
    for (const m of MODULES) {
      expect(m.statut, m.titre).toBe(m.numero <= 7 ? 'disponible' : 'outils')
    }
  })
  it('un module disponible a des leçons, les autres n’en ont pas', () => {
    for (const m of MODULES) {
      if (m.statut === 'disponible') expect(m.lecons.length, m.titre).toBeGreaterThan(0)
      else expect(m.lecons.length, m.titre).toBe(0)
    }
  })
})

describe.each(TOUTES_LES_LECONS.map((l) => [l.id, l] as const))('Leçon %s', (_id, lecon) => {
  it('contient au moins un exemple du quotidien', () => {
    expect(lecon.blocs.some((b) => b.type === 'exemple')).toBe(true)
  })
  it('contient au moins un schéma, qui existe bien', () => {
    const schemas = lecon.blocs.filter((b) => b.type === 'schema')
    expect(schemas.length).toBeGreaterThan(0)
    for (const s of schemas) expect(Object.keys(SCHEMAS)).toContain(s.id)
  })
  it('a au moins 2 exercices corrigés pas à pas', () => {
    expect(lecon.exercices.length).toBeGreaterThanOrEqual(2)
    for (const ex of lecon.exercices) {
      expect(ex.etapes.length, ex.enonce).toBeGreaterThanOrEqual(2)
      expect(ex.reponse.trim(), ex.enonce).not.toBe('')
    }
  })
  it('a un quiz d’au moins 5 questions', () => {
    expect(lecon.quiz.length).toBeGreaterThanOrEqual(5)
  })
  it('chaque question a exactement une bonne réponse et explique chaque choix', () => {
    for (const q of lecon.quiz) {
      expect(q.choix.filter((c) => c.correct).length, q.question).toBe(1)
      expect(q.choix.length, q.question).toBeGreaterThanOrEqual(3)
      for (const c of q.choix) expect(c.explication.trim().length, `${q.question} → ${c.texte}`).toBeGreaterThan(10)
      const textes = q.choix.map((c) => c.texte)
      expect(new Set(textes).size, q.question).toBe(textes.length)
    }
  })
  it('les identifiants de questions commencent par celui de la leçon', () => {
    for (const q of lecon.quiz) expect(q.id.startsWith(`${lecon.id}-`), q.id).toBe(true)
  })
  it('la mise en gras ** est bien fermée partout', () => {
    const textes = JSON.stringify(lecon)
    for (const morceau of textes.split('"')) {
      expect((morceau.match(/\*\*/g) ?? []).length % 2, morceau).toBe(0)
    }
  })
})

describe('Identifiants', () => {
  it('les identifiants de leçons sont uniques', () => {
    const ids = TOUTES_LES_LECONS.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('les identifiants de questions sont uniques', () => {
    const ids = TOUTES_LES_LECONS.flatMap((l) => l.quiz.map((q) => q.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('Glossaire', () => {
  it('a au moins 40 mots, sans doublon', () => {
    const noms = GLOSSAIRE.map((t) => t.terme.toLowerCase())
    expect(noms.length).toBeGreaterThanOrEqual(40)
    expect(new Set(noms).size).toBe(noms.length)
  })
  it('chaque lien vers une leçon pointe vers une leçon existante', () => {
    for (const t of GLOSSAIRE) if (t.lecon) expect(trouverLecon(t.lecon), t.terme).toBeDefined()
  })
})

describe('Sources', () => {
  it('chaque source a une adresse web valide', () => {
    for (const s of [...SOURCES_CAP, ...SOURCES_NORMES]) expect(s.url).toMatch(/^https:\/\//)
  })
})

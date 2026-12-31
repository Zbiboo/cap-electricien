/*
 * Vérifie la calculette et les calculateurs de la page « Calculs ».
 */
import { describe, expect, it } from 'vitest'
import { calculer, choixProtection, energie, formater, lireNombre, ohm, terreMax } from '../src/logique/calculs'

describe('Calculette', () => {
  it.each([
    ['2 + 3 × 4', 14],
    ['(2 + 3) × 4', 20],
    ['10 ÷ 4', 2.5],
    ['2,5 × 2', 5],
    ['√9 + 3²', 12],
    ['−3 + 5', 2],
    ['230 * 16', 3680],
    ['9000 / (√3 × 400)', 9000 / (Math.sqrt(3) * 400)],
  ])('%s = %d', (expr, attendu) => {
    expect(calculer(expr)).toBeCloseTo(attendu)
  })
  it.each([[''], ['2 +'], ['(2'], ['abc'], ['1 ÷ 0']])('« %s » ne donne pas de résultat', (expr) => {
    expect(calculer(expr)).toBeUndefined()
  })
})

describe('Lecture et affichage des nombres', () => {
  it('lit la virgule française', () => {
    expect(lireNombre('2,5')).toBe(2.5)
    expect(lireNombre(' 1 500 ')).toBe(1500)
    expect(lireNombre('')).toBeUndefined()
    expect(lireNombre('abc')).toBeUndefined()
  })
  it('affiche à la française', () => {
    expect(formater(1234.5)).toBe('1 234,5')
    expect(formater(0.0304)).toBe('0,03')
  })
})

describe('Loi d’Ohm et puissance', () => {
  it('U et R → I et P (exemple de la leçon)', () => {
    const r = ohm({ U: 230, R: 46 })!
    expect(r.I).toBeCloseTo(5)
    expect(r.P).toBeCloseTo(1150)
    expect(r.etapes).toHaveLength(2)
  })
  it.each([
    [{ U: 230, I: 10 }, { R: 23, P: 2300 }],
    [{ U: 230, P: 2300 }, { I: 10, R: 23 }],
    [{ I: 10, R: 23 }, { U: 230, P: 2300 }],
    [{ I: 10, P: 2300 }, { U: 230, R: 23 }],
    [{ R: 23, P: 2300 }, { U: 230, I: 10 }],
  ])('toutes les paires donnent le même résultat', (donnees, attendu) => {
    const r = ohm(donnees)!
    for (const [k, v] of Object.entries(attendu)) expect(r[k as 'U']).toBeCloseTo(v)
  })
  it('il faut exactement deux grandeurs', () => {
    expect(ohm({ U: 230 })).toBeUndefined()
    expect(ohm({ U: 230, I: 1, R: 230 })).toBeUndefined()
  })
})

describe('Énergie, protection, terre', () => {
  it('énergie et coût', () => {
    const r = energie(2000, 1.5, 0.2)
    expect(r.kwh).toBe(3)
    expect(r.cout).toBeCloseTo(0.6)
  })
  it('plaque de cuisson 7 200 W → 32 A → 6 mm² (exercice du module 6)', () => {
    const r = choixProtection(7200, 'mono')
    expect(r.ib).toBeCloseTo(31.3, 1)
    expect(r.calibre).toBe(32)
    expect(r.section).toBe('6 mm²')
  })
  it('radiateur triphasé 9 000 W → environ 13 A → 16 A, section non donnée', () => {
    const r = choixProtection(9000, 'tri')
    expect(r.ib).toBeCloseTo(13, 0)
    expect(r.calibre).toBe(16)
    expect(r.section).toBeUndefined()
  })
  it('calibre sans association vérifiée (25 A) → pas de section', () => {
    expect(choixProtection(5000, 'mono').calibre).toBe(25)
    expect(choixProtection(5000, 'mono').section).toBeUndefined()
  })
  it('résistance de terre maximale', () => {
    expect(terreMax(500).r).toBeCloseTo(100)
    expect(terreMax(30).r).toBeCloseTo(1666.67, 1)
  })
})

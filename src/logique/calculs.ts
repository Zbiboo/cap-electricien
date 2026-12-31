/*
 * CALCULS — la calculette et les calculateurs de la page « Calculs ».
 * Fonctions pures, testées dans tests/calculs.test.ts.
 * Chaque calculateur renvoie aussi les ÉTAPES du calcul, pour apprendre
 * la méthode (et pas seulement obtenir un résultat).
 */

/** Lit un nombre tapé en français : « 2,5 » ou « 2.5 », espaces acceptés. Vide → undefined. */
export function lireNombre(texte: string): number | undefined {
  const t = texte.replace(/\s/g, '').replace(',', '.')
  if (t === '') return undefined
  const n = Number(t)
  return Number.isFinite(n) ? n : undefined
}

/** Affiche un nombre à la française, sans décimales inutiles : 1234,5 → « 1 234,5 ». */
export function formater(n: number, decimales = 2): string {
  if (!Number.isFinite(n)) return '—'
  const d = Math.abs(n) < 1 && n !== 0 ? Math.max(decimales, 3) : decimales
  return n.toLocaleString('fr-FR', { maximumFractionDigits: d }).replace(/\u202f/g, ' ')
}

/* ================= Calculette ================= */

/*
 * On n'utilise PAS eval() (dangereux et imprévisible) : un petit « analyseur »
 * lit l'expression caractère par caractère, en respectant les priorités :
 *   1. parenthèses, √ et ²   2. × et ÷   3. + et −
 */
export function calculer(expression: string): number | undefined {
  const s = expression.replace(/\s/g, '').replace(/,/g, '.').replace(/[x*]/g, '×').replace(/[/:]/g, '÷').replace(/-/g, '−')
  let i = 0

  function nombre(): number {
    const debut = i
    while (i < s.length && /[0-9.]/.test(s[i])) i++
    if (debut === i) throw new Error('nombre attendu')
    const n = Number(s.slice(debut, i))
    if (!Number.isFinite(n)) throw new Error('nombre invalide')
    return n
  }
  function facteur(): number {
    let v: number
    if (s[i] === '−') { i++; return -facteur() }
    if (s[i] === '+') { i++; return facteur() }
    if (s[i] === '√') { i++; v = Math.sqrt(facteur()) }
    else if (s[i] === '(') {
      i++
      v = somme()
      if (s[i] !== ')') throw new Error('parenthèse')
      i++
    } else v = nombre()
    while (s[i] === '²') { i++; v = v * v }
    return v
  }
  function produit(): number {
    let v = facteur()
    while (s[i] === '×' || s[i] === '÷') {
      const op = s[i++]
      const d = facteur()
      v = op === '×' ? v * d : v / d
    }
    return v
  }
  function somme(): number {
    let v = produit()
    while (s[i] === '+' || s[i] === '−') {
      const op = s[i++]
      const d = produit()
      v = op === '+' ? v + d : v - d
    }
    return v
  }

  if (s === '') return undefined
  try {
    const v = somme()
    return i === s.length && Number.isFinite(v) ? v : undefined
  } catch {
    return undefined
  }
}

/* ================= Loi d'Ohm et puissance ================= */

export interface Grandeurs { U?: number; I?: number; R?: number; P?: number }
export interface ResultatOhm { U: number; I: number; R: number; P: number; etapes: string[] }

const f = (n: number) => formater(n, 3)

/** On donne exactement deux grandeurs parmi U, I, R, P : on calcule les deux autres. */
export function ohm(g: Grandeurs): ResultatOhm | undefined {
  const connues = (['U', 'I', 'R', 'P'] as const).filter((k) => g[k] !== undefined)
  if (connues.length !== 2) return undefined
  const { U, I, R, P } = g
  const cle = connues.join('')
  switch (cle) {
    case 'UI': return { U: U!, I: I!, R: U! / I!, P: U! * I!, etapes: [`R = U ÷ I = ${f(U!)} ÷ ${f(I!)} = ${f(U! / I!)} Ω`, `P = U × I = ${f(U!)} × ${f(I!)} = ${f(U! * I!)} W`] }
    case 'UR': return { U: U!, R: R!, I: U! / R!, P: (U! * U!) / R!, etapes: [`I = U ÷ R = ${f(U!)} ÷ ${f(R!)} = ${f(U! / R!)} A`, `P = U × I = ${f(U!)} × ${f(U! / R!)} = ${f((U! * U!) / R!)} W`] }
    case 'UP': return { U: U!, P: P!, I: P! / U!, R: (U! * U!) / P!, etapes: [`I = P ÷ U = ${f(P!)} ÷ ${f(U!)} = ${f(P! / U!)} A`, `R = U ÷ I = ${f(U!)} ÷ ${f(P! / U!)} = ${f((U! * U!) / P!)} Ω`] }
    case 'IR': return { I: I!, R: R!, U: R! * I!, P: R! * I! * I!, etapes: [`U = R × I = ${f(R!)} × ${f(I!)} = ${f(R! * I!)} V`, `P = U × I = ${f(R! * I!)} × ${f(I!)} = ${f(R! * I! * I!)} W`] }
    case 'IP': return { I: I!, P: P!, U: P! / I!, R: P! / (I! * I!), etapes: [`U = P ÷ I = ${f(P!)} ÷ ${f(I!)} = ${f(P! / I!)} V`, `R = U ÷ I = ${f(P! / I!)} ÷ ${f(I!)} = ${f(P! / (I! * I!))} Ω`] }
    case 'RP': {
      const i = Math.sqrt(P! / R!)
      return { R: R!, P: P!, I: i, U: R! * i, etapes: [`P = R × I², donc I = √(P ÷ R) = √(${f(P!)} ÷ ${f(R!)}) = ${f(i)} A`, `U = R × I = ${f(R!)} × ${f(i)} = ${f(R! * i)} V`] }
    }
  }
  return undefined
}

/* ================= Énergie et coût ================= */

export interface ResultatEnergie { wh: number; kwh: number; cout?: number; etapes: string[] }

export function energie(puissanceW: number, heures: number, prixKwh?: number): ResultatEnergie {
  const wh = puissanceW * heures
  const kwh = wh / 1000
  const etapes = [`E = P × t = ${f(puissanceW)} W × ${f(heures)} h = ${f(wh)} Wh`, `${f(wh)} Wh ÷ 1 000 = ${f(kwh)} kWh`]
  if (prixKwh === undefined) return { wh, kwh, etapes }
  const cout = kwh * prixKwh
  return { wh, kwh, cout, etapes: [...etapes, `Coût = ${f(kwh)} kWh × ${f(prixKwh)} € = ${formater(cout, 2)} €`] }
}

/* ================= Disjoncteur et section ================= */

/** Calibres usuels de disjoncteurs (en A). */
export const CALIBRES = [2, 10, 16, 20, 25, 32, 40, 50, 63]

/** Associations du logement vues au module 6 (cuivre, monophasé). Les autres calibres ne sont pas donnés :
 *  ils dépendent des tableaux de la norme, que nous n'avons pas pu lire. */
export const SECTION_PAR_CALIBRE: Record<number, string> = { 10: '1,5 mm²', 16: '1,5 mm²', 20: '2,5 mm²', 32: '6 mm²' }

export interface ResultatProtection { ib: number; calibre?: number; section?: string; etapes: string[] }

export function choixProtection(puissanceW: number, reseau: 'mono' | 'tri', cosPhi = 1): ResultatProtection {
  const ib = reseau === 'mono' ? puissanceW / (230 * cosPhi) : puissanceW / (Math.sqrt(3) * 400 * cosPhi)
  const etapes = [
    reseau === 'mono'
      ? `Ib = P ÷ (U × cos φ) = ${f(puissanceW)} ÷ (230 × ${f(cosPhi)}) = ${f(ib)} A`
      : `Ib = P ÷ (√3 × U × cos φ) = ${f(puissanceW)} ÷ (1,732 × 400 × ${f(cosPhi)}) = ${f(ib)} A`,
  ]
  const calibre = CALIBRES.find((c) => c >= ib)
  if (calibre === undefined) return { ib, etapes: [...etapes, 'Courant trop élevé pour les calibres usuels : étude à faire par un professionnel.'] }
  etapes.push(`Calibre normalisé juste au-dessus : In = ${calibre} A (car Ib ≤ In)`)
  const section = reseau === 'mono' ? SECTION_PAR_CALIBRE[calibre] : undefined
  if (section) etapes.push(`Association du logement : ${calibre} A → ${section} (In ≤ Iz)`)
  return { ib, calibre, section, etapes }
}

/* ================= Résistance de terre ================= */

/** R maximale = tension limite ÷ sensibilité du différentiel. */
export function terreMax(sensibiliteMa: number, tensionLimite = 50): { r: number; etapes: string[] } {
  const a = sensibiliteMa / 1000
  const r = tensionLimite / a
  return { r, etapes: [`${f(sensibiliteMa)} mA = ${f(a)} A`, `R ≤ ${tensionLimite} V ÷ ${f(a)} A = ${f(r)} Ω`] }
}

/* ================= Conversions ================= */

export interface Conversion { id: string; nom: string; de: string; vers: string; facteur: number }

export const CONVERSIONS: Conversion[] = [
  { id: 'ma-a', nom: 'Courant', de: 'mA', vers: 'A', facteur: 0.001 },
  { id: 'a-ma', nom: 'Courant', de: 'A', vers: 'mA', facteur: 1000 },
  { id: 'w-kw', nom: 'Puissance', de: 'W', vers: 'kW', facteur: 0.001 },
  { id: 'kw-w', nom: 'Puissance', de: 'kW', vers: 'W', facteur: 1000 },
  { id: 'kohm-ohm', nom: 'Résistance', de: 'kΩ', vers: 'Ω', facteur: 1000 },
  { id: 'ohm-kohm', nom: 'Résistance', de: 'Ω', vers: 'kΩ', facteur: 0.001 },
  { id: 'wh-kwh', nom: 'Énergie', de: 'Wh', vers: 'kWh', facteur: 0.001 },
  { id: 'min-h', nom: 'Temps', de: 'min', vers: 'h', facteur: 1 / 60 },
  { id: 'kv-v', nom: 'Tension', de: 'kV', vers: 'V', facteur: 1000 },
]

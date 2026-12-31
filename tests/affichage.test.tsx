/*
 * Affiche chaque page « pour de faux » (rendu en texte, sans navigateur) et
 * vérifie qu'aucune ne plante et que les éléments importants sont présents.
 */
import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import App from '../src/App'
import { MODULES, TOUTES_LES_LECONS } from '../src/contenu/modules'

const rendu = (...segments: string[]) => renderToString(<App adresseInitiale={segments} />)

describe('Pages', () => {
  it('accueil : modules, mention « à venir » et avertissement de sécurité', () => {
    const html = rendu()
    for (const m of MODULES) expect(html).toContain(m.titre)
    expect(html.match(/à venir/g)?.length).toBeGreaterThanOrEqual(1)
    expect(html).toContain('ni une habilitation')
    expect(html).toContain('jamais sous tension')
  })

  it.each(TOUTES_LES_LECONS.map((l) => [l.id]))('leçon %s : contenu, schéma, exercices, quiz', (id) => {
    const html = rendu('lecon', id)
    expect(html).toContain('<svg')
    expect(html).toContain('Exercices corrigés')
    expect(html).toContain(`#/quiz/${id}`)
  })

  it.each(TOUTES_LES_LECONS.map((l) => [l.id]))('quiz %s : la première question s’affiche', (id) => {
    const html = rendu('quiz', id)
    expect(html.replace(/<!-- -->/g, '')).toContain('Question 1 / ')
  })

  it.each([['module', 'm1'], ['module', 'm2'], ['module', 'm3'], ['module', 'm4'], ['module', 'm5'], ['module', 'm6'], ['module', 'm7'], ['erreurs'], ['revision'], ['glossaire'], ['cap']])('page %s %s', (...s) => {
    expect(() => rendu(...(s as string[]))).not.toThrow()
  })

  it('un module « à venir » n’est pas accessible', () => {
    expect(rendu('module', 'm8')).toContain('Page introuvable')
  })

  it('la page du CAP affiche les sources', () => {
    const html = rendu('cap')
    expect(html).toContain('francecompetences.fr')
    expect(html).toContain('NF C 15-100')
    expect(html).toContain('EP1')
  })
})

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
  it('accueil : tous les modules, lien vers les révisions et avertissement de sécurité', () => {
    const html = rendu()
    for (const m of MODULES) expect(html).toContain(m.titre)
    expect(html).toContain('#/entrainement')
    expect(html).not.toContain('à venir')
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

  it.each([['module', 'm1'], ['module', 'm2'], ['module', 'm3'], ['module', 'm4'], ['module', 'm5'], ['module', 'm6'], ['module', 'm7'], ['entrainement'], ['calculs'], ['fiches'], ['examen', 'court'], ['examen', 'complet'], ['theme', 'm1+m6', '10'], ['erreurs'], ['revision'], ['glossaire'], ['cap']])('page %s %s', (...s) => {
    expect(() => rendu(...(s as string[]))).not.toThrow()
  })

  it('une adresse inconnue affiche « Page introuvable »', () => {
    expect(rendu('module', 'm8')).toContain('Page introuvable')
    expect(rendu('examen', 'xxl')).toContain('Page introuvable')
    expect(rendu('theme', 'm42', '10')).toContain('Page introuvable')
  })

  it('révision par thème : la première question s’affiche', () => {
    expect(rendu('theme', 'm2', '10').replace(/<!-- -->/g, '')).toContain('Question 1 / 10')
  })

  it('examen blanc : les consignes s’affichent avant le chronomètre', () => {
    const html = rendu('examen', 'complet').replace(/<!-- -->/g, '')
    expect(html).toContain('40 questions')
    expect(html).toContain('Démarrer le chronomètre')
  })

  it('fiches : toutes les leçons avec leur « à retenir »', () => {
    const html = rendu('fiches')
    for (const l of TOUTES_LES_LECONS) expect(html).toContain(`#/lecon/${l.id}`)
  })

  it('la page du CAP affiche les sources', () => {
    const html = rendu('cap')
    expect(html).toContain('francecompetences.fr')
    expect(html).toContain('NF C 15-100')
    expect(html).toContain('EP1')
  })
})

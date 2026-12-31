/*
 * LISTE DES MODULES DU PARCOURS
 * Pour ajouter une leçon : créer son fichier dans le dossier du module,
 * l'importer ici et l'ajouter dans `lecons`. Pour ouvrir un module : passer
 * son statut à 'disponible'.
 */
import type { Lecon, Module } from './types'

import m1l1 from './module-1/01-tension'
import m1l2 from './module-1/02-courant'
import m1l3 from './module-1/03-resistance'
import m1l4 from './module-1/04-loi-ohm'
import m1l5 from './module-1/05-puissance'
import m1l6 from './module-1/06-energie'

import m2l1 from './module-2/01-dangers'
import m2l2 from './module-2/02-accident'
import m2l3 from './module-2/03-consignation'
import m2l4 from './module-2/04-habilitation'

import m3l1 from './module-3/01-cables'
import m3l2 from './module-3/02-appareillage'
import m3l3 from './module-3/03-outillage'
import m3l4 from './module-3/04-multimetre'
import m3l5 from './module-3/05-pince-vat'

import m4l1 from './module-4/01-serie'
import m4l2 from './module-4/02-parallele'
import m4l3 from './module-4/03-mixte'
import m4l4 from './module-4/04-symboles'
import m4l5 from './module-4/05-lire-schema'

import m5l1 from './module-5/01-prises'
import m5l2 from './module-5/02-simple-allumage'
import m5l3 from './module-5/03-va-et-vient'
import m5l4 from './module-5/04-telerupteur'
import m5l5 from './module-5/05-cabler-controler'
import m6l1 from './module-6/01-disjoncteur'
import m6l2 from './module-6/02-differentiel'
import m6l3 from './module-6/03-terre'
import m6l4 from './module-6/04-tableau'
import m6l5 from './module-6/05-sections'
import m7l1 from './module-7/01-triphase'
import m7l2 from './module-7/02-moteur'
import m7l3 from './module-7/03-commande-moteur'
import m7l4 from './module-7/04-domotique'
import m7l5 from './module-7/05-depannage'

export const MODULES: Module[] = [
  {
    id: 'm1', numero: 1, titre: 'Les bases',
    description: 'Tension, courant, résistance, loi d’Ohm, puissance et énergie.',
    statut: 'disponible', lecons: [m1l1, m1l2, m1l3, m1l4, m1l5, m1l6],
  },
  {
    id: 'm2', numero: 2, titre: 'La sécurité',
    description: 'Dangers du courant, accident électrique, consignation, habilitation.',
    statut: 'disponible', lecons: [m2l1, m2l2, m2l3, m2l4],
  },
  {
    id: 'm3', numero: 3, titre: 'Composants, outils et mesures',
    description: 'Câbles, appareillage, outillage, multimètre, pince ampèremétrique et VAT.',
    statut: 'disponible', lecons: [m3l1, m3l2, m3l3, m3l4, m3l5],
  },
  {
    id: 'm4', numero: 4, titre: 'Circuits et schémas',
    description: 'Montages série, parallèle et mixtes, symboles, lecture de schémas.',
    statut: 'disponible', lecons: [m4l1, m4l2, m4l3, m4l4, m4l5],
  },
  {
    id: 'm5', numero: 5, titre: 'Les circuits de la maison',
    description: 'Prises, simple allumage, va-et-vient, télérupteur, câblage et contrôles.',
    statut: 'disponible', lecons: [m5l1, m5l2, m5l3, m5l4, m5l5],
  },
  {
    id: 'm6', numero: 6, titre: 'Les protections',
    description: 'Disjoncteur, différentiel, terre, tableau, sections de câbles.',
    statut: 'disponible', lecons: [m6l1, m6l2, m6l3, m6l4, m6l5],
  },
  {
    id: 'm7', numero: 7, titre: 'Pour aller plus loin',
    description: 'Triphasé, moteurs, domotique, dépannage.',
    statut: 'disponible', lecons: [m7l1, m7l2, m7l3, m7l4, m7l5],
  },
  {
    id: 'm8', numero: 8, titre: 'Révision et examen blanc',
    description: 'Fiches « à retenir », révisions par thème et examen blanc chronométré.',
    statut: 'outils', lecons: [],
  },
]

export const TOUTES_LES_LECONS: Lecon[] = MODULES.flatMap((m) => m.lecons)

export function trouverLecon(id: string): { lecon: Lecon; module: Module } | undefined {
  for (const module of MODULES) {
    const lecon = module.lecons.find((l) => l.id === id)
    if (lecon) return { lecon, module }
  }
  return undefined
}

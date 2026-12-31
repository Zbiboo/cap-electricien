/*
 * FORME DU CONTENU PÉDAGOGIQUE
 * ----------------------------
 * Ce fichier décrit à quoi doit ressembler une leçon, un exercice, une question
 * de quiz. Si vous oubliez un champ en écrivant une leçon, TypeScript (et la
 * commande `npm test`) vous le signalera.
 *
 * Mise en forme dans les textes : **mot** s'affiche en gras.
 */

import type { SchemaId } from '../schemas'

/** Un « bloc » est un morceau de leçon. Une leçon est une suite de blocs. */
export type Bloc =
  | { type: 'texte'; texte: string }
  | { type: 'titre'; texte: string }
  | { type: 'liste'; items: string[] }
  /** Une formule mise en valeur, avec l'explication de chaque lettre. */
  | { type: 'formule'; formule: string; legende: string[] }
  /** Exemple tiré de la vie quotidienne. */
  | { type: 'exemple'; titre: string; texte: string }
  /** Un schéma dessiné (voir src/schemas). */
  | { type: 'schema'; id: SchemaId; legende: string }
  /** Mise en garde de sécurité. */
  | { type: 'attention'; texte: string }
  /** Information dont la source n'est pas certaine : à vérifier. */
  | { type: 'aVerifier'; texte: string }

export interface Exercice {
  enonce: string
  /** Correction pas à pas : une étape par ligne. */
  etapes: string[]
  reponse: string
}

export interface Choix {
  texte: string
  correct?: boolean
  /**
   * Pour une mauvaise réponse : pourquoi c'est faux (l'erreur qu'on a faite).
   * Pour la bonne réponse : pourquoi c'est juste.
   */
  explication: string
}

export interface Question {
  /** Identifiant unique, ex. « m1-l4-q2 ». Ne pas le changer une fois publié
   *  (il sert à retrouver vos erreurs enregistrées). */
  id: string
  question: string
  choix: Choix[]
}

export interface Lecon {
  id: string
  titre: string
  /** Ce que l'on saura faire à la fin. */
  objectif: string
  /** Durée indicative en minutes. */
  duree: number
  blocs: Bloc[]
  aRetenir: string[]
  exercices: Exercice[]
  quiz: Question[]
}

export interface Module {
  id: string
  numero: number
  titre: string
  description: string
  /** « a-venir » : affiché mais pas encore rédigé.
   *  « outils » : pas de leçons, mais des outils de révision (module 8). */
  statut: 'disponible' | 'a-venir' | 'outils'
  lecons: Lecon[]
}

export interface TermeGlossaire {
  terme: string
  definition: string
  /** Autres façons d'écrire ou de chercher ce mot. */
  synonymes?: string[]
  /** Leçon où ce mot est expliqué. */
  lecon?: string
}

export interface Source {
  titre: string
  url: string
  /** Ce que cette source nous apprend. */
  apport: string
  /** Date de consultation. */
  consulte: string
}

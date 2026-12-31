import { Fragment, createContext, useContext, type ReactNode } from 'react'
import type { Bloc } from '../contenu/types'
import { SCHEMAS } from '../schemas'
import type { Etat } from '../logique/progression'

/* ---------- Progression partagée entre toutes les pages ---------- */

export interface ContexteProgression {
  etat: Etat
  modifier: (f: (e: Etat) => Etat) => void
}
export const Progression = createContext<ContexteProgression | null>(null)
export function useProgression(): ContexteProgression {
  const c = useContext(Progression)
  if (!c) throw new Error('useProgression doit être utilisé dans <Progression.Provider>')
  return c
}

/* ---------- Texte avec **gras** ---------- */

export function Texte({ children }: { children: string }) {
  const morceaux = children.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {morceaux.map((m, i) =>
        m.startsWith('**') && m.endsWith('**') ? <strong key={i}>{m.slice(2, -2)}</strong> : <Fragment key={i}>{m}</Fragment>,
      )}
    </>
  )
}

/* ---------- Schéma ---------- */

export function Schema({ id, legende }: { id: keyof typeof SCHEMAS; legende: string }) {
  const Dessin = SCHEMAS[id]
  return (
    <figure className="schema">
      <Dessin />
      <figcaption>
        <Texte>{legende}</Texte>
      </figcaption>
    </figure>
  )
}

/* ---------- Un bloc de leçon ---------- */

export function BlocVue({ bloc }: { bloc: Bloc }) {
  switch (bloc.type) {
    case 'texte':
      return <p><Texte>{bloc.texte}</Texte></p>
    case 'titre':
      return <h3>{bloc.texte}</h3>
    case 'liste':
      return (
        <ul>
          {bloc.items.map((it) => <li key={it}><Texte>{it}</Texte></li>)}
        </ul>
      )
    case 'formule':
      return (
        <div className="formule">
          <div className="formule-texte">{bloc.formule}</div>
          <ul>{bloc.legende.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      )
    case 'exemple':
      return (
        <aside className="encart encart-exemple">
          <div className="encart-titre">🏠 Exemple : {bloc.titre}</div>
          <p><Texte>{bloc.texte}</Texte></p>
        </aside>
      )
    case 'schema':
      return <Schema id={bloc.id} legende={bloc.legende} />
    case 'attention':
      return (
        <aside className="encart encart-attention" role="note">
          <div className="encart-titre">⚠️ Sécurité</div>
          <p><Texte>{bloc.texte}</Texte></p>
        </aside>
      )
    case 'aVerifier':
      return (
        <aside className="encart encart-verifier" role="note">
          <div className="encart-titre">🔎 À vérifier / limites de cette leçon</div>
          <p><Texte>{bloc.texte}</Texte></p>
        </aside>
      )
  }
}

/* ---------- Divers ---------- */

export function Lien({ vers, children, className }: { vers: string; children: ReactNode; className?: string }) {
  return <a href={`#${vers}`} className={className}>{children}</a>
}

export function Barre({ pourcent, label }: { pourcent: number; label: string }) {
  return (
    <div className="barre" role="progressbar" aria-valuenow={pourcent} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="barre-remplie" style={{ width: `${pourcent}%` }} />
    </div>
  )
}

export function AvertissementSecurite({ court = false }: { court?: boolean }) {
  if (court) {
    return (
      <p className="avert-court">
        ⚠️ Cette application ne remplace ni une formation pratique ni une habilitation électrique. On ne travaille
        jamais sous tension pour s’entraîner.
      </p>
    )
  }
  return (
    <aside className="encart encart-attention avertissement" role="note">
      <div className="encart-titre">⚠️ À lire avant de commencer</div>
      <ul>
        <li>Cette application aide à <strong>comprendre</strong>. Elle ne remplace <strong>ni une formation pratique</strong> encadrée, <strong>ni une habilitation électrique</strong>.</li>
        <li>On ne travaille <strong>jamais sous tension</strong> pour s’entraîner. Pour manipuler, utilisez des piles ou une alimentation de très basse tension, sous la conduite d’un formateur.</li>
        <li>L’électricité du secteur (230 V) peut tuer.</li>
      </ul>
    </aside>
  )
}

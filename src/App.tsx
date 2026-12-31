import { useCallback, useEffect, useState } from 'react'
import { AvertissementSecurite, Progression } from './composants/communs'
import { charger, sauver, type Etat } from './logique/progression'
import {
  Accueil, Introuvable, PageCap, PageEntrainement, PageErreurs, PageExamen, PageFiches, PageGlossaire, PageLecon, PageModule, PageQuiz,
  PageRevision, PageTheme,
} from './pages/pages'
import { PageCalculs } from './pages/calculs'

/*
 * NAVIGATION « par dièse » (hash) : l'adresse ressemble à  …/#/lecon/m1-l1.
 * Avantage : marche sans serveur, même en ouvrant le site depuis un dossier.
 */
function lireAdresse(): string[] {
  return window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
}

export function choisirPage(segments: string[]) {
  const [page, id, extra] = segments
  switch (page) {
    case undefined: return <Accueil />
    case 'module': return <PageModule id={id ?? ''} />
    case 'lecon': return <PageLecon key={id} id={id ?? ''} />
    case 'quiz': return <PageQuiz key={id} id={id ?? ''} />
    case 'erreurs': return <PageErreurs />
    case 'revision': return <PageRevision />
    case 'glossaire': return <PageGlossaire />
    case 'cap': return <PageCap />
    case 'calculs': return <PageCalculs />
    case 'entrainement': return <PageEntrainement />
    case 'fiches': return <PageFiches />
    case 'theme': return <PageTheme key={segments.join('/')} ids={id ?? ''} nombre={extra ?? '20'} />
    case 'examen': return <PageExamen key={id} format={id ?? ''} />
    default: return <Introuvable />
  }
}

const MENU = [
  { vers: '', label: 'Parcours', icone: '🧭' },
  { vers: 'erreurs', label: 'Mes erreurs', icone: '🔁' },
  { vers: 'calculs', label: 'Calculs', icone: '🧮' },
  { vers: 'glossaire', label: 'Glossaire', icone: '📖' },
  { vers: 'cap', label: 'Le CAP', icone: '🎓' },
]

export default function App({ adresseInitiale }: { adresseInitiale?: string[] }) {
  const [segments, setSegments] = useState<string[]>(() => adresseInitiale ?? lireAdresse())
  const [etat, setEtat] = useState<Etat>(() => charger())

  useEffect(() => {
    const surChangement = () => {
      setSegments(lireAdresse())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', surChangement)
    return () => window.removeEventListener('hashchange', surChangement)
  }, [])

  const modifier = useCallback((f: (e: Etat) => Etat) => {
    setEtat((ancien) => {
      const nouveau = f(ancien)
      if (nouveau !== ancien) sauver(nouveau)
      return nouveau
    })
  }, [])

  const nbErreurs = Object.keys(etat.erreurs).length
  const actif = segments[0] === 'revision' ? 'erreurs' : ['module', 'lecon', 'quiz', 'entrainement', 'fiches', 'theme', 'examen'].includes(segments[0] ?? '') ? '' : segments[0] ?? ''

  return (
    <Progression.Provider value={{ etat, modifier }}>
      <header className="entete">
        <a href="#/" className="logo">⚡ CAP Élec</a>
        <nav className="menu" aria-label="Menu principal">
          {MENU.map((m) => (
            <a key={m.vers} href={`#/${m.vers}`} className={actif === m.vers ? 'actif' : ''} aria-current={actif === m.vers ? 'page' : undefined}>
              <span aria-hidden>{m.icone}</span> {m.label}
              {m.vers === 'erreurs' && nbErreurs > 0 && <span className="compteur">{nbErreurs}</span>}
            </a>
          ))}
        </nav>
      </header>
      <main className="contenu">{choisirPage(segments)}</main>
      <footer className="pied">
        <AvertissementSecurite court />
        <p className="petit discret">Progression enregistrée dans ce navigateur uniquement, sans compte.</p>
      </footer>
    </Progression.Provider>
  )
}

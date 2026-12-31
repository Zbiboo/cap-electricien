import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Choix } from '../contenu/types'
import { MODULES } from '../contenu/modules'
import { corriger, minutesSecondes, type Correction, type QuestionTiree } from '../logique/entrainement'
import { melanger } from '../logique/outils'
import { Barre, Lien, Texte } from './communs'

interface Props {
  tirees: QuestionTiree[]
  minutes: number
  /** Appelé une seule fois, quand l'examen est terminé (à la main ou temps écoulé). */
  onFin: (c: Correction, dureeSecondes: number) => void
  suite: ReactNode
}

/*
 * EXAMEN BLANC : contrairement au quiz, on ne voit pas la correction après
 * chaque question. On peut revenir en arrière et changer d'avis, comme sur
 * une copie. La correction s'affiche à la fin, ou quand le temps est écoulé.
 */
export function Examen({ tirees, minutes, onFin, suite }: Props) {
  const [choixMelanges] = useState<Choix[][]>(() => tirees.map((t) => melanger(t.question.choix)))
  const [debut] = useState(() => Date.now())
  const [maintenant, setMaintenant] = useState(() => Date.now())
  const [index, setIndex] = useState(0)
  const [choisies, setChoisies] = useState<Record<string, string>>({})
  const [resultat, setResultat] = useState<{ c: Correction; duree: number } | null>(null)
  const termine = useRef(false)

  const restant = minutes * 60 - (maintenant - debut) / 1000

  function terminer() {
    if (termine.current) return
    termine.current = true
    const duree = Math.min(minutes * 60, Math.round((Date.now() - debut) / 1000))
    const c = corriger(tirees, choisies)
    setResultat({ c, duree })
    onFin(c, duree)
    window.scrollTo?.(0, 0)
  }

  // Le chronomètre : on met l'heure à jour chaque seconde.
  useEffect(() => {
    if (resultat) return
    const minuteur = setInterval(() => setMaintenant(Date.now()), 1000)
    return () => clearInterval(minuteur)
  }, [resultat])

  // Temps écoulé : on ramasse la copie automatiquement.
  useEffect(() => {
    if (!resultat && restant <= 0) terminer()
  })

  if (tirees.length === 0) return <p>Aucune question disponible.</p>

  if (resultat) return <ResultatExamenVue tirees={tirees} choisies={choisies} c={resultat.c} duree={resultat.duree} suite={suite} />

  const t = tirees[index]
  const choix = choixMelanges[index]
  const nbRepondues = Object.keys(choisies).length
  const presqueFini = restant < 120

  function demanderFin() {
    const sansReponse = tirees.length - nbRepondues
    const message = sansReponse > 0
      ? `Il reste ${sansReponse} question${sansReponse > 1 ? 's' : ''} sans réponse (comptées fausses). Terminer quand même ?`
      : 'Rendre votre copie et voir la correction ?'
    if (window.confirm(message)) terminer()
  }

  return (
    <div className="examen">
      <div className={`chrono ${presqueFini ? 'chrono-alerte' : ''}`} role="timer" aria-live={presqueFini ? 'polite' : 'off'}>
        <span>⏱ {minutesSecondes(restant)}</span>
        <span className="petit">{nbRepondues} / {tirees.length} répondues</span>
      </div>

      <div className="quiz-compteur">Question {index + 1} / {tirees.length}</div>
      <h3 className="quiz-question"><Texte>{t.question.question}</Texte></h3>
      <div className="choix-liste" role="radiogroup" aria-label="Réponses possibles">
        {choix.map((c) => {
          const actif = choisies[t.question.id] === c.texte
          return (
            <button
              key={c.texte}
              className={`choix ${actif ? 'choix-selectionne' : ''}`}
              role="radio"
              aria-checked={actif}
              onClick={() => setChoisies((s) => ({ ...s, [t.question.id]: c.texte }))}
            >
              <Texte>{c.texte}</Texte>
            </button>
          )
        })}
      </div>

      <div className="actions">
        <button className="bouton bouton-second" onClick={() => setIndex(index - 1)} disabled={index === 0}>← Précédente</button>
        {index + 1 < tirees.length
          ? <button className="bouton" onClick={() => setIndex(index + 1)}>Suivante →</button>
          : <button className="bouton" onClick={demanderFin}>Rendre ma copie</button>}
      </div>

      <details className="plan-examen">
        <summary>Aller à une question</summary>
        <div className="grille-questions">
          {tirees.map((q, i) => (
            <button
              key={q.question.id}
              className={`num-question ${choisies[q.question.id] ? 'num-repondue' : ''} ${i === index ? 'num-actuelle' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Question ${i + 1}${choisies[q.question.id] ? ', répondue' : ''}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </details>
      <p><button className="bouton bouton-second" onClick={demanderFin}>Terminer l’examen maintenant</button></p>
    </div>
  )
}

function ResultatExamenVue({ tirees, choisies, c, duree, suite }: { tirees: QuestionTiree[]; choisies: Record<string, string>; c: Correction; duree: number; suite: ReactNode }) {
  const ratees = tirees.filter((_, i) => !c.reponses[i].correct)
  const titreModule = (id: string) => MODULES.find((m) => m.id === id)
  return (
    <div className="quiz-fin">
      <div className={`score ${c.note >= 14 ? 'score-bon' : c.note >= 10 ? 'score-moyen' : 'score-faible'}`}>
        {String(c.note).replace('.', ',')} / 20
      </div>
      <p>{c.bonnes} bonnes réponses sur {c.total}, en {minutesSecondes(duree)}.</p>
      <p>
        {c.note >= 14 && 'Très bon résultat ! Vos connaissances sont solides.'}
        {c.note >= 10 && c.note < 14 && 'Au-dessus de la moyenne. Revoyez les modules les plus faibles ci-dessous.'}
        {c.note < 10 && 'En dessous de la moyenne : reprenez les leçons des modules les plus faibles, puis retentez.'}
      </p>

      <h3>Résultat par module</h3>
      <div className="par-module">
        {c.parModule.map((p) => {
          const m = titreModule(p.moduleId)
          const pc = Math.round((p.bonnes / p.total) * 100)
          return (
            <div key={p.moduleId} className="ligne-module">
              <span className="petit">
                {m ? <Lien vers={`/module/${m.id}`}>{m.numero}. {m.titre}</Lien> : p.moduleId} — {p.bonnes} / {p.total}
              </span>
              <Barre pourcent={pc} label={`Module ${m?.numero} : ${pc} %`} />
            </div>
          )
        })}
      </div>

      {ratees.length > 0 && (
        <>
          <h3>Correction des erreurs</h3>
          <p className="discret">Ces questions sont ajoutées à « Mes erreurs ».</p>
          {ratees.map(({ question, leconId }) => {
            const bonne = question.choix.find((x) => x.correct)!
            const donnee = question.choix.find((x) => x.texte === choisies[question.id])
            return (
              <div key={question.id} className="carte ratee">
                <p><strong><Texte>{question.question}</Texte></strong></p>
                {donnee
                  ? <p>❌ <Texte>{donnee.texte}</Texte> — <span className="discret"><Texte>{donnee.explication}</Texte></span></p>
                  : <p>❌ <em>Pas de réponse</em></p>}
                <p>✅ <Texte>{bonne.texte}</Texte> — <span className="discret"><Texte>{bonne.explication}</Texte></span></p>
                <p className="petit"><Lien vers={`/lecon/${leconId}`}>Revoir la leçon</Lien></p>
              </div>
            )
          })}
        </>
      )}
      <div className="actions">{suite}</div>
    </div>
  )
}

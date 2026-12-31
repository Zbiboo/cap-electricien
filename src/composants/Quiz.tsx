import { useState, type ReactNode } from 'react'
import type { Choix, Question } from '../contenu/types'
import { melanger } from '../logique/outils'
import { pourcentage, type Reponse } from '../logique/progression'
import { Texte } from './communs'

interface Props {
  questions: Question[]
  /** Appelé une seule fois, à la fin du quiz. */
  onFin: (reponses: Reponse[]) => void
  /** Ce qu'on affiche sous le résultat final (boutons…). */
  suite: ReactNode
}

interface QuestionMelangee {
  question: Question
  choix: Choix[]
}

export function Quiz({ questions, onFin, suite }: Props) {
  // On mélange l'ordre des réponses une seule fois, au démarrage.
  const [liste] = useState<QuestionMelangee[]>(() => questions.map((q) => ({ question: q, choix: melanger(q.choix) })))
  const [index, setIndex] = useState(0)
  const [choisi, setChoisi] = useState<number | null>(null)
  const [reponses, setReponses] = useState<Reponse[]>([])
  const [fini, setFini] = useState(false)

  if (liste.length === 0) return <p>Aucune question.</p>

  if (fini) {
    const score = pourcentage(reponses)
    const ratees = liste.filter((q) => !reponses.find((r) => r.questionId === q.question.id)?.correct)
    return (
      <div className="quiz-fin">
        <div className={`score ${score >= 80 ? 'score-bon' : score >= 50 ? 'score-moyen' : 'score-faible'}`}>
          {reponses.filter((r) => r.correct).length} / {reponses.length} — {score} %
        </div>
        <p>
          {score === 100 && 'Parfait ! Tout est juste.'}
          {score >= 80 && score < 100 && 'Très bien ! Leçon réussie.'}
          {score >= 50 && score < 80 && 'Pas mal. Relisez la leçon et retentez pour atteindre 80 %.'}
          {score < 50 && 'Relisez tranquillement la leçon et refaites les exercices, puis réessayez. C’est normal au début !'}
        </p>
        {ratees.length > 0 && (
          <>
            <h3>À revoir</h3>
            <p className="discret">Ces questions sont ajoutées à « Mes erreurs » pour les réviser plus tard.</p>
            {ratees.map(({ question, choix }) => {
              const bonne = choix.find((c) => c.correct)!
              return (
                <div key={question.id} className="carte ratee">
                  <p><strong><Texte>{question.question}</Texte></strong></p>
                  <p>✅ <Texte>{bonne.texte}</Texte></p>
                  <p className="discret"><Texte>{bonne.explication}</Texte></p>
                </div>
              )
            })}
          </>
        )}
        <div className="actions">{suite}</div>
      </div>
    )
  }

  const { question, choix } = liste[index]
  const repondu = choisi !== null
  const juste = repondu && choix[choisi].correct === true
  const bonne = choix.find((c) => c.correct)!

  function choisir(i: number) {
    if (repondu) return
    setChoisi(i)
    setReponses((r) => [...r, { questionId: question.id, correct: choix[i].correct === true }])
  }

  function suivante() {
    if (index + 1 < liste.length) {
      setIndex(index + 1)
      setChoisi(null)
    } else {
      setFini(true)
      onFin(reponses)
    }
  }

  return (
    <div className="quiz">
      <div className="quiz-compteur">Question {index + 1} / {liste.length}</div>
      <h3 className="quiz-question"><Texte>{question.question}</Texte></h3>
      <div className="choix-liste" role="group" aria-label="Réponses possibles">
        {choix.map((c, i) => {
          let etat = ''
          if (repondu) {
            if (c.correct) etat = 'choix-bon'
            else if (i === choisi) etat = 'choix-faux'
            else etat = 'choix-neutre'
          }
          return (
            <button key={c.texte} className={`choix ${etat}`} onClick={() => choisir(i)} disabled={repondu} aria-pressed={i === choisi}>
              <Texte>{c.texte}</Texte>
            </button>
          )
        })}
      </div>
      {repondu && (
        <div className={`retour ${juste ? 'retour-bon' : 'retour-faux'}`} aria-live="polite">
          {juste ? (
            <p><strong>✅ Bonne réponse.</strong> <Texte>{choix[choisi].explication}</Texte></p>
          ) : (
            <>
              <p><strong>❌ Pas tout à fait.</strong> <Texte>{choix[choisi].explication}</Texte></p>
              <p><strong>La bonne réponse :</strong> <Texte>{bonne.texte}</Texte>. <Texte>{bonne.explication}</Texte></p>
            </>
          )}
          <button className="bouton" onClick={suivante} autoFocus>
            {index + 1 < liste.length ? 'Question suivante →' : 'Voir mon résultat'}
          </button>
        </div>
      )}
    </div>
  )
}

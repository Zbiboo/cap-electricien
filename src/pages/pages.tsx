import { useEffect, useMemo, useState } from 'react'
import { MODULES, TOUTES_LES_LECONS, trouverLecon } from '../contenu/modules'
import { GLOSSAIRE } from '../contenu/glossaire'
import { EPREUVES, POINTS_A_VERIFIER, SOURCES_CAP, SOURCES_NORMES } from '../contenu/sources'
import type { Question, Source } from '../contenu/types'
import { AideInstallation, AvertissementSecurite, Barre, BlocVue, Lien, Texte, useProgression } from '../composants/communs'
import { Quiz } from '../composants/Quiz'
import { Examen } from '../composants/Examen'
import { FORMATS, enregistrerEntrainement, enregistrerExamen, minutesSecondes, questionsDe, tirerExamen, tirerTheme } from '../logique/entrainement'
import { chercherGlossaire } from '../logique/outils'
import {
  SEUIL_REUSSITE, avancementGlobal, avancementModule, enregistrerQuiz, enregistrerRevision, etatVide, leconReussie, marquerVue,
} from '../logique/progression'

/* ================= Accueil : le parcours ================= */

export function Accueil() {
  const { etat, modifier } = useProgression()
  const nbErreurs = Object.keys(etat.erreurs).length
  const disponibles = MODULES.filter((m) => m.statut === 'disponible')
  const prochaine = TOUTES_LES_LECONS.find((l) => !leconReussie(etat, l.id))
  const g = avancementGlobal(etat, MODULES)
  // Déjà commencé : on montre d'abord la progression. Première visite : d'abord l'avertissement.
  const debute = Object.keys(etat.lecons).length > 0

  return (
    <>
      <section className="intro">
        <h1>Apprendre l’électricité, pas à pas</h1>
        <p>
          Un parcours pour partir de zéro et préparer le <strong>CAP Électricien</strong>. Chaque leçon explique les mots
          techniques, montre un schéma, propose des exercices corrigés et un quiz.
        </p>
        {prochaine && (
          <Lien vers={`/lecon/${prochaine.id}`} className="bouton bouton-grand">
            {Object.keys(etat.lecons).length === 0 ? 'Commencer la première leçon' : 'Continuer'} : {prochaine.titre} →
          </Lien>
        )}
      </section>

      {debute ? (
        <>
      <section className="carte ma-progression" aria-labelledby="titre-progression">
        <h2 id="titre-progression">Ma progression</h2>
        <div className="progression-chiffre">
          <strong>{g.pourcent} %</strong>
          <span className="discret"> du parcours disponible réussi</span>
        </div>
        <Barre pourcent={g.pourcent} secondaire={g.pourcentCommencees} label="Avancement global" />
        <p className="legende-barre petit">
          <span className="legende-item"><span className="pastille-legende legende-ok" aria-hidden /> {g.reussies} réussie{g.reussies > 1 ? 's' : ''}</span>
          <span className="legende-item"><span className="pastille-legende legende-commencee" aria-hidden /> {g.commencees} commencée{g.commencees > 1 ? 's' : ''}</span>
          <span className="legende-item"><span className="pastille-legende legende-vide" aria-hidden /> {g.total - g.reussies - g.commencees} à découvrir</span>
        </p>
        <div className="stats">
          <div><strong>{g.reussies} / {g.total}</strong><span>leçons réussies</span></div>
          <div><strong>{g.quizFaits}</strong><span>quiz faits</span></div>
          <div><strong>{g.scoreMoyen !== undefined ? `${g.scoreMoyen} %` : '–'}</strong><span>meilleur score moyen</span></div>
          <div><strong>{nbErreurs}</strong><span>questions à revoir</span></div>
        </div>
      </section>

      {nbErreurs > 0 && (
        <Lien vers="/erreurs" className="carte carte-lien bandeau-erreurs">
          🔁 Vous avez <strong>{nbErreurs}</strong> question{nbErreurs > 1 ? 's' : ''} à revoir dans « Mes erreurs ».
        </Lien>
      )}

      <AvertissementSecurite />
      <AideInstallation />

        </>
      ) : (
        <>
      <AvertissementSecurite />
      <AideInstallation />

      <section className="carte ma-progression" aria-labelledby="titre-progression">
        <h2 id="titre-progression">Ma progression</h2>
        <div className="progression-chiffre">
          <strong>{g.pourcent} %</strong>
          <span className="discret"> du parcours disponible réussi</span>
        </div>
        <Barre pourcent={g.pourcent} secondaire={g.pourcentCommencees} label="Avancement global" />
        <p className="legende-barre petit">
          <span className="legende-item"><span className="pastille-legende legende-ok" aria-hidden /> {g.reussies} réussie{g.reussies > 1 ? 's' : ''}</span>
          <span className="legende-item"><span className="pastille-legende legende-commencee" aria-hidden /> {g.commencees} commencée{g.commencees > 1 ? 's' : ''}</span>
          <span className="legende-item"><span className="pastille-legende legende-vide" aria-hidden /> {g.total - g.reussies - g.commencees} à découvrir</span>
        </p>
        <div className="stats">
          <div><strong>{g.reussies} / {g.total}</strong><span>leçons réussies</span></div>
          <div><strong>{g.quizFaits}</strong><span>quiz faits</span></div>
          <div><strong>{g.scoreMoyen !== undefined ? `${g.scoreMoyen} %` : '–'}</strong><span>meilleur score moyen</span></div>
          <div><strong>{nbErreurs}</strong><span>questions à revoir</span></div>
        </div>
      </section>

        </>
      )}

      <h2>Le parcours</h2>
      <div className="grille-modules">
        {MODULES.map((m) => {
          const a = avancementModule(etat, m)
          const dispo = m.statut === 'disponible'
          const contenu = (
            <>
              <div className="module-entete">
                <span className="module-numero">{m.numero}</span>
                <span className="module-titre">{m.titre}</span>
                {!dispo && <span className="etiquette">à venir</span>}
              </div>
              <p className="discret">{m.description}</p>
              {dispo && (
                <>
                  <Barre pourcent={a.pourcent} secondaire={a.pourcentCommencees} label={`Avancement du module ${m.numero}`} />
                  <p className="petit">
                    {a.reussies} / {a.total} réussie{a.reussies > 1 ? 's' : ''}
                    {a.commencees > 0 && ` · ${a.commencees} commencée${a.commencees > 1 ? 's' : ''}`}
                    {a.reussies === a.total && ' 🎉'}
                  </p>
                </>
              )}
            </>
          )
          if (m.statut === 'outils') {
            const dernier = etat.examens?.at(-1)
            return (
              <Lien key={m.id} vers="/entrainement" className="carte carte-lien">
                <div className="module-entete">
                  <span className="module-numero">{m.numero}</span>
                  <span className="module-titre">{m.titre}</span>
                </div>
                <p className="discret">{m.description}</p>
                <p className="petit">
                  {dernier ? `Dernier examen blanc : ${String(dernier.note).replace('.', ',')} / 20` : 'Pas encore d’examen blanc'}
                </p>
              </Lien>
            )
          }
          return dispo ? (
            <Lien key={m.id} vers={`/module/${m.id}`} className="carte carte-lien">{contenu}</Lien>
          ) : (
            <div key={m.id} className="carte carte-inactive" aria-disabled="true">{contenu}</div>
          )
        })}
      </div>
      <p className="petit discret">
        Une leçon est « réussie » quand son quiz atteint {SEUIL_REUSSITE} % ou plus.
        {MODULES.some((m) => m.statut === 'a-venir') && ` ${disponibles.length} modules de cours sont disponibles ; les autres arrivent un par un.`}
      </p>
      <details className="reinit">
        <summary>Effacer ma progression</summary>
        <p>Vos scores et vos erreurs sont enregistrés uniquement dans ce navigateur, sur cet appareil.</p>
        <button
          className="bouton bouton-danger"
          onClick={() => {
            if (window.confirm('Effacer toute votre progression ? Cette action est définitive.')) modifier(() => etatVide())
          }}
        >
          Tout effacer
        </button>
      </details>
    </>
  )
}

/* ================= Un module : la liste de ses leçons ================= */

function BarreModule({ etat, module }: { etat: ReturnType<typeof useProgression>['etat']; module: (typeof MODULES)[number] }) {
  const a = avancementModule(etat, module)
  return (
    <div className="carte">
      <div className="progression-chiffre"><strong>{a.pourcent} %</strong><span className="discret"> du module réussi</span></div>
      <Barre pourcent={a.pourcent} secondaire={a.pourcentCommencees} label={`Avancement du module ${module.numero}`} />
      <p className="petit discret">{a.reussies} / {a.total} leçons réussies{a.commencees > 0 && ` · ${a.commencees} commencée${a.commencees > 1 ? 's' : ''}`}</p>
    </div>
  )
}

export function PageModule({ id }: { id: string }) {
  const { etat } = useProgression()
  const module = MODULES.find((m) => m.id === id)
  if (!module || module.statut !== 'disponible') return <Introuvable />
  return (
    <>
      <Lien vers="/" className="retour-lien">← Le parcours</Lien>
      <h1>Module {module.numero} : {module.titre}</h1>
      <p>{module.description}</p>
      <BarreModule etat={etat} module={module} />
      <ol className="liste-lecons">
        {module.lecons.map((l) => {
          const r = etat.lecons[l.id]
          const ok = leconReussie(etat, l.id)
          return (
            <li key={l.id}>
              <Lien vers={`/lecon/${l.id}`} className="carte carte-lien lecon-ligne">
                <span className={`pastille ${ok ? 'pastille-ok' : r?.vue ? 'pastille-vue' : ''}`} aria-hidden>
                  {ok ? '✓' : ''}
                </span>
                <span className="lecon-infos">
                  <span className="lecon-titre">{l.titre}</span>
                  <span className="petit discret">
                    ≈ {l.duree} min
                    {r?.meilleur !== undefined && ` · meilleur score ${r.meilleur} %`}
                    {ok ? ' · réussie' : r?.vue ? ' · commencée' : ''}
                  </span>
                </span>
              </Lien>
            </li>
          )
        })}
      </ol>
    </>
  )
}

/* ================= Une leçon ================= */

export function PageLecon({ id }: { id: string }) {
  const { modifier } = useProgression()
  const trouve = trouverLecon(id)
  useEffect(() => {
    if (trouve) modifier((e) => marquerVue(e, id))
  }, [id])
  if (!trouve) return <Introuvable />
  const { lecon, module } = trouve
  const position = module.lecons.indexOf(lecon)

  return (
    <article className="lecon">
      <Lien vers={`/module/${module.id}`} className="retour-lien">← Module {module.numero} : {module.titre}</Lien>
      <p className="petit discret">Leçon {position + 1} / {module.lecons.length} · ≈ {lecon.duree} min</p>
      <h1>{lecon.titre}</h1>
      <p className="objectif"><strong>Objectif :</strong> {lecon.objectif}</p>

      {lecon.blocs.map((b, i) => <BlocVue key={i} bloc={b} />)}

      <section className="a-retenir">
        <h2>📌 À retenir</h2>
        <ul>{lecon.aRetenir.map((r) => <li key={r}><Texte>{r}</Texte></li>)}</ul>
      </section>

      <section>
        <h2>✏️ Exercices corrigés</h2>
        <p className="petit discret">Besoin de vérifier un calcul ? <Lien vers="/calculs">🧮 Ouvrir la page Calculs</Lien></p>
        <p className="discret">Cherchez d’abord sur un papier, puis ouvrez la correction.</p>
        {lecon.exercices.map((ex, i) => (
          <div key={i} className="carte exercice">
            <p><strong>Exercice {i + 1}.</strong> <Texte>{ex.enonce}</Texte></p>
            <details>
              <summary>Voir la correction pas à pas</summary>
              <ol>{ex.etapes.map((e, j) => <li key={j}><Texte>{e}</Texte></li>)}</ol>
              <p className="reponse"><strong>Réponse :</strong> <Texte>{ex.reponse}</Texte></p>
            </details>
          </div>
        ))}
      </section>

      <section className="carte appel-quiz">
        <h2>🎯 Quiz</h2>
        <p>{lecon.quiz.length} questions. Chaque erreur est expliquée.</p>
        <Lien vers={`/quiz/${lecon.id}`} className="bouton bouton-grand">Faire le quiz</Lien>
      </section>
    </article>
  )
}

/* ================= Le quiz d'une leçon ================= */

export function PageQuiz({ id }: { id: string }) {
  const { modifier } = useProgression()
  const [essai, setEssai] = useState(0)
  const trouve = trouverLecon(id)
  if (!trouve) return <Introuvable />
  const { lecon, module } = trouve
  const suivante = module.lecons[module.lecons.indexOf(lecon) + 1]

  return (
    <>
      <Lien vers={`/lecon/${lecon.id}`} className="retour-lien">← Revenir à la leçon</Lien>
      <h1>Quiz : {lecon.titre}</h1>
      <Quiz
        key={essai}
        questions={lecon.quiz}
        onFin={(reponses) => modifier((e) => enregistrerQuiz(e, lecon.id, reponses))}
        suite={
          <>
            <button className="bouton bouton-second" onClick={() => setEssai(essai + 1)}>Recommencer</button>
            <Lien vers={`/lecon/${lecon.id}`} className="bouton bouton-second">Relire la leçon</Lien>
            {suivante ? (
              <Lien vers={`/lecon/${suivante.id}`} className="bouton">Leçon suivante →</Lien>
            ) : (
              <Lien vers="/" className="bouton">Retour au parcours</Lien>
            )}
          </>
        }
      />
    </>
  )
}

/* ================= Mes erreurs ================= */

function questionsRatees(ids: string[]): { question: Question; leconTitre: string; leconId: string }[] {
  const res: { question: Question; leconTitre: string; leconId: string }[] = []
  for (const l of TOUTES_LES_LECONS) {
    for (const q of l.quiz) if (ids.includes(q.id)) res.push({ question: q, leconTitre: l.titre, leconId: l.id })
  }
  return res
}

export function PageErreurs() {
  const { etat } = useProgression()
  const ratees = questionsRatees(Object.keys(etat.erreurs))
  return (
    <>
      <h1>Mes erreurs</h1>
      <p>
        Chaque question ratée dans un quiz arrive ici. Quand vous y répondez juste en révision, elle disparaît de la
        liste.
      </p>
      {ratees.length === 0 ? (
        <div className="carte">
          <p>🎉 Aucune question à revoir pour l’instant.</p>
          <Lien vers="/" className="bouton">Retour au parcours</Lien>
        </div>
      ) : (
        <>
          <Lien vers="/revision" className="bouton bouton-grand">Réviser mes {ratees.length} question{ratees.length > 1 ? 's' : ''} →</Lien>
          <ul className="liste-erreurs">
            {ratees.map(({ question, leconTitre, leconId }) => (
              <li key={question.id} className="carte">
                <p><Texte>{question.question}</Texte></p>
                <p className="petit discret">
                  <Lien vers={`/lecon/${leconId}`}>{leconTitre}</Lien> · ratée {etat.erreurs[question.id].fois} fois
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}

export function PageRevision() {
  const { etat, modifier } = useProgression()
  // On fige la liste au début de la révision (sinon elle changerait pendant qu'on répond).
  const [questions] = useState(() => questionsRatees(Object.keys(etat.erreurs)).map((r) => r.question))
  if (questions.length === 0) {
    return (
      <div className="carte">
        <p>Rien à réviser pour l’instant.</p>
        <Lien vers="/" className="bouton">Retour au parcours</Lien>
      </div>
    )
  }
  return (
    <>
      <Lien vers="/erreurs" className="retour-lien">← Mes erreurs</Lien>
      <h1>Révision de mes erreurs</h1>
      <Quiz
        questions={questions}
        onFin={(reponses) => modifier((e) => enregistrerRevision(e, reponses))}
        suite={
          <>
            <Lien vers="/erreurs" className="bouton bouton-second">Voir ce qu’il reste à revoir</Lien>
            <Lien vers="/" className="bouton">Retour au parcours</Lien>
          </>
        }
      />
    </>
  )
}

/* ================= Module 8 : révision et examen blanc ================= */

const MODULES_COURS = MODULES.filter((m) => m.statut === 'disponible')

export function PageEntrainement() {
  const { etat } = useProgression()
  const [choisis, setChoisis] = useState<string[]>([])
  const [nombre, setNombre] = useState(20)
  const nbDispo = questionsDe(MODULES, choisis).length
  const examens = [...(etat.examens ?? [])].reverse()
  const meilleure = examens.length ? Math.max(...examens.map((e) => e.note)) : undefined
  const basculer = (id: string) => setChoisis((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  return (
    <>
      <Lien vers="/" className="retour-lien">← Le parcours</Lien>
      <h1>Module 8 : Révision et examen blanc</h1>
      <p>
        Trois outils pour réviser tout ce que vous avez appris : les fiches « à retenir », des séries de questions par
        thème, et un examen blanc chronométré.
      </p>
      <div className="encart encart-exemple">
        <p>
          <strong>Bon à savoir :</strong> le vrai CAP n’est pas un questionnaire à choix multiples. Ses épreuves (EP1,
          EP2, EP3, voir <Lien vers="/cap">Le CAP</Lien>) se passent en atelier et à l’écrit, sur dossier. Cet examen blanc vérifie vos
          <strong> connaissances</strong> ; il ne remplace ni les travaux pratiques ni les sujets d’entraînement de votre formation.
        </p>
      </div>

      <section className="carte">
        <h2>📝 Fiches « à retenir »</h2>
        <p>L’essentiel de chaque leçon sur une seule page, à relire ou à imprimer.</p>
        <Lien vers="/fiches" className="bouton">Ouvrir les fiches</Lien>
      </section>

      <section className="carte">
        <h2>🎯 Révision par thème</h2>
        <p>Choisissez un ou plusieurs modules : les questions sont tirées au hasard, avec la correction après chaque réponse.</p>
        <fieldset className="choix-modules">
          <legend className="petit discret">Modules</legend>
          {MODULES_COURS.map((m) => (
            <label key={m.id} className="case">
              <input type="checkbox" checked={choisis.includes(m.id)} onChange={() => basculer(m.id)} />
              {m.numero}. {m.titre}
            </label>
          ))}
        </fieldset>
        <div className="actions">
          <button className="bouton bouton-second" onClick={() => setChoisis(choisis.length === MODULES_COURS.length ? [] : MODULES_COURS.map((m) => m.id))}>
            {choisis.length === MODULES_COURS.length ? 'Tout décocher' : 'Tout cocher'}
          </button>
          <label className="case">
            Nombre de questions :{' '}
            <select value={nombre} onChange={(e) => setNombre(Number(e.target.value))}>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={0}>toutes</option>
            </select>
          </label>
        </div>
        {choisis.length === 0 ? (
          <p className="petit discret">Cochez au moins un module.</p>
        ) : (
          <Lien vers={`/theme/${choisis.join('+')}/${nombre}`} className="bouton bouton-grand">
            Commencer ({nombre && nombre < nbDispo ? nombre : nbDispo} questions) →
          </Lien>
        )}
      </section>

      <section className="carte">
        <h2>⏱ Examen blanc</h2>
        <p>
          Des questions de tous les modules, réparties équitablement, avec un temps limité. Pas de correction avant la fin :
          comme sur une copie, vous pouvez revenir en arrière et changer d’avis.
        </p>
        <div className="actions">
          {FORMATS.map((f) => (
            <Lien key={f.id} vers={`/examen/${f.id}`} className="bouton">
              {f.nom} : {f.questions} questions, {f.minutes} min
            </Lien>
          ))}
        </div>
      </section>

      <section className="carte">
        <h2>📈 Mes examens blancs</h2>
        {examens.length === 0 ? (
          <p className="discret">Aucun examen pour l’instant.</p>
        ) : (
          <>
            <p>Meilleure note : <strong>{String(meilleure).replace('.', ',')} / 20</strong> · {examens.length} examen{examens.length > 1 ? 's' : ''}</p>
            <div className="tableau-defile">
              <table>
                <thead><tr><th>Date</th><th>Format</th><th>Note</th><th>Bonnes</th><th>Temps</th></tr></thead>
                <tbody>
                  {examens.map((e) => (
                    <tr key={e.date}>
                      <td>{new Date(e.date).toLocaleDateString('fr-FR')}</td>
                      <td>{FORMATS.find((f) => f.id === e.format)?.nom ?? e.format}</td>
                      <td><strong>{String(e.note).replace('.', ',')}</strong> / 20</td>
                      <td>{e.bonnes} / {e.total}</td>
                      <td>{minutesSecondes(e.duree)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </>
  )
}

export function PageTheme({ ids, nombre }: { ids: string; nombre: string }) {
  const { modifier } = useProgression()
  const liste = ids.split('+').filter((id) => MODULES_COURS.some((m) => m.id === id))
  const n = Number(nombre) > 0 ? Number(nombre) : Infinity
  const [serie, setSerie] = useState(0)
  const [tirees, setTirees] = useState(() => tirerTheme(MODULES, liste, n))
  if (tirees.length === 0) return <Introuvable />
  const noms = liste.map((id) => MODULES.find((m) => m.id === id)!.numero).join(', ')
  return (
    <>
      <Lien vers="/entrainement" className="retour-lien">← Révision et examen blanc</Lien>
      <h1>Révision : module{liste.length > 1 ? 's' : ''} {noms}</h1>
      <Quiz
        key={serie}
        questions={tirees.map((t) => t.question)}
        onFin={(reponses) => modifier((e) => enregistrerEntrainement(e, tirees, reponses))}
        suite={
          <>
            <button className="bouton" onClick={() => { setTirees(tirerTheme(MODULES, liste, n)); setSerie(serie + 1) }}>Nouvelle série</button>
            <Lien vers="/entrainement" className="bouton bouton-second">Retour aux révisions</Lien>
          </>
        }
      />
    </>
  )
}

export function PageExamen({ format }: { format: string }) {
  const { modifier } = useProgression()
  const f = FORMATS.find((x) => x.id === format)
  const [tirees, setTirees] = useState<ReturnType<typeof tirerExamen> | null>(null)
  if (!f) return <Introuvable />
  if (!tirees) {
    return (
      <>
        <Lien vers="/entrainement" className="retour-lien">← Révision et examen blanc</Lien>
        <h1>{f.nom}</h1>
        <div className="carte">
          <h2>Avant de commencer</h2>
          <ul>
            <li><strong>{f.questions} questions</strong> tirées au hasard dans les modules 1 à {MODULES_COURS.length}.</li>
            <li><strong>{f.minutes} minutes</strong>. À la fin du temps, la copie est ramassée automatiquement.</li>
            <li>Pas de correction pendant l’examen. Vous pouvez revenir sur une question et changer votre réponse.</li>
            <li>Une question sans réponse compte comme fausse. Note sur 20.</li>
            <li>Restez sur cette page : si vous la quittez, l’examen en cours est perdu.</li>
          </ul>
          <button className="bouton bouton-grand" onClick={() => setTirees(tirerExamen(MODULES, f.questions))}>Démarrer le chronomètre</button>
        </div>
      </>
    )
  }
  return (
    <>
      <h1>{f.nom}</h1>
      <Examen
        tirees={tirees}
        minutes={f.minutes}
        onFin={(c, duree) => modifier((e) => enregistrerExamen(e, tirees, c, f.id, duree))}
        suite={
          <>
            <button className="bouton" onClick={() => setTirees(null)}>Refaire un examen</button>
            <Lien vers="/entrainement" className="bouton bouton-second">Retour aux révisions</Lien>
          </>
        }
      />
    </>
  )
}

export function PageFiches() {
  return (
    <>
      <Lien vers="/entrainement" className="retour-lien sans-impression">← Révision et examen blanc</Lien>
      <h1>Fiches « à retenir »</h1>
      <p className="sans-impression">
        L’essentiel de chaque leçon. Ouvrez un module pour le relire, ou imprimez toutes les fiches.{' '}
        <button className="bouton bouton-second" onClick={() => {
          // On ouvre tous les modules pour que tout soit imprimé.
          document.querySelectorAll('details.fiche-module').forEach((d) => d.setAttribute('open', ''))
          window.print()
        }}>🖨 Imprimer</button>
      </p>
      {MODULES_COURS.map((m) => (
        <details key={m.id} className="carte fiche-module">
          <summary><strong>Module {m.numero} : {m.titre}</strong></summary>
          {m.lecons.map((l) => (
            <div key={l.id} className="fiche">
              <h3><Lien vers={`/lecon/${l.id}`}>{l.titre}</Lien></h3>
              <ul>{l.aRetenir.map((r) => <li key={r}><Texte>{r}</Texte></li>)}</ul>
            </div>
          ))}
        </details>
      ))}
    </>
  )
}

/* ================= Glossaire ================= */

export function PageGlossaire() {
  const [recherche, setRecherche] = useState('')
  const resultats = useMemo(() => chercherGlossaire(GLOSSAIRE, recherche), [recherche])
  return (
    <>
      <h1>Glossaire</h1>
      <p>Tous les mots techniques, expliqués simplement. La recherche ignore les accents et les majuscules.</p>
      <label className="recherche">
        <span className="visuellement-cache">Rechercher un mot</span>
        <input
          type="search"
          placeholder="Rechercher : tension, VAT, 30 mA…"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </label>
      <p className="petit discret">{resultats.length} mot{resultats.length > 1 ? 's' : ''}</p>
      <dl className="glossaire">
        {resultats.map((t) => {
          const lecon = t.lecon ? trouverLecon(t.lecon)?.lecon : undefined
          return (
            <div key={t.terme} className="carte terme">
              <dt>{t.terme}</dt>
              <dd>
                {t.definition}
                {lecon && (
                  <span className="petit"> — <Lien vers={`/lecon/${lecon.id}`}>voir la leçon « {lecon.titre} »</Lien></span>
                )}
              </dd>
            </div>
          )
        })}
      </dl>
      {resultats.length === 0 && <p>Aucun mot trouvé. Essayez un autre mot, ou une partie du mot.</p>}
    </>
  )
}

/* ================= Le CAP et les sources ================= */

function ListeSources({ sources }: { sources: Source[] }) {
  return (
    <ul className="sources">
      {sources.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a>
          <br />
          <span className="petit">{s.apport} <span className="discret">(consulté le {s.consulte})</span></span>
        </li>
      ))}
    </ul>
  )
}

export function PageCap() {
  return (
    <>
      <h1>Le CAP Électricien et nos sources</h1>
      <h2>L’examen</h2>
      <p>
        Le CAP Électricien a été créé par un arrêté du 8 février 2018. La partie professionnelle comprend trois épreuves
        pratiques, évaluées en contrôle en cours de formation (CCF) ou en épreuve finale selon votre situation :
      </p>
      <div className="tableau-defilant">
        <table>
          <thead><tr><th>Épreuve</th><th>Contenu</th><th>Coefficient</th></tr></thead>
          <tbody>
            {EPREUVES.map((e) => (
              <tr key={e.code}><td>{e.code}</td><td>{e.nom}</td><td>{e.coef}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="petit">S’y ajoutent les épreuves d’enseignement général (français, histoire-géographie, mathématiques, sciences…).</p>

      <h2>Les normes utilisées</h2>
      <ul>
        <li><strong>NF C 15-100</strong> : règles des installations électriques basse tension (logements…). Depuis le 23 août 2024, c’est une <strong>série de 21 normes</strong> ; la partie 10 concerne le logement.</li>
        <li><strong>NF C 18-510</strong> : sécurité des personnes qui travaillent sur ou près des installations (habilitation, consignation). Édition 2012 avec amendements A1 (2020) et A2 (2023).</li>
      </ul>

      <aside className="encart encart-verifier">
        <div className="encart-titre">🔎 Ce que nous n’avons pas pu confirmer</div>
        <ul>{POINTS_A_VERIFIER.map((p) => <li key={p}>{p}</li>)}</ul>
      </aside>

      <h2>Sources sur le diplôme</h2>
      <ListeSources sources={SOURCES_CAP} />
      <h2>Sources sur les normes</h2>
      <ListeSources sources={SOURCES_NORMES} />

      <AvertissementSecurite />
    </>
  )
}

export function Introuvable() {
  return (
    <div className="carte">
      <h1>Page introuvable</h1>
      <p>Cette page n’existe pas ou ce module n’est pas encore disponible.</p>
      <Lien vers="/" className="bouton">Retour au parcours</Lien>
    </div>
  )
}

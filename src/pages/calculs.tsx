import { useState, type ReactNode } from 'react'
import { Lien } from '../composants/communs'
import {
  CONVERSIONS, calculer, choixProtection, energie, formater, lireNombre, ohm, terreMax, type Grandeurs,
} from '../logique/calculs'

/*
 * PAGE « CALCULS » : une calculette, puis des calculateurs guidés qui
 * montrent les étapes, comme dans les exercices corrigés.
 */

function Champ({ label, unite, valeur, onChange, aide }: { label: ReactNode; unite?: string; valeur: string; onChange: (v: string) => void; aide?: string }) {
  return (
    <label className="champ">
      <span className="champ-label">{label}</span>
      <span className="champ-saisie">
        <input inputMode="decimal" value={valeur} onChange={(e) => onChange(e.target.value)} placeholder={aide ?? '—'} />
        {unite && <span className="champ-unite">{unite}</span>}
      </span>
    </label>
  )
}

function Etapes({ etapes }: { etapes: string[] }) {
  return (
    <ol className="etapes-calcul">
      {etapes.map((e) => <li key={e}>{e}</li>)}
    </ol>
  )
}

function Section({ titre, lecon, children }: { titre: string; lecon?: { id: string; nom: string }; children: ReactNode }) {
  return (
    <section className="carte calculateur">
      <h2>{titre}</h2>
      {children}
      {lecon && <p className="petit"><Lien vers={`/lecon/${lecon.id}`}>📘 Revoir la leçon : {lecon.nom}</Lien></p>}
    </section>
  )
}

/* ---------- Calculette ---------- */

const TOUCHES = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '(', '+', '√', '²', ')', '⌫']

function Calculette() {
  const [expr, setExpr] = useState('')
  const resultat = calculer(expr)

  function appuyer(t: string) {
    if (t === '⌫') setExpr((e) => e.slice(0, -1))
    else setExpr((e) => e + t)
  }
  function egal() {
    if (resultat !== undefined) setExpr(formater(resultat, 6).replace(/ /g, ''))
  }

  return (
    <Section titre="🧮 Calculette">
      <div className="calculette">
        <input
          className="ecran"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') egal() }}
          inputMode="none"
          aria-label="Calcul"
          placeholder="Ex. : 9000 ÷ (√3 × 400)"
        />
        <div className="ecran-resultat" aria-live="polite">
          {expr === '' ? ' ' : resultat !== undefined ? `= ${formater(resultat, 4)}` : '…'}
        </div>
        <div className="touches">
          {TOUCHES.map((t) => (
            <button key={t} className={`touche ${/[0-9,]/.test(t) ? '' : 'touche-op'}`} onClick={() => appuyer(t)} aria-label={t === '⌫' ? 'Effacer le dernier caractère' : t === '²' ? 'au carré' : t === '√' ? 'racine carrée' : undefined}>
              {t === '²' ? 'x²' : t}
            </button>
          ))}
          <button className="touche touche-c" onClick={() => setExpr('')}>C</button>
          <button className="touche touche-egal" onClick={egal}>=</button>
        </div>
      </div>
      <p className="petit discret">√3 ≈ 1,732 sert en triphasé. Les priorités sont respectées : × et ÷ avant + et −.</p>
    </Section>
  )
}

/* ---------- Loi d'Ohm et puissance ---------- */

function CalculOhm() {
  const [v, setV] = useState({ U: '', I: '', R: '', P: '' })
  const g: Grandeurs = { U: lireNombre(v.U), I: lireNombre(v.I), R: lireNombre(v.R), P: lireNombre(v.P) }
  const remplis = Object.values(g).filter((x) => x !== undefined).length
  const r = ohm(g)
  const maj = (k: keyof typeof v) => (x: string) => setV((s) => ({ ...s, [k]: x }))
  return (
    <Section titre="⚡ Loi d’Ohm et puissance" lecon={{ id: 'm1-l4', nom: 'La loi d’Ohm' }}>
      <p>Remplissez <strong>deux</strong> cases, on calcule les deux autres.</p>
      <div className="grille-champs">
        <Champ label="Tension U" unite="V" valeur={v.U} onChange={maj('U')} />
        <Champ label="Courant I" unite="A" valeur={v.I} onChange={maj('I')} />
        <Champ label="Résistance R" unite="Ω" valeur={v.R} onChange={maj('R')} />
        <Champ label="Puissance P" unite="W" valeur={v.P} onChange={maj('P')} />
      </div>
      {remplis > 2 && <p className="petit faux-texte">Remplissez seulement deux cases.</p>}
      {r && (
        <div className="resultat-calcul">
          <p><strong>U = {formater(r.U)} V · I = {formater(r.I, 3)} A · R = {formater(r.R)} Ω · P = {formater(r.P)} W</strong></p>
          <Etapes etapes={r.etapes} />
        </div>
      )}
      {remplis > 0 && <button className="bouton bouton-second" onClick={() => setV({ U: '', I: '', R: '', P: '' })}>Effacer</button>}
      <p className="petit discret">Pensez à convertir avant : mA → A, kΩ → Ω, kW → W.</p>
    </Section>
  )
}

/* ---------- Énergie et coût ---------- */

function CalculEnergie() {
  const [p, setP] = useState('')
  const [duree, setDuree] = useState('')
  const [unite, setUnite] = useState<'h' | 'min'>('h')
  const [prix, setPrix] = useState('')
  const P = lireNombre(p)
  const d = lireNombre(duree)
  const heures = d === undefined ? undefined : unite === 'h' ? d : d / 60
  const r = P !== undefined && heures !== undefined ? energie(P, heures, lireNombre(prix)) : undefined
  return (
    <Section titre="🔋 Énergie et coût" lecon={{ id: 'm1-l6', nom: 'L’énergie électrique' }}>
      <div className="grille-champs">
        <Champ label="Puissance" unite="W" valeur={p} onChange={setP} />
        <label className="champ">
          <span className="champ-label">Durée</span>
          <span className="champ-saisie">
            <input inputMode="decimal" value={duree} onChange={(e) => setDuree(e.target.value)} placeholder="—" />
            <select value={unite} onChange={(e) => setUnite(e.target.value as 'h' | 'min')} aria-label="Unité de durée">
              <option value="h">h</option>
              <option value="min">min</option>
            </select>
          </span>
        </label>
        <Champ label="Prix du kWh (facultatif)" unite="€" valeur={prix} onChange={setPrix} aide="voir facture" />
      </div>
      {r && (
        <div className="resultat-calcul">
          <p><strong>{formater(r.kwh, 3)} kWh{r.cout !== undefined && ` · ${formater(r.cout, 2)} €`}</strong></p>
          <Etapes etapes={unite === 'min' ? [`${formater(d!)} min ÷ 60 = ${formater(heures!, 3)} h`, ...r.etapes] : r.etapes} />
        </div>
      )}
      <p className="petit discret">Le prix du kWh dépend du contrat : il est écrit sur la facture d’électricité.</p>
    </Section>
  )
}

/* ---------- Disjoncteur et section ---------- */

function CalculProtection() {
  const [p, setP] = useState('')
  const [reseau, setReseau] = useState<'mono' | 'tri'>('mono')
  const [cos, setCos] = useState('1')
  const P = lireNombre(p)
  const c = lireNombre(cos)
  const r = P !== undefined && P > 0 && c !== undefined && c > 0 && c <= 1 ? choixProtection(P, reseau, c) : undefined
  return (
    <Section titre="🛡 Quel disjoncteur, quel câble ?" lecon={{ id: 'm6-l5', nom: 'Choisir la section et la protection' }}>
      <p>Pour un appareil ou un circuit spécialisé : on part de la puissance pour trouver Ib, puis In, puis la section.</p>
      <div className="grille-champs">
        <Champ label="Puissance totale" unite="W" valeur={p} onChange={setP} />
        <label className="champ">
          <span className="champ-label">Réseau</span>
          <span className="champ-saisie">
            <select value={reseau} onChange={(e) => setReseau(e.target.value as 'mono' | 'tri')}>
              <option value="mono">Monophasé 230 V</option>
              <option value="tri">Triphasé 400 V</option>
            </select>
          </span>
        </label>
        <Champ label="cos φ" valeur={cos} onChange={setCos} aide="1" />
      </div>
      {r && (
        <div className="resultat-calcul">
          <p>
            <strong>
              Ib = {formater(r.ib, 1)} A
              {r.calibre !== undefined && ` → disjoncteur ${r.calibre} A`}
              {r.section && ` → câble ${r.section}`}
            </strong>
          </p>
          <Etapes etapes={r.etapes} />
          {r.calibre !== undefined && !r.section && (
            <p className="petit">
              Section non donnée ici : pour ce calibre {reseau === 'tri' && 'ou en triphasé '}elle dépend des tableaux de la norme
              (mode de pose, longueur). À vérifier avec la NF C 15-100 ou un fabricant.
            </p>
          )}
        </div>
      )}
      <div className="encart encart-attention">
        <p className="petit">
          Outil d’apprentissage. Pour une vraie installation, d’autres règles comptent : longueur du câble (chute de tension),
          mode de pose, type de différentiel, nombre de prises par circuit… Le choix final revient à un professionnel, selon la norme.
        </p>
      </div>
      <p className="petit discret">cos φ : 1 pour un appareil de chauffage, environ 0,8 pour un moteur (lisez la plaque signalétique).</p>
    </Section>
  )
}

/* ---------- Résistance de terre ---------- */

function CalculTerre() {
  const [s, setS] = useState('30')
  const ma = lireNombre(s)
  const r = ma !== undefined && ma > 0 ? terreMax(ma) : undefined
  return (
    <Section titre="🌍 Résistance de terre maximale" lecon={{ id: 'm6-l3', nom: 'La mise à la terre' }}>
      <div className="grille-champs">
        <Champ label="Sensibilité du différentiel IΔn" unite="mA" valeur={s} onChange={setS} />
      </div>
      <div className="actions">
        {['30', '300', '500'].map((x) => (
          <button key={x} className={`bouton ${s === x ? '' : 'bouton-second'}`} onClick={() => setS(x)}>{x} mA</button>
        ))}
      </div>
      {r && (
        <div className="resultat-calcul">
          <p><strong>R ≤ {formater(r.r, 0)} Ω</strong></p>
          <Etapes etapes={r.etapes} />
        </div>
      )}
      <p className="petit discret">Règle R × IΔn ≤ 50 V (local sec). En pratique, on retient souvent 100 Ω au maximum pour un logement.</p>
    </Section>
  )
}

/* ---------- Conversions ---------- */

function Conversions() {
  const [id, setId] = useState(CONVERSIONS[0].id)
  const [x, setX] = useState('')
  const conv = CONVERSIONS.find((c) => c.id === id)!
  const n = lireNombre(x)
  return (
    <Section titre="🔁 Conversions d’unités">
      <div className="grille-champs">
        <label className="champ">
          <span className="champ-label">Conversion</span>
          <span className="champ-saisie">
            <select value={id} onChange={(e) => setId(e.target.value)}>
              {CONVERSIONS.map((c) => <option key={c.id} value={c.id}>{c.nom} : {c.de} → {c.vers}</option>)}
            </select>
          </span>
        </label>
        <Champ label="Valeur" unite={conv.de} valeur={x} onChange={setX} />
      </div>
      {n !== undefined && (
        <div className="resultat-calcul">
          <p><strong>{formater(n, 3)} {conv.de} = {formater(n * conv.facteur, 4)} {conv.vers}</strong></p>
        </div>
      )}
    </Section>
  )
}

export function PageCalculs() {
  return (
    <>
      <h1>Calculs</h1>
      <p>
        Une calculette, et des calculateurs qui montrent <strong>chaque étape</strong>, comme dans les exercices corrigés.
        Essayez d’abord de faire le calcul vous-même, puis vérifiez ici !
      </p>
      <Calculette />
      <CalculOhm />
      <CalculEnergie />
      <CalculProtection />
      <CalculTerre />
      <Conversions />
    </>
  )
}

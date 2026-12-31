/*
 * SCHÉMAS
 * -------
 * Chaque schéma est un petit dessin SVG (image vectorielle écrite en code).
 * Les couleurs viennent du fichier CSS (classes s-*) pour s'adapter au thème
 * clair / sombre. Pour ajouter un schéma : écrire un composant ci-dessous, puis
 * l'ajouter dans l'objet SCHEMAS tout en bas. Son nom devient utilisable dans
 * les leçons avec { type: 'schema', id: 'son-nom', legende: '...' }.
 */
import type { ReactNode } from 'react'

function Svg({ vb, label, children }: { vb: string; label: string; children: ReactNode }) {
  return (
    <svg viewBox={vb} role="img" aria-label={label} className="schema-svg">
      {children}
    </svg>
  )
}

/** Trait terminé par une pointe de flèche. */
function Fleche({ x1, y1, x2, y2, cls = 's-accent' }: { x1: number; y1: number; x2: number; y2: number; cls?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const t = 9
  const p1 = `${x2 - t * Math.cos(a - 0.45)},${y2 - t * Math.sin(a - 0.45)}`
  const p2 = `${x2 - t * Math.cos(a + 0.45)},${y2 - t * Math.sin(a + 0.45)}`
  return (
    <g className={cls}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="s-ligne" />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} className="s-pointe" />
    </g>
  )
}

function T({ x, y, children, cls = '', ancre = 'middle', taille }: { x: number; y: number; children: ReactNode; cls?: string; ancre?: 'start' | 'middle' | 'end'; taille?: number }) {
  return (
    <text x={x} y={y} textAnchor={ancre} className={`s-texte ${cls}`} style={taille ? { fontSize: taille } : undefined}>
      {children}
    </text>
  )
}

/* ---------- Module 1 ---------- */

function CircuitSimple() {
  return (
    <Svg vb="0 0 360 220" label="Circuit avec une pile, un interrupteur fermé et une lampe">
      <g className="s-trait">
        {/* fils */}
        <polyline points="60,95 60,40 150,40" fill="none" />
        <polyline points="210,40 300,40 300,92" fill="none" />
        <polyline points="300,128 300,180 60,180 60,125" fill="none" />
        {/* pile : grand trait = borne +, petit trait = borne − */}
        <line x1="38" y1="100" x2="82" y2="100" strokeWidth="3" />
        <line x1="48" y1="118" x2="72" y2="118" strokeWidth="5" />
        <line x1="60" y1="95" x2="60" y2="100" />
        <line x1="60" y1="118" x2="60" y2="125" />
        {/* interrupteur fermé */}
        <circle cx="150" cy="40" r="3.5" className="s-plein" />
        <circle cx="210" cy="40" r="3.5" className="s-plein" />
        <line x1="150" y1="40" x2="207" y2="33" />
        {/* lampe : cercle barré d'une croix */}
        <circle cx="300" cy="110" r="18" fill="none" />
        <line x1="287" y1="97" x2="313" y2="123" />
        <line x1="313" y1="97" x2="287" y2="123" />
      </g>
      <T x={28} y={98} ancre="end">+</T>
      <T x={28} y={124} ancre="end">−</T>
      <T x={30} y={150} ancre="middle" taille={12}>pile</T>
      <Fleche x1={100} y1={128} x2={100} y2={92} />
      <T x={108} y={114} ancre="start" cls="s-accent-txt">U = 4,5 V</T>
      <T x={180} y={22}>interrupteur (fermé)</T>
      <T x={325} y={150} ancre="middle" taille={12}>lampe</T>
      <Fleche x1={225} y1={55} x2={275} y2={55} />
      <T x={250} y={75} cls="s-accent-txt">I (courant)</T>
      <T x={180} y={205} taille={12}>Le courant sort par le + et revient par le −</T>
    </Svg>
  )
}

function AnalogieEau() {
  return (
    <Svg vb="0 0 360 230" label="Analogie : un château d'eau, un tuyau qui se rétrécit et un bassin">
      {/* réservoir */}
      <rect x="25" y="25" width="70" height="50" className="s-eau" />
      <rect x="25" y="25" width="70" height="50" className="s-trait" fill="none" />
      {/* tuyau */}
      <path d="M50 75 V166 H170 L185 161 H230 L245 166 H310 V150 H245 L230 155 H185 L170 150 H66 V75 Z" className="s-eau" />
      <path d="M50 75 V166 H170 L185 161 H230 L245 166 H310" className="s-trait" fill="none" />
      <path d="M66 75 V150 H170 L185 155 H230 L245 150 H310" className="s-trait" fill="none" />
      <rect x="290" y="178" width="55" height="30" className="s-eau" />
      <path d="M290 178 V208 H345 V178" className="s-trait" fill="none" />
      {/* hauteur */}
      <Fleche x1={12} y1={205} x2={12} y2={28} />
      <T x={20} y={215} ancre="start" taille={12} cls="s-accent-txt">hauteur = tension (V)</T>
      <Fleche x1={90} y1={135} x2={150} y2={135} />
      <T x={120} y={127} taille={12} cls="s-accent-txt">débit = courant (A)</T>
      <T x={208} y={140} taille={12}>passage étroit</T>
      <T x={208} y={185} taille={12}>= résistance (Ω)</T>
      <T x={318} y={224} taille={11}>bassin</T>
      <T x={60} y={18} taille={12}>réservoir</T>
    </Svg>
  )
}

function ResistanceFil() {
  return (
    <Svg vb="0 0 360 210" label="Symbole de la résistance et comparaison de deux fils">
      <g className="s-trait">
        <line x1="60" y1="45" x2="140" y2="45" />
        <rect x="140" y="33" width="80" height="24" fill="none" />
        <line x1="220" y1="45" x2="300" y2="45" />
      </g>
      <T x={180} y={22}>symbole d'une résistance : R, en ohms (Ω)</T>
      <line x1="30" y1="110" x2="120" y2="110" className="s-cuivre" strokeWidth="12" />
      <T x={130} y={115} ancre="start">court et gros : peu résistant</T>
      <line x1="30" y1="160" x2="330" y2="160" className="s-cuivre" strokeWidth="3" />
      <T x={180} y={185}>long et fin : plus résistant</T>
    </Svg>
  )
}

function Triangle({ haut, gauche, droite, formules, label }: { haut: string; gauche: string; droite: string; formules: string[]; label: string }) {
  return (
    <Svg vb="0 0 360 210" label={label}>
      <g className="s-trait">
        <polygon points="30,190 190,190 110,30" fill="none" />
        <line x1="70" y1="110" x2="150" y2="110" />
        <line x1="110" y1="110" x2="110" y2="190" />
      </g>
      <T x={110} y={95} cls="s-grand">{haut}</T>
      <T x={80} y={170} cls="s-grand">{gauche}</T>
      <T x={140} y={170} cls="s-grand">{droite}</T>
      {formules.map((f, i) => (
        <T key={f} x={215} y={80 + i * 40} ancre="start" cls="s-accent-txt">{f}</T>
      ))}
      <T x={290} y={195} taille={11}>Cachez la lettre cherchée</T>
    </Svg>
  )
}

const TriangleOhm = () => (
  <Triangle haut="U" gauche="R" droite="I" formules={['U = R × I', 'I = U ÷ R', 'R = U ÷ I']} label="Triangle de la loi d'Ohm" />
)
const TrianglePuissance = () => (
  <Triangle haut="P" gauche="U" droite="I" formules={['P = U × I', 'I = P ÷ U', 'U = P ÷ I']} label="Triangle de la puissance" />
)

function EnergieSurface() {
  return (
    <Svg vb="0 0 360 230" label="Deux rectangles de même surface : même énergie">
      <g className="s-trait">
        <line x1="30" y1="190" x2="345" y2="190" />
        <line x1="30" y1="190" x2="30" y2="20" />
      </g>
      <rect x="45" y="70" width="40" height="120" className="s-bloc-a" />
      <rect x="120" y="166" width="200" height="24" className="s-bloc-b" />
      <T x={65} y={62} taille={12}>2000 W</T>
      <T x={65} y={207} taille={12}>0,5 h</T>
      <T x={220} y={158} taille={12}>10 W pendant 100 h</T>
      <T x={36} y={14} ancre="start" taille={12}>puissance (W)</T>
      <T x={345} y={222} ancre="end" taille={12}>temps (h)</T>
      <T x={215} y={70} taille={13} cls="s-accent-txt">Énergie = surface</T>
      <T x={215} y={92} taille={12}>les deux = 1 kWh</T>
      <T x={215} y={112} taille={11}>(dessin pas à l'échelle)</T>
    </Svg>
  )
}

/* ---------- Module 2 ---------- */

function DomainesTension() {
  const zones = [
    { x: 10, w: 70, nom: 'TBT', val: '≤ 50 V', ex: 'sonnette 12 V', cls: 's-niv1' },
    { x: 80, w: 90, nom: 'BT', val: '50 V à 1 000 V', ex: 'prise 230 V', cls: 's-niv2' },
    { x: 170, w: 90, nom: 'HTA', val: '1 à 50 kV', ex: 'ligne 20 kV', cls: 's-niv3' },
    { x: 260, w: 90, nom: 'HTB', val: '> 50 kV', ex: 'pylônes', cls: 's-niv4' },
  ]
  return (
    <Svg vb="0 0 360 160" label="Les domaines de tension en courant alternatif">
      {zones.map((z) => (
        <g key={z.nom}>
          <rect x={z.x} y={40} width={z.w} height={46} className={z.cls} />
          <T x={z.x + z.w / 2} y={68} cls="s-sur-couleur">{z.nom}</T>
          <T x={z.x + z.w / 2} y={108} taille={11}>{z.val}</T>
          <T x={z.x + z.w / 2} y={128} taille={11}>{z.ex}</T>
        </g>
      ))}
      <T x={180} y={24} taille={12}>Courant alternatif — du moins dangereux au plus dangereux →</T>
      <T x={180} y={152} taille={10}>(1 kV = 1 000 V)</T>
    </Svg>
  )
}

function EffetsCourant() {
  const lignes = [
    { mA: '0,5 mA', effet: 'Seuil de perception : on sent un picotement', cls: 's-niv1' },
    { mA: '10 mA', effet: 'Contraction des muscles : impossible de lâcher', cls: 's-niv2' },
    { mA: '30 mA', effet: 'Paralysie de la respiration (asphyxie)', cls: 's-niv3' },
    { mA: '75 mA', effet: 'Fibrillation du cœur : souvent mortel', cls: 's-niv4' },
    { mA: '1 A', effet: 'Arrêt du cœur, brûlures graves', cls: 's-niv5' },
  ]
  return (
    <Svg vb="0 0 360 270" label="Effets du courant alternatif sur le corps humain selon son intensité">
      {lignes.map((l, i) => (
        <g key={l.mA}>
          <rect x={10} y={10 + i * 46} width={70} height={38} rx={4} className={l.cls} />
          <T x={45} y={34 + i * 46} cls="s-sur-couleur">{l.mA}</T>
          <T x={90} y={34 + i * 46} ancre="start" taille={12}>{l.effet}</T>
        </g>
      ))}
      <T x={180} y={252} taille={11}>Ordres de grandeur pour le courant alternatif 50 Hz.</T>
      <T x={180} y={266} taille={11}>Le danger dépend aussi de la durée et du trajet.</T>
    </Svg>
  )
}

function Etapes({ etapes, label, debut = 1 }: { etapes: { titre: string; detail: string }[]; label: string; debut?: number }) {
  const h = 52
  return (
    <Svg vb={`0 0 360 ${etapes.length * (h + 12) + 4}`} label={label}>
      {etapes.map((e, i) => {
        const y = 4 + i * (h + 12)
        return (
          <g key={e.titre}>
            <rect x={10} y={y} width={340} height={h} rx={8} className="s-boite" />
            <circle cx={36} cy={y + h / 2} r={15} className="s-pastille" />
            <T x={36} y={y + h / 2 + 5} cls="s-sur-couleur">{i + debut}</T>
            <T x={62} y={y + 22} ancre="start" cls="s-gras">{e.titre}</T>
            <T x={62} y={y + 41} ancre="start" taille={11}>{e.detail}</T>
            {i < etapes.length - 1 && <Fleche x1={36} y1={y + h} x2={36} y2={y + h + 11} />}
          </g>
        )
      })}
    </Svg>
  )
}

const PremiersSecours = () => (
  <Etapes
    label="Conduite à tenir devant une personne électrisée"
    etapes={[
      { titre: 'Ne pas toucher la victime', detail: 'Tant que le courant passe, vous seriez électrisé.' },
      { titre: 'Couper le courant', detail: 'Disjoncteur, interrupteur général ou prise débranchée.' },
      { titre: 'Alerter : 15, 18 ou 112', detail: 'Dire où, ce qui s’est passé, l’état de la victime.' },
      { titre: 'Secourir', detail: 'Gestes adaptés (si formé) en attendant les secours.' },
    ]}
  />
)

const Consignation = () => (
  <Etapes
    label="Les étapes de la consignation"
    debut={0}
    etapes={[
      { titre: 'Pré-identifier', detail: 'Repérer sur les schémas ce qu’il faut couper.' },
      { titre: 'Séparer', detail: 'Ouvrir l’appareil de coupure : plus de liaison.' },
      { titre: 'Condamner', detail: 'Cadenas + pancarte : personne ne peut remettre.' },
      { titre: 'Identifier', detail: 'Sur place : est-ce bien le bon circuit ?' },
      { titre: 'Vérifier l’absence de tension', detail: 'Avec un VAT testé avant et après.' },
      { titre: 'Mettre à la terre et en court-circuit', detail: 'Obligatoire en HT ; en BT si risque.' },
    ]}
  />
)

function HabilitationSymbole() {
  const cols = [
    { x: 60, lettre: 'B', titre: 'Domaine', lignes: ['B = basse tension', '(et TBT)', 'H = haute tension'] },
    { x: 180, lettre: '1', titre: 'Rôle', lignes: ['0, 1, 2, C,', 'R, S, E, P…', '1 = exécutant'] },
    { x: 300, lettre: 'V', titre: 'Attribut', lignes: ['V = voisinage', 'T = sous tension', '(facultatif)'] },
  ]
  return (
    <Svg vb="0 0 360 200" label="Lecture d'un symbole d'habilitation : B1V">
      {cols.map((c) => (
        <g key={c.lettre}>
          <rect x={c.x - 32} y={10} width={64} height={64} rx={8} className="s-boite" />
          <T x={c.x} y={56} cls="s-geant">{c.lettre}</T>
          <T x={c.x} y={98} cls="s-gras">{c.titre}</T>
          {c.lignes.map((l, i) => (
            <T key={l} x={c.x} y={120 + i * 18} taille={11}>{l}</T>
          ))}
        </g>
      ))}
      <T x={180} y={192} taille={12} cls="s-accent-txt">B1V = exécutant, basse tension, au voisinage</T>
    </Svg>
  )
}

/* ---------- Module 3 ---------- */

function CouleursFils() {
  const vj = Array.from({ length: 12 }, (_, i) => (
    <rect key={i} x={20 + i * 10} y={30} width={10} height={16} fill={i % 2 ? '#e2c21b' : '#2e8b3e'} />
  ))
  return (
    <Svg vb="0 0 360 200" label="Couleurs des conducteurs : vert et jaune pour la terre, bleu pour le neutre, autres couleurs pour la phase">
      {vj}
      <rect x={20} y={30} width={120} height={16} fill="none" className="s-fil" />
      <T x={150} y={43} ancre="start" cls="s-gras">Vert et jaune : terre (PE)</T>
      <rect x={20} y={78} width={120} height={16} fill="#2f6fd6" className="s-fil" />
      <T x={150} y={91} ancre="start" cls="s-gras">Bleu : neutre (N)</T>
      <rect x={20} y={126} width={36} height={16} fill="#7a4a24" className="s-fil" />
      <rect x={62} y={126} width={36} height={16} fill="#111" className="s-fil" />
      <rect x={104} y={126} width={36} height={16} fill="#c62828" className="s-fil" />
      <T x={150} y={139} ancre="start" cls="s-gras">Autre couleur : phase (L)</T>
      <T x={180} y={180} taille={12} cls="s-accent-txt">Vieille installation : la couleur ne prouve rien, on vérifie.</T>
    </Svg>
  )
}

function Decodage({ cols, bas, label, largeur = 70 }: { cols: { code: string; lignes: string[] }[]; bas: string; label: string; largeur?: number }) {
  const pas = 360 / cols.length
  return (
    <Svg vb="0 0 360 200" label={label}>
      {cols.map((c, i) => {
        const x = pas * i + pas / 2
        return (
          <g key={c.code}>
            <rect x={x - largeur / 2} y={10} width={largeur} height={56} rx={8} className="s-boite" />
            <T x={x} y={48} cls="s-grand s-accent-txt">{c.code}</T>
            {c.lignes.map((l, j) => <T key={l} x={x} y={90 + j * 17} taille={11}>{l}</T>)}
          </g>
        )
      })}
      <T x={180} y={188} taille={12} cls="s-gras">{bas}</T>
    </Svg>
  )
}

const DesignationCable = () => (
  <Decodage
    label="Décodage de la désignation H07V-U"
    cols={[
      { code: 'H', lignes: ['harmonisé', '(norme', 'européenne)'] },
      { code: '07', lignes: ['450 / 750 V', 'tension', 'assignée'] },
      { code: 'V', lignes: ['isolant', 'en PVC'] },
      { code: 'U', lignes: ['âme rigide,', 'un seul brin', '(K = souple)'] },
    ]}
    bas="H07V-U : fil rigide, à passer sous conduit"
  />
)

function SymbolesAppareillage() {
  return (
    <Svg vb="0 0 360 230" label="Symboles : interrupteur, bouton-poussoir, prise de courant avec terre, lampe">
      <g className="s-trait" fill="none">
        {/* interrupteur */}
        <line x1="25" y1="60" x2="65" y2="60" />
        <line x1="65" y1="60" x2="108" y2="40" />
        <line x1="112" y1="60" x2="155" y2="60" />
        {/* bouton-poussoir */}
        <line x1="205" y1="60" x2="245" y2="60" />
        <line x1="245" y1="60" x2="245" y2="52" />
        <line x1="295" y1="60" x2="295" y2="52" />
        <line x1="295" y1="60" x2="335" y2="60" />
        <line x1="240" y1="44" x2="300" y2="44" />
        <line x1="270" y1="44" x2="270" y2="24" strokeDasharray="4 3" />
        <line x1="260" y1="24" x2="280" y2="24" />
        {/* prise avec terre (symbole de plan) */}
        <path d="M60 175 A30 30 0 0 1 120 175" />
        <line x1="90" y1="175" x2="90" y2="205" />
        <line x1="90" y1="145" x2="90" y2="132" />
        <line x1="78" y1="132" x2="102" y2="132" />
        {/* lampe */}
        <circle cx="270" cy="170" r="20" />
        <line x1="256" y1="156" x2="284" y2="184" />
        <line x1="284" y1="156" x2="256" y2="184" />
        <line x1="225" y1="170" x2="250" y2="170" />
        <line x1="290" y1="170" x2="315" y2="170" />
      </g>
      <T x={90} y={92}>interrupteur</T>
      <T x={270} y={92}>bouton-poussoir</T>
      <T x={90} y={225}>prise avec terre</T>
      <T x={270} y={225}>lampe</T>
    </Svg>
  )
}

function OutilIsole() {
  return (
    <Svg vb="0 0 360 190" label="Marquage des outils isolés : double triangle et 1000 V">
      <g className="s-trait" fill="none">
        <polygon points="70,15 45,55 95,55" />
        <polygon points="70,55 45,95 95,95" />
      </g>
      <T x={110} y={50} ancre="start" cls="s-grand">1000 V</T>
      <T x={110} y={78} ancre="start" taille={12}>double triangle : outil isolé</T>
      <T x={110} y={95} ancre="start" taille={12}>pour travaux électriques</T>
      {/* tournevis */}
      <rect x={20} y={135} width={90} height={26} rx={10} className="s-bloc-a" />
      <rect x={110} y={142} width={170} height={12} className="s-isolant" />
      <rect x={280} y={145} width={50} height={6} className="s-metal" />
      <T x={195} y={128} taille={12}>gaine isolante sur la tige</T>
      <T x={305} y={175} taille={12}>pointe nue</T>
    </Svg>
  )
}

function MiniCircuit({ x0, mesure }: { x0: number; mesure: 'V' | 'A' }) {
  const g = x0, d = x0 + 120
  return (
    <g>
      <g className="s-trait" fill="none">
        <polyline points={`${g},65 ${g},30 ${mesure === 'A' ? `${g + 48},30` : `${d},30 ${d},63`}`} />
        {mesure === 'A' && <polyline points={`${g + 72},30 ${d},30 ${d},63`} />}
        <polyline points={`${d},87 ${d},120 ${g},120 ${g},85`} />
        <line x1={g - 14} y1={68} x2={g + 14} y2={68} strokeWidth="3" />
        <line x1={g - 8} y1={82} x2={g + 8} y2={82} strokeWidth="5" />
        <line x1={g} y1={65} x2={g} y2={68} />
        <line x1={g} y1={82} x2={g} y2={85} />
        <circle cx={d} cy={75} r={12} />
        <line x1={d - 8} y1={67} x2={d + 8} y2={83} />
        <line x1={d + 8} y1={67} x2={d - 8} y2={83} />
        {mesure === 'V' && <polyline points={`${d},45 ${d + 30},45 ${d + 30},63`} />}
        {mesure === 'V' && <polyline points={`${d + 30},87 ${d + 30},105 ${d},105`} />}
      </g>
      {mesure === 'V' ? (
        <g><circle cx={d + 30} cy={75} r={12} className="s-mesure" /><T x={d + 30} y={80} cls="s-gras s-accent-txt">V</T></g>
      ) : (
        <g><circle cx={g + 60} cy={30} r={12} className="s-mesure" /><T x={g + 60} y={35} cls="s-gras s-accent-txt">A</T></g>
      )}
    </g>
  )
}

function MultimetreBranchement() {
  return (
    <Svg vb="0 0 360 185" label="Voltmètre branché en parallèle, ampèremètre branché en série">
      <MiniCircuit x0={20} mesure="V" />
      <MiniCircuit x0={215} mesure="A" />
      <T x={90} y={152} cls="s-gras">Tension : en parallèle</T>
      <T x={90} y={170} taille={11}>les pointes de part et d’autre</T>
      <T x={275} y={152} cls="s-gras">Courant : en série</T>
      <T x={275} y={170} taille={11}>on ouvre le circuit</T>
    </Svg>
  )
}

function CategoriesMesure() {
  const zones = [
    { cat: 'CAT IV', ou: 'origine : branchement,', ou2: 'compteur', cls: 's-niv4' },
    { cat: 'CAT III', ou: 'tableau, circuits', ou2: 'fixes', cls: 's-niv3' },
    { cat: 'CAT II', ou: 'prises et appareils', ou2: 'branchés dessus', cls: 's-niv2' },
  ]
  return (
    <Svg vb="0 0 360 170" label="Catégories de mesure, de l'origine de l'installation vers les prises">
      {zones.map((z, i) => (
        <g key={z.cat}>
          <rect x={10 + i * 118} y={30} width={104} height={44} rx={6} className={z.cls} />
          <T x={62 + i * 118} y={58} cls="s-sur-couleur">{z.cat}</T>
          <T x={62 + i * 118} y={96} taille={11}>{z.ou}</T>
          <T x={62 + i * 118} y={112} taille={11}>{z.ou2}</T>
        </g>
      ))}
      <T x={180} y={20} taille={12}>du réseau vers les appareils →</T>
      <T x={180} y={150} taille={12} cls="s-accent-txt">Choisir l’appareil classé pour la zone la plus exigeante</T>
    </Svg>
  )
}

function PinceAmpere() {
  return (
    <Svg vb="0 0 360 200" label="Pince ampèremétrique : autour d'un seul conducteur elle mesure le courant, autour de phase et neutre elle affiche zéro">
      <line x1={90} y1={15} x2={90} y2={160} stroke="#7a4a24" strokeWidth="6" />
      <ellipse cx={90} cy={85} rx={42} ry={24} className="s-machoire" />
      <Fleche x1={104} y1={40} x2={104} y2={70} />
      <T x={90} y={185} cls="s-gras">1 seul fil : 6,5 A ✓</T>
      <line x1={258} y1={15} x2={258} y2={160} stroke="#7a4a24" strokeWidth="6" />
      <line x1={282} y1={15} x2={282} y2={160} stroke="#2f6fd6" strokeWidth="6" />
      <ellipse cx={270} cy={85} rx={42} ry={24} className="s-machoire" />
      <Fleche x1={244} y1={40} x2={244} y2={70} />
      <Fleche x1={296} y1={70} x2={296} y2={40} />
      <T x={270} y={185} cls="s-gras">phase + neutre : 0 A ✗</T>
    </Svg>
  )
}

function VatPoints() {
  return (
    <Svg vb="0 0 360 215" label="Vérification d'absence de tension : entre phase et neutre, phase et terre, neutre et terre">
      <g className="s-trait">
        <line x1={80} y1={50} x2={280} y2={50} />
        <line x1={80} y1={50} x2={180} y2={150} />
        <line x1={280} y1={50} x2={180} y2={150} />
      </g>
      <circle cx={80} cy={50} r={18} fill="#7a4a24" />
      <circle cx={280} cy={50} r={18} fill="#2f6fd6" />
      <circle cx={180} cy={150} r={18} fill="#2e8b3e" />
      <T x={80} y={55} cls="s-sur-couleur">L</T>
      <T x={280} y={55} cls="s-sur-couleur">N</T>
      <T x={180} y={155} cls="s-sur-couleur">PE</T>
      <T x={180} y={40} cls="s-accent-txt">1</T>
      <T x={115} y={110} cls="s-accent-txt">2</T>
      <T x={245} y={110} cls="s-accent-txt">3</T>
      <T x={180} y={200} taille={12}>Tester le VAT → 3 vérifications → retester le VAT</T>
    </Svg>
  )
}

/* ---------- Module 4 ---------- */

/** Pile verticale dont la borne + est en haut. */
function Pile({ x, y }: { x: number; y: number }) {
  return (
    <g className="s-trait">
      <line x1={x - 18} y1={y - 8} x2={x + 18} y2={y - 8} strokeWidth="3" />
      <line x1={x - 10} y1={y + 8} x2={x + 10} y2={y + 8} strokeWidth="5" />
    </g>
  )
}

function Lampe({ x, y, r = 15 }: { x: number; y: number; r?: number }) {
  const d = r * 0.7
  return (
    <g className="s-trait" fill="none">
      <circle cx={x} cy={y} r={r} />
      <line x1={x - d} y1={y - d} x2={x + d} y2={y + d} />
      <line x1={x + d} y1={y - d} x2={x - d} y2={y + d} />
    </g>
  )
}

function CircuitSerie() {
  return (
    <Svg vb="0 0 360 225" label="Deux lampes en série : un seul chemin pour le courant">
      <g className="s-trait" fill="none">
        <polyline points="50,102 50,40 125,40" />
        <line x1={155} y1={40} x2={215} y2={40} />
        <polyline points="245,40 310,40 310,180 50,180 50,118" />
      </g>
      <Pile x={50} y={110} />
      <Lampe x={140} y={40} />
      <Lampe x={230} y={40} />
      <T x={22} y={114} ancre="middle" cls="s-accent-txt">U</T>
      <T x={140} y={76} cls="s-accent-txt">U₁</T>
      <T x={230} y={76} cls="s-accent-txt">U₂</T>
      <Fleche x1={326} y1={90} x2={326} y2={140} />
      <T x={340} y={120} cls="s-accent-txt">I</T>
      <T x={180} y={205} taille={12}>Un seul chemin : le même courant I partout.</T>
      <T x={180} y={221} taille={12} cls="s-gras">U = U₁ + U₂</T>
    </Svg>
  )
}

function CircuitParallele() {
  return (
    <Svg vb="0 0 360 225" label="Deux lampes en parallèle : chaque lampe a sa propre branche">
      <g className="s-trait" fill="none">
        <polyline points="50,102 50,40 290,40 290,95" />
        <polyline points="290,125 290,180 50,180 50,118" />
        <line x1={170} y1={40} x2={170} y2={95} />
        <line x1={170} y1={125} x2={170} y2={180} />
      </g>
      <circle cx={170} cy={40} r={4} className="s-plein" />
      <circle cx={170} cy={180} r={4} className="s-plein" />
      <Pile x={50} y={110} />
      <Lampe x={170} y={110} />
      <Lampe x={290} y={110} />
      <T x={22} y={114} cls="s-accent-txt">U</T>
      <Fleche x1={70} y1={26} x2={140} y2={26} />
      <T x={105} y={18} taille={12} cls="s-accent-txt">I = I₁ + I₂</T>
      <Fleche x1={186} y1={55} x2={186} y2={88} />
      <T x={198} y={76} ancre="start" cls="s-accent-txt">I₁</T>
      <Fleche x1={306} y1={55} x2={306} y2={88} />
      <T x={318} y={76} ancre="start" cls="s-accent-txt">I₂</T>
      <T x={180} y={205} taille={12}>Chaque lampe a la même tension U.</T>
      <T x={180} y={221} taille={12} cls="s-gras">Les courants s’additionnent.</T>
    </Svg>
  )
}

function CircuitMixte() {
  return (
    <Svg vb="0 0 360 225" label="Circuit mixte : R1 en série avec R2 et R3 en parallèle">
      <g className="s-trait" fill="none">
        <polyline points="40,102 40,40 80,40" />
        <rect x={80} y={30} width={60} height={20} />
        <polyline points="140,40 300,40 300,85" />
        <rect x={290} y={85} width={20} height={50} />
        <polyline points="300,135 300,180 40,180 40,118" />
        <line x1={200} y1={40} x2={200} y2={85} />
        <rect x={190} y={85} width={20} height={50} />
        <line x1={200} y1={135} x2={200} y2={180} />
      </g>
      <circle cx={200} cy={40} r={4} className="s-plein" />
      <circle cx={200} cy={180} r={4} className="s-plein" />
      <Pile x={40} y={110} />
      <T x={68} y={114} ancre="start" cls="s-accent-txt">12 V</T>
      <T x={110} y={22}>R₁ = 10 Ω</T>
      <T x={180} y={114} ancre="end">R₂ = 30 Ω</T>
      <T x={318} y={114} ancre="start" taille={12}>R₃</T>
      <T x={318} y={130} ancre="start" taille={12}>60 Ω</T>
      <T x={200} y={30} taille={11}>nœud</T>
      <T x={180} y={210} taille={12} cls="s-gras">R₁ en série avec (R₂ // R₃)</T>
    </Svg>
  )
}

function SymbolesNormalises() {
  return (
    <Svg vb="0 0 360 255" label="Symboles normalisés : fusible, disjoncteur, terre, connexion, moteur, va-et-vient">
      <g className="s-trait" fill="none">
        {/* fusible */}
        <line x1={20} y1={55} x2={100} y2={55} />
        <rect x={38} y={47} width={44} height={16} />
        {/* disjoncteur */}
        <line x1={140} y1={55} x2={168} y2={55} />
        <line x1={168} y1={55} x2={204} y2={36} />
        <line x1={208} y1={55} x2={222} y2={55} />
        <line x1={204} y1={51} x2={212} y2={59} />
        <line x1={212} y1={51} x2={204} y2={59} />
        {/* terre */}
        <line x1={300} y1={28} x2={300} y2={55} />
        <line x1={280} y1={55} x2={320} y2={55} />
        <line x1={287} y1={63} x2={313} y2={63} />
        <line x1={294} y1={71} x2={306} y2={71} />
        {/* connexion / croisement */}
        <line x1={17} y1={175} x2={53} y2={175} />
        <line x1={35} y1={157} x2={35} y2={193} />
        <line x1={67} y1={175} x2={103} y2={175} />
        <line x1={85} y1={157} x2={85} y2={193} />
        {/* moteur */}
        <circle cx={180} cy={175} r={22} />
        {/* va-et-vient */}
        <line x1={250} y1={175} x2={268} y2={175} />
        <line x1={268} y1={175} x2={304} y2={158} />
        <line x1={308} y1={158} x2={340} y2={158} />
        <line x1={308} y1={192} x2={340} y2={192} />
        <line x1={308} y1={158} x2={308} y2={164} />
        <line x1={308} y1={192} x2={308} y2={186} />
      </g>
      <circle cx={35} cy={175} r={4} className="s-plein" />
      <T x={180} y={182} cls="s-gras">M</T>
      <T x={60} y={100}>fusible</T>
      <T x={180} y={100}>disjoncteur</T>
      <T x={300} y={100}>terre</T>
      <T x={35} y={215} taille={11}>reliés</T>
      <T x={85} y={215} taille={11}>non reliés</T>
      <T x={180} y={220}>moteur</T>
      <T x={300} y={220}>va-et-vient</T>
      <T x={60} y={240} taille={11}>(point = connexion)</T>
    </Svg>
  )
}

function TypesSchemas() {
  return (
    <Svg vb="0 0 360 245" label="Un simple allumage dessiné en schéma développé et en plan">
      <g className="s-trait" fill="none">
        <line x1={30} y1={40} x2={160} y2={40} />
        <line x1={30} y1={200} x2={160} y2={200} />
        <line x1={90} y1={40} x2={90} y2={70} />
        <line x1={90} y1={70} x2={106} y2={100} />
        <line x1={90} y1={104} x2={90} y2={131} />
        <line x1={90} y1={159} x2={90} y2={200} />
        {/* plan */}
        <polyline points="215,200 200,200 200,30 345,30 345,200 255,200" />
        <circle cx={268} cy={182} r={6} />
        <line x1={272} y1={178} x2={284} y2={164} />
        <line x1={284} y1={164} x2={290} y2={169} />
        <path d="M268 176 Q 240 140 266 122" strokeDasharray="5 4" />
      </g>
      <circle cx={90} cy={104} r={3} className="s-plein" />
      <Lampe x={90} y={145} r={14} />
      <Lampe x={275} y={110} r={12} />
      <T x={12} y={44} ancre="start" cls="s-gras">L</T>
      <T x={12} y={204} ancre="start" cls="s-gras">N</T>
      <T x={90} y={228} cls="s-gras">développé</T>
      <T x={90} y={243} taille={11}>comment ça marche</T>
      <T x={272} y={228} cls="s-gras">plan</T>
      <T x={272} y={243} taille={11}>où c’est dans la pièce</T>
      <T x={234} y={214} taille={10}>porte</T>
    </Svg>
  )
}

/* ---------- Module 5 ---------- */

const C = { phase: '#c62828', neutre: '#2f6fd6', retour: '#e67e22', navette: '#8e44ad', vert: '#2e8b3e', jaune: '#e2c21b' }

/** Fil coloré (couleur réelle du conducteur). */
function Fil({ d, c, l = 3 }: { d: string; c: string; l?: number }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={l} strokeLinecap="round" strokeLinejoin="round" />
}
/** Fil de terre vert et jaune. */
function FilTerre({ d }: { d: string }) {
  return (
    <g>
      <Fil d={d} c={C.vert} />
      <path d={d} fill="none" stroke={C.jaune} strokeWidth={3} strokeDasharray="6 6" />
    </g>
  )
}
const Point = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r={3.5} className="s-plein" />

function PriseRaccordement() {
  const prise = (x: number) => (
    <g key={x}>
      <Fil d={`M${x - 14} 80 V172`} c={C.phase} />
      <Fil d={`M${x + 14} 108 V172`} c={C.neutre} />
      <FilTerre d={`M${x} 136 V160`} />
      <Point x={x - 14} y={80} /><Point x={x + 14} y={108} /><Point x={x} y={136} />
      <rect x={x - 30} y={160} width={60} height={44} rx={10} className="s-boite" />
      <circle cx={x - 14} cy={184} r={4} className="s-plein" />
      <circle cx={x + 14} cy={184} r={4} className="s-plein" />
      <rect x={x - 3} y={166} width={6} height={10} className="s-plein" />
    </g>
  )
  return (
    <Svg vb="0 0 360 225" label="Deux prises branchées en parallèle sur un circuit : phase, neutre et terre">
      <rect x={8} y={60} width={62} height={96} rx={6} className="s-boite" />
      <T x={39} y={100} taille={11}>tableau</T>
      <T x={39} y={116} taille={11}>disj.</T>
      <T x={39} y={132} taille={11}>16 A</T>
      <Fil d="M70 80 H330" c={C.phase} />
      <Fil d="M70 108 H330" c={C.neutre} />
      <FilTerre d="M70 136 H330" />
      <T x={78} y={74} ancre="start" taille={11}>phase L</T>
      <T x={78} y={102} ancre="start" taille={11}>neutre N</T>
      <T x={78} y={130} ancre="start" taille={11}>terre PE</T>
      {prise(190)}
      {prise(290)}
      <T x={180} y={20} taille={12} cls="s-gras">Les prises sont en parallèle :</T>
      <T x={180} y={38} taille={12}>chacune reçoit phase, neutre et terre</T>
    </Svg>
  )
}

function SimpleAllumage() {
  return (
    <Svg vb="0 0 360 225" label="Simple allumage : l'interrupteur coupe la phase, le neutre va directement à la lampe">
      <Fil d="M20 50 H120" c={C.phase} />
      <g className="s-trait"><line x1={120} y1={50} x2={156} y2={30} /></g>
      <Point x={120} y={50} /><Point x={160} y={50} />
      <Fil d="M160 50 H290 V118" c={C.retour} />
      <Lampe x={290} y={135} r={17} />
      <Fil d="M290 152 V185 H20" c={C.neutre} />
      <T x={20} y={40} ancre="start" taille={12} cls="s-gras">L</T>
      <T x={20} y={202} ancre="start" taille={12} cls="s-gras">N</T>
      <T x={140} y={78} taille={11}>interrupteur</T>
      <T x={225} y={40} taille={11}>retour lampe</T>
      <T x={70} y={40} taille={11}>phase</T>
      <T x={160} y={176} taille={11}>neutre (direct)</T>
      <T x={180} y={220} taille={12} cls="s-accent-txt">L’interrupteur est toujours sur la phase</T>
    </Svg>
  )
}

function Inverseur({ x, sens }: { x: number; sens: 1 | -1 }) {
  // commun à x, contacts 1 (haut) et 2 (bas) à x + 50*sens
  const xc = x + 50 * sens
  return (
    <g>
      <g className="s-trait"><line x1={x} y1={90} x2={xc - 4 * sens} y2={66} /></g>
      <Point x={x} y={90} /><Point x={xc} y={65} /><Point x={xc} y={115} />
    </g>
  )
}

function VaEtVient() {
  return (
    <Svg vb="0 0 360 240" label="Va-et-vient : deux inverseurs reliés par deux navettes commandent une lampe">
      <Fil d="M20 90 H70" c={C.phase} />
      <Inverseur x={70} sens={1} />
      <Fil d="M120 65 H230" c={C.navette} />
      <Fil d="M120 115 H230" c={C.navette} />
      <Inverseur x={280} sens={-1} />
      <Fil d="M280 90 H320 V128" c={C.retour} />
      <Lampe x={320} y={145} r={17} />
      <Fil d="M320 162 V200 H20" c={C.neutre} />
      <T x={20} y={80} ancre="start" taille={12} cls="s-gras">L</T>
      <T x={20} y={217} ancre="start" taille={12} cls="s-gras">N</T>
      <T x={70} y={110} taille={11}>C</T>
      <T x={280} y={110} taille={11}>C</T>
      <T x={175} y={58} taille={11}>navette 1</T>
      <T x={175} y={133} taille={11}>navette 2</T>
      <T x={95} y={30} taille={11}>va-et-vient 1</T>
      <T x={255} y={30} taille={11}>va-et-vient 2</T>
      <T x={180} y={236} taille={12} cls="s-accent-txt">C = borne commune. Ici, lampe allumée.</T>
    </Svg>
  )
}

/** Bouton-poussoir dessiné sur un fil vertical, au repos (ouvert). */
function PoussoirV({ x, y }: { x: number; y: number }) {
  return (
    <g className="s-trait" fill="none">
      <polyline points={`${x},${y - 14} ${x},${y - 8} ${x - 4},${y - 8}`} />
      <polyline points={`${x},${y + 14} ${x},${y + 8} ${x - 4},${y + 8}`} />
      <line x1={x - 10} y1={y - 11} x2={x - 10} y2={y + 11} />
      <line x1={x - 10} y1={y} x2={x - 24} y2={y} strokeDasharray="3 3" />
      <line x1={x - 24} y1={y - 6} x2={x - 24} y2={y + 6} />
    </g>
  )
}

function Telerupteur() {
  return (
    <Svg vb="0 0 360 250" label="Télérupteur : les boutons-poussoirs commandent la bobine, le contact du télérupteur allume la lampe">
      <g className="s-trait" fill="none">
        <line x1={28} y1={30} x2={330} y2={30} />
        <line x1={28} y1={210} x2={330} y2={210} />
        <polyline points="80,30 80,56" /><polyline points="80,84 80,100 160,100" />
        <polyline points="160,30 160,56" /><polyline points="160,84 160,100" />
        <line x1={120} y1={100} x2={120} y2={125} />
        <rect x={105} y={125} width={30} height={40} />
        <line x1={120} y1={165} x2={120} y2={210} />
        <line x1={270} y1={30} x2={270} y2={70} />
        <line x1={270} y1={70} x2={286} y2={98} />
        <line x1={270} y1={102} x2={270} y2={128} />
        <line x1={270} y1={162} x2={270} y2={210} />
        <path d="M135 145 H200 Q 230 145 262 88" strokeDasharray="5 4" />
      </g>
      <Point x={80} y={100} /><Point x={120} y={100} /><Point x={270} y={102} />
      <Point x={80} y={30} /><Point x={160} y={30} /><Point x={270} y={30} /><Point x={120} y={210} /><Point x={270} y={210} />
      <PoussoirV x={80} y={70} />
      <PoussoirV x={160} y={70} />
      <Lampe x={270} y={145} r={17} />
      <T x={120} y={150} taille={12} cls="s-gras">TL</T>
      <T x={12} y={34} ancre="start" taille={12} cls="s-gras">L</T>
      <T x={12} y={214} ancre="start" taille={12} cls="s-gras">N</T>
      <T x={95} y={118} taille={10}>BP 1</T>
      <T x={175} y={118} taille={10}>BP 2</T>
      <T x={90} y={150} ancre="end" taille={11}>bobine</T>
      <T x={300} y={90} ancre="start" taille={11}>contact</T>
      <T x={120} y={232} taille={11} cls="s-gras">commande</T>
      <T x={270} y={232} taille={11} cls="s-gras">puissance</T>
      <T x={180} y={248} taille={11}>Le pointillé : la bobine fait basculer le contact</T>
    </Svg>
  )
}

const EtapesChantier = () => (
  <Etapes
    label="Les étapes pour réaliser un circuit"
    etapes={[
      { titre: 'Préparer', detail: 'Lire le schéma, lister le matériel, repérer.' },
      { titre: 'Consigner', detail: 'Séparer, condamner, identifier, VAT.' },
      { titre: 'Câbler', detail: 'Bonnes couleurs, bonnes sections, serrage.' },
      { titre: 'Contrôler hors tension', detail: 'Visuel, serrage, continuité.' },
      { titre: 'Mettre en service', detail: 'Par une personne habilitée, puis essais.' },
    ]}
  />
)

/* ---------- Module 6 ---------- */

function CourbesDisjoncteur() {
  const x = (k: number) => 40 + k * 21 // k = multiple du calibre In
  const zones = [
    { nom: 'B', de: 3, a: 5, y: 60, cls: 's-niv2' },
    { nom: 'C', de: 5, a: 10, y: 100, cls: 's-niv3' },
    { nom: 'D', de: 10, a: 14, y: 140, cls: 's-niv4' },
  ]
  return (
    <Svg vb="0 0 360 230" label="Courbes B, C et D : à partir de combien de fois le calibre le disjoncteur coupe instantanément">
      <g className="s-trait">
        <line x1={40} y1={180} x2={345} y2={180} />
        {[0, 1, 3, 5, 10, 14].map((k) => <line key={k} x1={x(k)} y1={176} x2={x(k)} y2={184} />)}
      </g>
      {[1, 3, 5, 10, 14].map((k) => <T key={k} x={x(k)} y={200} taille={11}>{k} In</T>)}
      {zones.map((z) => (
        <g key={z.nom}>
          <rect x={x(z.de)} y={z.y} width={x(z.a) - x(z.de)} height={26} rx={4} className={z.cls} />
          <T x={(x(z.de) + x(z.a)) / 2} y={z.y + 18} cls="s-sur-couleur">{z.nom}</T>
          <T x={x(z.de) - 6} y={z.y + 18} ancre="end" taille={11}>courbe</T>
        </g>
      ))}
      <T x={180} y={30} taille={12} cls="s-gras">Coupure instantanée (court-circuit)</T>
      <T x={180} y={46} taille={11}>entre ces multiples du calibre In</T>
      <T x={180} y={222} taille={11}>Ex. : un 16 A courbe C coupe net entre 80 A et 160 A</T>
    </Svg>
  )
}

function DifferentielPrincipe() {
  return (
    <Svg vb="0 0 360 230" label="Le différentiel compare le courant qui part par la phase et celui qui revient par le neutre">
      <rect x={30} y={40} width={80} height={110} rx={8} className="s-boite" />
      <T x={70} y={86} taille={12} cls="s-gras">différentiel</T>
      <T x={70} y={104} taille={11}>compare</T>
      <Fil d="M10 70 H30 M110 70 H250" c={C.phase} />
      <Fil d="M10 120 H30 M110 120 H250" c={C.neutre} />
      <rect x={250} y={55} width={80} height={80} rx={8} className="s-boite" />
      <T x={290} y={100} taille={12}>appareil</T>
      <Fleche x1={140} y1={58} x2={200} y2={58} />
      <T x={170} y={50} taille={11} cls="s-accent-txt">10,00 A</T>
      <Fleche x1={200} y1={136} x2={140} y2={136} />
      <T x={170} y={154} taille={11} cls="s-accent-txt">9,97 A</T>
      <path d="M290 135 V185" fill="none" className="s-accent" stroke="currentColor" strokeWidth={2.5} strokeDasharray="5 4" style={{ stroke: 'var(--accent)' }} />
      <g className="s-trait">
        <line x1={272} y1={185} x2={308} y2={185} />
        <line x1={279} y1={192} x2={301} y2={192} />
        <line x1={286} y1={199} x2={294} y2={199} />
      </g>
      <T x={300} y={168} ancre="start" taille={11} cls="s-accent-txt">fuite</T>
      <T x={300} y={182} ancre="start" taille={11} cls="s-accent-txt">30 mA</T>
      <T x={130} y={200} taille={12} cls="s-gras">Différence : 0,03 A = 30 mA</T>
      <T x={130} y={218} taille={12}>→ le différentiel coupe</T>
    </Svg>
  )
}

function TerreInstallation() {
  return (
    <Svg vb="0 0 360 240" label="La prise de terre : piquet dans le sol, conducteur de terre, borne principale, conducteurs de protection vers les prises">
      <line x1={0} y1={150} x2={360} y2={150} className="s-trait" strokeDasharray="2 6" />
      <T x={350} y={166} ancre="end" taille={11}>sol</T>
      <rect x={52} y={150} width={8} height={72} className="s-metal" />
      <T x={70} y={210} ancre="start" taille={11}>piquet de terre</T>
      <FilTerre d="M56 150 V95 H120" />
      <rect x={120} y={82} width={54} height={26} rx={4} className="s-boite" />
      <T x={147} y={99} taille={10}>borne</T>
      <T x={147} y={74} taille={10}>borne principale de terre</T>
      <FilTerre d="M174 90 H250 V44" />
      <FilTerre d="M272 32 H322 V38" />
      <T x={64} y={124} ancre="start" taille={10}>conducteur de terre</T>
      <rect x={228} y={20} width={44} height={24} rx={4} className="s-boite" />
      <T x={250} y={36} taille={10}>tableau</T>
      <rect x={300} y={38} width={44} height={24} rx={8} className="s-boite" />
      <T x={322} y={54} taille={10}>prise</T>
      <FilTerre d="M174 102 H310 V128" />
      <rect x={280} y={128} width={60} height={14} className="s-metal" />
      <T x={310} y={118} taille={10}>canalisation</T>
      <T x={180} y={236} taille={11} cls="s-gras">Toutes les masses sont reliées à la terre</T>
    </Svg>
  )
}

function TableauRangees() {
  const mod = (x: number, y: number, w: number, txt: string, sous: string, cls = 's-boite') => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={44} rx={4} className={cls} />
      <T x={x + w / 2} y={y + 19} taille={11} cls="s-gras">{txt}</T>
      <T x={x + w / 2} y={y + 35} taille={9}>{sous}</T>
    </g>
  )
  return (
    <Svg vb="0 0 360 250" label="Tableau électrique : disjoncteur de branchement, puis deux rangées avec un interrupteur différentiel 30 mA chacune">
      {mod(130, 8, 100, 'AGCP', 'branchement 500 mA', 's-boite')}
      <Fleche x1={180} y1={54} x2={180} y2={72} />
      <rect x={8} y={74} width={344} height={150} rx={8} fill="none" className="s-trait" />
      {mod(16, 84, 62, 'ID 30 mA', 'type AC', 's-boite s-id')}
      {mod(82, 84, 50, '16 A', 'éclairage')}
      {mod(136, 84, 50, '16 A', 'éclairage')}
      {mod(190, 84, 50, '20 A', 'prises')}
      {mod(244, 84, 50, '20 A', 'prises')}
      <rect x={298} y={84} width={46} height={44} rx={4} className="s-reserve" />
      <T x={321} y={110} taille={9}>réserve</T>
      {mod(16, 170, 62, 'ID 30 mA', 'type A', 's-boite s-id')}
      {mod(82, 170, 50, '32 A', 'cuisson')}
      {mod(136, 170, 50, '20 A', 'lave-linge')}
      {mod(190, 170, 50, '20 A', 'four')}
      {mod(244, 170, 50, '20 A', 'prises')}
      <rect x={298} y={170} width={46} height={44} rx={4} className="s-reserve" />
      <T x={321} y={196} taille={9}>réserve</T>
      <T x={180} y={150} taille={10}>rangée 1</T>
      <T x={180} y={240} taille={10}>rangée 2 — exemple simplifié</T>
    </Svg>
  )
}

function IbInIz() {
  const barres = [
    { nom: 'Ib', txt: 'courant d’emploi : ce que demandent les appareils', w: 130, cls: 's-niv1' },
    { nom: 'In', txt: 'calibre : à partir de quand le disjoncteur coupe', w: 210, cls: 's-niv2' },
    { nom: 'Iz', txt: 'courant admissible : ce que le câble supporte', w: 300, cls: 's-niv3' },
  ]
  return (
    <Svg vb="0 0 360 240" label="Règle de choix : Ib inférieur ou égal à In, inférieur ou égal à Iz">
      {barres.map((b, i) => (
        <g key={b.nom}>
          <rect x={20} y={14 + i * 62} width={b.w} height={28} rx={4} className={b.cls} />
          <T x={34} y={34 + i * 62} ancre="start" cls="s-sur-couleur">{b.nom}</T>
          <T x={20} y={58 + i * 62} ancre="start" taille={11}>{b.txt}</T>
        </g>
      ))}
      <T x={180} y={222} cls="s-grand s-accent-txt">Ib ≤ In ≤ Iz</T>
    </Svg>
  )
}

/* ---------- Module 7 ---------- */

function TriphaseTensions() {
  const lignes = [
    { nom: 'L1', y: 40, c: C.phase },
    { nom: 'L2', y: 80, c: '#8d6e63' },
    { nom: 'L3', y: 120, c: '#8a8a8a' },
    { nom: 'N', y: 160, c: C.neutre },
  ]
  return (
    <Svg vb="0 0 360 230" label="Réseau triphasé : 230 V entre une phase et le neutre, 400 V entre deux phases">
      {lignes.map((l) => (
        <g key={l.nom}>
          <T x={14} y={l.y + 5} cls="s-gras">{l.nom}</T>
          <Fil d={`M30 ${l.y} H340`} c={l.c} />
        </g>
      ))}
      <Fleche x1={110} y1={40} x2={110} y2={78} />
      <T x={118} y={64} ancre="start" taille={12} cls="s-accent-txt">400 V</T>
      <Fleche x1={200} y1={80} x2={200} y2={118} />
      <T x={208} y={104} ancre="start" taille={12} cls="s-accent-txt">400 V</T>
      <Fleche x1={290} y1={120} x2={290} y2={158} />
      <T x={298} y={144} ancre="start" taille={12} cls="s-accent-txt">230 V</T>
      <T x={180} y={196} taille={12} cls="s-gras">entre deux phases : 400 V (tension composée)</T>
      <T x={180} y={214} taille={12}>entre une phase et le neutre : 230 V (tension simple)</T>
    </Svg>
  )
}

function CouplageMoteur() {
  const plaque = (x0: number, titre: string, triangle: boolean) => {
    const xs = [x0 + 20, x0 + 70, x0 + 120]
    const haut = ['U1', 'V1', 'W1']
    const bas = ['W2', 'U2', 'V2']
    return (
      <g>
        <rect x={x0} y={40} width={140} height={120} rx={8} className="s-boite" />
        {xs.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={70} r={8} className="s-metal" />
            <circle cx={x} cy={130} r={8} className="s-metal" />
            <T x={x} y={56} taille={10}>{haut[i]}</T>
            <T x={x} y={152} taille={10}>{bas[i]}</T>
          </g>
        ))}
        {triangle
          ? xs.map((x) => <rect key={x} x={x - 5} y={66} width={10} height={68} rx={3} className="s-barrette" />)
          : <rect x={xs[0] - 6} y={125} width={xs[2] - xs[0] + 12} height={10} rx={3} className="s-barrette" />}
        <T x={x0 + 70} y={28} cls="s-gras">{titre}</T>
      </g>
    )
  }
  return (
    <Svg vb="0 0 360 220" label="Plaque à bornes d’un moteur : barrettes en étoile ou en triangle">
      {plaque(15, 'Étoile (Y)', false)}
      {plaque(205, 'Triangle (Δ)', true)}
      <T x={85} y={184} taille={11}>1 barrette horizontale</T>
      <T x={85} y={200} taille={11}>en bas</T>
      <T x={275} y={184} taille={11}>3 barrettes verticales</T>
      <T x={180} y={216} taille={11} cls="s-accent-txt">Les 3 phases arrivent sur U1, V1, W1</T>
    </Svg>
  )
}

function MarcheArret() {
  const x = 150
  /** Contact : ouvert au repos (no) ou fermé au repos (nf). */
  const contact = (cx: number, y: number, nf: boolean) => (
    <g className="s-trait" fill="none">
      <line x1={cx} y1={y} x2={cx} y2={y + 8} />
      <line x1={cx} y1={y + 30} x2={cx} y2={y + 38} />
      {nf
        ? <><line x1={cx} y1={y + 30} x2={cx + 9} y2={y + 6} /><line x1={cx} y1={y + 8} x2={cx + 12} y2={y + 8} /></>
        : <line x1={cx} y1={y + 30} x2={cx - 11} y2={y + 10} />}
    </g>
  )
  return (
    <Svg vb="0 0 360 310" label="Schéma de commande marche-arrêt d’un moteur avec auto-maintien">
      <Fil d="M20 16 H340" c={C.phase} />
      <T x={14} y={12} ancre="start" taille={11} cls="s-gras">phase</T>
      <Fil d="M20 294 H340" c={C.neutre} />
      <T x={14} y={290} ancre="start" taille={11} cls="s-gras">neutre</T>
      <g className="s-trait" fill="none">
        <line x1={x} y1={16} x2={x} y2={30} />
        <line x1={x} y1={68} x2={x} y2={84} />
        <line x1={x} y1={122} x2={x} y2={140} />
        <line x1={110} y1={140} x2={190} y2={140} />
        <line x1={110} y1={140} x2={110} y2={152} />
        <line x1={190} y1={140} x2={190} y2={152} />
        <line x1={110} y1={190} x2={110} y2={204} />
        <line x1={190} y1={190} x2={190} y2={204} />
        <line x1={110} y1={204} x2={190} y2={204} />
        <line x1={x} y1={204} x2={x} y2={226} />
        <line x1={x} y1={256} x2={x} y2={294} />
      </g>
      {contact(x, 30, true)}
      <T x={x + 20} y={54} ancre="start" taille={11}>F : relais thermique</T>
      {contact(x, 84, true)}
      <line x1={x + 4} y1={103} x2={x - 22} y2={103} className="s-trait" strokeDasharray="3 3" />
      <T x={x + 20} y={108} ancre="start" taille={11}>S0 : Arrêt (fermé au repos)</T>
      {contact(110, 152, false)}
      <line x1={104} y1={172} x2={84} y2={172} className="s-trait" strokeDasharray="3 3" />
      <T x={80} y={176} ancre="end" taille={11}>S1 Marche</T>
      {contact(190, 152, false)}
      <T x={200} y={168} ancre="start" taille={11} cls="s-accent-txt">KM1 : auto-maintien</T>
      <T x={200} y={182} ancre="start" taille={10}>(contact du contacteur)</T>
      <rect x={x - 22} y={226} width={44} height={30} className="s-boite" />
      <T x={x} y={246} taille={11} cls="s-gras">KM1</T>
      <T x={x + 32} y={246} ancre="start" taille={11}>bobine du contacteur</T>
    </Svg>
  )
}

function ContacteurHC() {
  const boite = (x: number, y: number, w: number, l1: string, l2: string) => (
    <g key={l1}>
      <rect x={x} y={y} width={w} height={46} rx={6} className="s-boite" />
      <T x={x + w / 2} y={y + 20} taille={11} cls="s-gras">{l1}</T>
      <T x={x + w / 2} y={y + 36} taille={10}>{l2}</T>
    </g>
  )
  return (
    <Svg vb="0 0 360 230" label="Contacteur heures creuses : le compteur commande la bobine, le contact alimente le chauffe-eau">
      <T x={10} y={22} ancre="start" taille={11} cls="s-gras">Commande</T>
      {boite(10, 32, 100, 'Compteur', 'signal heures creuses')}
      <Fleche x1={112} y1={55} x2={146} y2={55} />
      {boite(148, 32, 110, 'Bobine', 'du contacteur')}
      <line x1={203} y1={80} x2={203} y2={140} className="s-trait" strokeDasharray="4 4" />
      <T x={210} y={112} ancre="start" taille={10}>fait basculer</T>
      <T x={10} y={132} ancre="start" taille={11} cls="s-gras">Puissance</T>
      {boite(10, 142, 100, 'Disjoncteur', '20 A')}
      <Fleche x1={112} y1={165} x2={146} y2={165} />
      {boite(148, 142, 110, 'Contact', 'du contacteur')}
      <Fleche x1={260} y1={165} x2={282} y2={165} />
      {boite(284, 142, 70, 'Chauffe-', 'eau')}
      <T x={180} y={218} taille={11}>Sélecteur : 0 (arrêt) · AUTO (heures creuses) · I (marche forcée)</T>
    </Svg>
  )
}

const DemarcheDepannage = () => (
  <Etapes
    label="Les cinq étapes d’un dépannage"
    etapes={[
      { titre: 'Constater', detail: 'Écouter le client, observer, noter ce qui ne marche pas.' },
      { titre: 'Réfléchir', detail: 'Lire le schéma, lister les causes possibles.' },
      { titre: 'Vérifier', detail: 'Consigner, puis tester chaque hypothèse (VAT, ohmmètre).' },
      { titre: 'Réparer', detail: 'Remplacer ou rebrancher l’élément en défaut.' },
      { titre: 'Contrôler', detail: 'Remettre sous tension, essayer, expliquer au client.' },
    ]}
  />
)

export const SCHEMAS = {
  'triphase-tensions': TriphaseTensions,
  'couplage-moteur': CouplageMoteur,
  'marche-arret': MarcheArret,
  'contacteur-hc': ContacteurHC,
  'demarche-depannage': DemarcheDepannage,
  'courbes-disjoncteur': CourbesDisjoncteur,
  'differentiel-principe': DifferentielPrincipe,
  'terre-installation': TerreInstallation,
  'tableau-rangees': TableauRangees,
  'ib-in-iz': IbInIz,
  'prise-raccordement': PriseRaccordement,
  'simple-allumage': SimpleAllumage,
  'va-et-vient': VaEtVient,
  telerupteur: Telerupteur,
  'etapes-chantier': EtapesChantier,
  'circuit-serie': CircuitSerie,
  'circuit-parallele': CircuitParallele,
  'circuit-mixte': CircuitMixte,
  'symboles-normalises': SymbolesNormalises,
  'types-schemas': TypesSchemas,
  'couleurs-fils': CouleursFils,
  'designation-cable': DesignationCable,
  'symboles-appareillage': SymbolesAppareillage,
  'outil-isole': OutilIsole,
  'multimetre-branchement': MultimetreBranchement,
  'categories-mesure': CategoriesMesure,
  'pince-ampere': PinceAmpere,
  'vat-points': VatPoints,
  'circuit-simple': CircuitSimple,
  'analogie-eau': AnalogieEau,
  'resistance-fil': ResistanceFil,
  'triangle-ohm': TriangleOhm,
  'triangle-puissance': TrianglePuissance,
  'energie-surface': EnergieSurface,
  'domaines-tension': DomainesTension,
  'effets-courant': EffetsCourant,
  'premiers-secours': PremiersSecours,
  consignation: Consignation,
  'habilitation-symbole': HabilitationSymbole,
}

export type SchemaId = keyof typeof SCHEMAS

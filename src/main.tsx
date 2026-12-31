import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './style.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Demande au navigateur de garder durablement la progression (sinon il peut faire
// le ménage quand l'appareil manque de place). S'il refuse, rien ne change.
navigator.storage?.persist?.().catch(() => {})

// Version en ligne seulement : installe le service worker (fonctionnement hors ligne).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* sans service worker, l'app marche quand même, simplement pas hors ligne */
    })
  })
}

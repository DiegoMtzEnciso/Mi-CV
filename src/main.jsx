import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GlassProvider } from '@/components/glassyui/glass-provider'
import { GlassTooltipProvider } from '@/components/glassyui/glass-tooltip'
import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import './styles/tokens.css'
import './styles/global.css'

// liquid.css no se importa aquí: cada componente de Glassy UI ya lo importa.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlassProvider>
      <LanguageProvider>
        <GlassTooltipProvider delayDuration={150}>
          <App />
        </GlassTooltipProvider>
      </LanguageProvider>
    </GlassProvider>
  </StrictMode>,
)

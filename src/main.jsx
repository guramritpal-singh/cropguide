import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { LanguageProvider, startLanguage } from './language.jsx'
import './styles.css'

const initial = startLanguage()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider initial={initial}>
      <App />
    </LanguageProvider>
  </StrictMode>,
)

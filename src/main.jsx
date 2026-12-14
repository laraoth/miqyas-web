import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'
import { applyDocumentLocale } from '@/common/i18n/applyLocale.js'
import { applyDocumentTheme } from '@/common/theme/applyTheme.js'
import { useLocaleStore } from '@/store/useLocaleStore.js'
import { useThemeStore } from '@/store/useThemeStore.js'

applyDocumentTheme(useThemeStore.getState().theme)
applyDocumentLocale(useLocaleStore.getState().locale)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

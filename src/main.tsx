import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LoginPage from './pages/login/index.tsx'
import { CssBaseline, ThemeProvider } from '@mui/material'
import getTheme from './providers/theme/index.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={getTheme('light')}>
      <CssBaseline/>
        <LoginPage />
    </ThemeProvider>
  </StrictMode>,
)

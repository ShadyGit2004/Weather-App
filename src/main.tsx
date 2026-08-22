import { ThemeProvider } from './components/theme/themeProvider.tsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from 'sonner'
import WeatherContext from './contexts/WeatherContext.tsx'

createRoot(document.getElementById('root')!).render(
  <WeatherContext>
    <ThemeProvider>
      <Toaster position='top-right'/>
      <App />
    </ThemeProvider>
  </WeatherContext>
)

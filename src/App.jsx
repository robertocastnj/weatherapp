import { AppProvider } from './context/AppContext'
import Home from './pages/home'

export default function App() {
  return (
    <AppProvider>
      <Home />
    </AppProvider>
  )
}

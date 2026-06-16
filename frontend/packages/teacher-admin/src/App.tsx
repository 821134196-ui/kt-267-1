import { BrowserRouter } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import AppRouter from './router'

function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <AppRouter />
      </AnimatePresence>
    </BrowserRouter>
  )
}

export default App

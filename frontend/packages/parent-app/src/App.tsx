import { BrowserRouter } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import AppRouter from './router'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-[375px] min-h-screen bg-white relative overflow-hidden shadow-xl">
        <BrowserRouter>
          <AnimatePresence mode="wait">
            <AppRouter />
          </AnimatePresence>
        </BrowserRouter>
      </div>
    </div>
  )
}

export default App

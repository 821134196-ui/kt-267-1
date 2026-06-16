import { Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CareRecords from './pages/CareRecords'
import HealthCheck from './pages/HealthCheck'
import Reminders from './pages/Reminders'
import AlbumManage from './pages/AlbumManage'
import ChildrenRoster from './pages/ChildrenRoster'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.4,
}

function AnimatedPage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}

function AppRouter() {
  const location = useLocation()

  return (
    <Routes location={location} key={location.pathname}>
      <Route
        path="/login"
        element={
          <AnimatedPage>
            <Login />
          </AnimatedPage>
        }
      />
      <Route element={<MainLayout />}>
        <Route
          path="/"
          index
          element={
            <AnimatedPage>
              <Dashboard />
            </AnimatedPage>
          }
        />
        <Route
          path="/dashboard"
          element={
            <AnimatedPage>
              <Dashboard />
            </AnimatedPage>
          }
        />
        <Route
          path="/records"
          element={
            <AnimatedPage>
              <CareRecords />
            </AnimatedPage>
          }
        />
        <Route
          path="/health-check"
          element={
            <AnimatedPage>
              <HealthCheck />
            </AnimatedPage>
          }
        />
        <Route
          path="/reminders"
          element={
            <AnimatedPage>
              <Reminders />
            </AnimatedPage>
          }
        />
        <Route
          path="/album"
          element={
            <AnimatedPage>
              <AlbumManage />
            </AnimatedPage>
          }
        />
        <Route
          path="/children"
          element={
            <AnimatedPage>
              <ChildrenRoster />
            </AnimatedPage>
          }
        />
      </Route>
    </Routes>
  )
}

export default AppRouter

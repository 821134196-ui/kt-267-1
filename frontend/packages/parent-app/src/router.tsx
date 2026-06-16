import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import MobileLayout from './layouts/MobileLayout'
import Login from './pages/Login'
import Home from './pages/Home'
import DailyReport from './pages/DailyReport'
import HealthProfile from './pages/HealthProfile'
import Album from './pages/Album'
import Messages from './pages/Messages'
import Leave from './pages/Leave'
import PickupAuth from './pages/PickupAuth'
import Surveys from './pages/Surveys'
import Payment from './pages/Payment'
import { useAppStore } from './store'

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -20 },
}

const pageTransition = {
  type: 'tween',
  ease: 'easeOut',
  duration: 0.3,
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
  const isLoggedIn = useAppStore((s) => s.isLoggedIn)

  if (!isLoggedIn && location.pathname !== '/login') {
    return <Navigate to="/login" replace />
  }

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
      <Route element={<MobileLayout />}>
        <Route
          path="/"
          index
          element={
            <AnimatedPage>
              <Home />
            </AnimatedPage>
          }
        />
        <Route
          path="/home"
          element={
            <AnimatedPage>
              <Home />
            </AnimatedPage>
          }
        />
        <Route
          path="/daily-report"
          element={
            <AnimatedPage>
              <DailyReport />
            </AnimatedPage>
          }
        />
        <Route
          path="/health"
          element={
            <AnimatedPage>
              <HealthProfile />
            </AnimatedPage>
          }
        />
        <Route
          path="/album"
          element={
            <AnimatedPage>
              <Album />
            </AnimatedPage>
          }
        />
        <Route
          path="/messages"
          element={
            <AnimatedPage>
              <Messages />
            </AnimatedPage>
          }
        />
        <Route
          path="/leave"
          element={
            <AnimatedPage>
              <Leave />
            </AnimatedPage>
          }
        />
        <Route
          path="/pickup"
          element={
            <AnimatedPage>
              <PickupAuth />
            </AnimatedPage>
          }
        />
        <Route
          path="/surveys"
          element={
            <AnimatedPage>
              <Surveys />
            </AnimatedPage>
          }
        />
        <Route
          path="/payment"
          element={
            <AnimatedPage>
              <Payment />
            </AnimatedPage>
          }
        />
      </Route>
    </Routes>
  )
}

export default AppRouter

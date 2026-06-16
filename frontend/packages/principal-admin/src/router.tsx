import { Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Organization from './pages/Organization'
import ChildArchives from './pages/ChildArchives'
import TeacherArchives from './pages/TeacherArchives'
import Announcements from './pages/Announcements'
import LeaveApprovals from './pages/LeaveApprovals'
import Reports from './pages/Reports'
import Permissions from './pages/Permissions'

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
          path="/organization"
          element={
            <AnimatedPage>
              <Organization />
            </AnimatedPage>
          }
        />
        <Route
          path="/child-archives"
          element={
            <AnimatedPage>
              <ChildArchives />
            </AnimatedPage>
          }
        />
        <Route
          path="/teacher-archives"
          element={
            <AnimatedPage>
              <TeacherArchives />
            </AnimatedPage>
          }
        />
        <Route
          path="/announcements"
          element={
            <AnimatedPage>
              <Announcements />
            </AnimatedPage>
          }
        />
        <Route
          path="/leave-approvals"
          element={
            <AnimatedPage>
              <LeaveApprovals />
            </AnimatedPage>
          }
        />
        <Route
          path="/reports"
          element={
            <AnimatedPage>
              <Reports />
            </AnimatedPage>
          }
        />
        <Route
          path="/permissions"
          element={
            <AnimatedPage>
              <Permissions />
            </AnimatedPage>
          }
        />
      </Route>
    </Routes>
  )
}

export default AppRouter

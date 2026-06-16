import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, FileText, Image, User, Bell, ChevronLeft } from 'lucide-react'
import { useAppStore } from '../store'

interface TabItem {
  key: string
  label: string
  icon: React.ReactNode
  path: string
  gradient: string
}

const tabs: TabItem[] = [
  {
    key: 'home',
    label: '首页',
    icon: <Home size={22} />,
    path: '/home',
    gradient: 'from-emerald-400 to-green-500',
  },
  {
    key: 'daily',
    label: '日报',
    icon: <FileText size={22} />,
    path: '/daily-report',
    gradient: 'from-sky-400 to-blue-500',
  },
  {
    key: 'album',
    label: '相册',
    icon: <Image size={22} />,
    path: '/album',
    gradient: 'from-pink-400 to-rose-500',
  },
  {
    key: 'profile',
    label: '我的',
    icon: <User size={22} />,
    path: '/profile-placeholder',
    gradient: 'from-amber-400 to-orange-500',
  },
]

const routeTitles: Record<string, { title: string; showBack: boolean }> = {
  '/home': { title: '今日概览', showBack: false },
  '/daily-report': { title: '今日日报', showBack: false },
  '/health': { title: '健康档案', showBack: true },
  '/album': { title: '家园相册', showBack: false },
  '/messages': { title: '消息中心', showBack: true },
  '/leave': { title: '请假申请', showBack: true },
  '/pickup': { title: '接送授权', showBack: true },
  '/surveys': { title: '问卷调研', showBack: true },
  '/payment': { title: '费用缴费', showBack: true },
}

function MobileLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const child = useAppStore((s) => s.child)
  const unreadCount = useAppStore((s) => s.unreadCount)

  const currentPath = location.pathname
  const activeTab = tabs.find((t) => t.key === getActiveTabKey(currentPath))
  const routeInfo = routeTitles[currentPath] || { title: '托育照护', showBack: true }

  const isProfileTab = currentPath === '/profile-placeholder'
  const showTabBar = tabs.some((t) => t.path === currentPath) || isProfileTab

  function getActiveTabKey(path: string) {
    if (path === '/' || path === '/home') return 'home'
    if (path === '/daily-report') return 'daily'
    if (path === '/album') return 'album'
    if (path === '/profile-placeholder') return 'profile'
    return ''
  }

  function handleTabClick(tab: TabItem) {
    if (tab.key === 'profile') {
      navigate('/messages')
    } else {
      navigate(tab.path)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-white">
      <header className="safe-top sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="h-12 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1">
            {routeInfo.showBack && (
              <button
                onClick={() => navigate(-1)}
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 active:bg-gray-200 transition-colors -ml-2"
              >
                <ChevronLeft size={22} className="text-gray-700" />
              </button>
            )}
            {!routeInfo.showBack && child && (
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-100 to-green-200 flex items-center justify-center text-lg">
                {child.avatar}
              </div>
            )}
            <div className="flex flex-col">
              <h1 className="text-base font-semibold text-gray-900 leading-tight">
                {routeInfo.title}
              </h1>
              {!routeInfo.showBack && child && (
                <span className="text-xs text-gray-500">
                  {child.name} · {child.className}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={() => navigate('/messages')}
            className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 active:bg-gray-200 transition-colors"
          >
            <Bell size={20} className="text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto bg-gray-50">
        <Outlet />
      </main>

      {showTabBar && (
        <nav className="safe-bottom sticky bottom-0 z-30 bg-white border-t border-gray-100">
          <div className="h-16 flex items-center justify-around px-2">
            {tabs.map((tab) => {
              const isActive =
                (tab.key === 'home' && (currentPath === '/' || currentPath === '/home')) ||
                (tab.key !== 'home' &&
                  (currentPath === tab.path ||
                    (tab.key === 'profile' &&
                      ['/messages', '/health', '/leave', '/pickup', '/surveys', '/payment', '/profile-placeholder'].includes(
                        currentPath,
                      ))))
              return (
                <button
                  key={tab.key}
                  onClick={() => handleTabClick(tab)}
                  className="relative flex-1 h-full flex flex-col items-center justify-center gap-0.5"
                >
                  <motion.div
                    className={`flex items-center justify-center ${
                      isActive ? '' : 'text-gray-400'
                    }`}
                    animate={
                      isActive
                        ? {
                            scale: [1, 1.1, 1],
                            transition: { duration: 0.3 },
                          }
                        : {}
                    }
                  >
                    {isActive ? (
                      <div
                        className={`bg-gradient-to-br ${tab.gradient} p-1.5 rounded-xl text-white shadow-lg`}
                      >
                        {tab.icon}
                      </div>
                    ) : (
                      <div className="p-1.5">{tab.icon}</div>
                    )}
                  </motion.div>
                  <span
                    className={`text-[10px] font-medium transition-colors ${
                      isActive ? 'text-emerald-600' : 'text-gray-400'
                    }`}
                  >
                    {tab.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className={`absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-b-full bg-gradient-to-r ${tab.gradient}`}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </nav>
      )}
    </div>
  )
}

export default MobileLayout

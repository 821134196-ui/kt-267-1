import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  ClipboardList,
  HeartPulse,
  Bell,
  Images,
  Users,
  Search,
  ChevronDown,
  LogOut,
  Sparkles,
  Menu,
  X,
} from 'lucide-react'

const navItems = [
  { path: '/dashboard', label: '首页', icon: Home, badge: null },
  { path: '/records', label: '照护记录', icon: ClipboardList, badge: '12' },
  { path: '/health-check', label: '晨午检', icon: HeartPulse, badge: null },
  { path: '/reminders', label: '健康提醒', icon: Bell, badge: '5' },
  { path: '/album', label: '家园相册', icon: Images, badge: null },
  { path: '/children', label: '婴幼儿名册', icon: Users, badge: null },
]

function MainLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const isActive = (path: string) => {
    return location.pathname === path || (path === '/dashboard' && location.pathname === '/')
  }

  return (
    <div className="flex min-h-screen">
      <AnimatePresence>
        <motion.aside
          initial={false}
          animate={{ width: sidebarOpen ? 280 : 88 }}
          className="fixed left-0 top-0 h-screen z-40 bg-gradient-to-b from-white to-primary-50/30 border-r border-primary-100/50 shadow-soft flex flex-col"
        >
          <div className="flex items-center justify-between p-6 border-b border-primary-100/50">
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-soft">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="font-bold text-lg text-gray-800">小豆芽托育</h1>
                    <p className="text-xs text-gray-500">教师工作台</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {!sidebarOpen && (
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-soft mx-auto">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-xl hover:bg-primary-100 transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5 text-gray-500" /> : <Menu className="w-5 h-5 text-gray-500" />}
            </button>
          </div>

          <div className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item, idx) => {
              const Icon = item.icon
              const active = isActive(item.path)
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <div
                    onClick={() => navigate(item.path)}
                    className={`nav-item group ${
                      active ? 'nav-item-active' : 'nav-item-inactive'
                    }`}
                  >
                    <div className={`relative ${active ? '' : 'group-hover:scale-110 transition-transform'}`}>
                      <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
                      {item.badge && (
                        <span className={`absolute -top-2 -right-2 w-5 h-5 text-xs rounded-full flex items-center justify-center ${
                          active ? 'bg-white text-primary-600' : 'bg-red-500 text-white'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <AnimatePresence>
                      {sidebarOpen && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="font-medium text-sm flex-1"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="p-4"
              >
                <div className="glass-card p-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-200/40 to-warm-200/40 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <p className="text-xs text-gray-500 mb-2">今日照护进度</p>
                  <div className="flex items-end gap-2 mb-3">
                    <span className="text-3xl font-bold text-gray-800">78%</span>
                    <span className="text-xs text-primary-600 mb-1.5 font-medium">+12%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '78%' }}
                      transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-primary-400 to-primary-500 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.aside>
      </AnimatePresence>

      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-24'}`}>
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-primary-100/50">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-4 flex-1 max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索孩子、记录、相册..."
                  className="input-soft pl-12 py-2.5"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-3 rounded-2xl hover:bg-primary-50 transition-colors group">
                <Bell className="w-5 h-5 text-gray-600 group-hover:text-primary-600" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-3 p-2 pr-4 rounded-2xl hover:bg-primary-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center text-white font-bold shadow-soft">
                    李
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="font-semibold text-sm text-gray-800">李老师</p>
                    <p className="text-xs text-gray-500">向日葵小班</p>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-56 glass-card p-2 z-50"
                    >
                      <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors text-left">
                        <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center">
                          <Users className="w-4 h-4 text-primary-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">个人中心</span>
                      </button>
                      <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors text-left">
                        <div className="w-9 h-9 rounded-xl bg-warm-100 flex items-center justify-center">
                          <Sparkles className="w-4 h-4 text-warm-500" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">班级设置</span>
                      </button>
                      <div className="h-px bg-gray-100 my-2" />
                      <button
                        onClick={() => navigate('/login')}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors text-left"
                      >
                        <div className="w-9 h-9 rounded-xl bg-red-100 flex items-center justify-center">
                          <LogOut className="w-4 h-4 text-red-500" />
                        </div>
                        <span className="text-sm font-medium text-red-600">退出登录</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  GraduationCap,
  HeartHandshake,
  Baby,
  ArrowRight,
} from 'lucide-react'

type Role = 'principal' | 'teacher' | 'parent'

const roles = [
  { key: 'principal' as Role, label: '园长', icon: GraduationCap, color: 'from-primary-400 to-primary-600' },
  { key: 'teacher' as Role, label: '教师', icon: HeartHandshake, color: 'from-warm-400 to-warm-600' },
  { key: 'parent' as Role, label: '家长', icon: Baby, color: 'from-rose-300 to-rose-500' },
]

function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('principal')
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ username: 'admin', password: '123456' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    navigate('/dashboard')
  }

  const activeRole = roles.find(r => r.key === role)!

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-primary-200/60 to-primary-400/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -20, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-warm-200/60 to-warm-400/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            y: [0, -20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-gradient-to-br from-soft-purple/60 to-soft-pink/40 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.8 }}
            className="inline-flex w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-400 to-primary-600 items-center justify-center shadow-soft mb-4"
          >
            <Sparkles className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">小豆芽托育照护</h1>
          <p className="text-gray-500">用心守护每一个孩子的成长</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 via-warm-400 to-primary-400" />

          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-3 text-center">选择登录身份</p>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((r) => {
                const Icon = r.icon
                const active = role === r.key
                return (
                  <motion.button
                    key={r.key}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setRole(r.key)}
                    className={`relative p-4 rounded-2xl transition-all duration-300 ${
                      active
                        ? `bg-gradient-to-br ${r.color} text-white shadow-lg`
                        : 'bg-white/50 border-2 border-gray-100 hover:border-primary-200 text-gray-600'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-1.5 ${active ? '' : 'opacity-70'}`} strokeWidth={active ? 2.5 : 2} />
                    <span className="text-sm font-medium block">{r.label}</span>
                    <AnimatePresence>
                      {active && (
                        <motion.div
                          layoutId="role-indicator"
                          className="absolute inset-0 rounded-2xl ring-2 ring-white/30 pointer-events-none"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}
                    </AnimatePresence>
                  </motion.button>
                )
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <User className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="请输入账号"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="input-soft pl-12"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="请输入密码"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-soft pl-12 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 text-gray-400" />
                ) : (
                  <Eye className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-between text-sm"
            >
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded-md border-2 border-gray-200 text-primary-500 focus:ring-primary-300"
                />
                <span className="text-gray-600 group-hover:text-primary-600 transition-colors">记住登录状态</span>
              </label>
              <button type="button" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
                忘记密码？
              </button>
            </motion.div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className={`w-full py-4 rounded-2xl font-semibold text-white shadow-soft transition-all duration-300 relative overflow-hidden bg-gradient-to-r ${activeRole.color} ${
                loading ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-lg'
              }`}
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  登录中...
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  进入{activeRole.label}端
                  <ArrowRight className="w-5 h-5" />
                </span>
              )}
            </motion.button>
          </form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 pt-6 border-t border-gray-100 text-center"
          >
            <p className="text-sm text-gray-500">
              还没有账号？
              <button type="button" className="text-primary-600 hover:text-primary-700 font-medium ml-1">
                联系管理员开通
              </button>
            </p>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-xs text-gray-400 mt-6"
        >
          © 2026 小豆芽托育照护平台 · 用爱陪伴成长
        </motion.p>
      </div>
    </div>
  )
}

export default Login

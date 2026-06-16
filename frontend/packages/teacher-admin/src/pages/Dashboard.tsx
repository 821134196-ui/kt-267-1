import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  UtensilsCrossed,
  Moon,
  Bath,
  Droplets,
  Smile,
  Thermometer,
  Check,
  CheckCheck,
  Plus,
  Clock,
  Calendar,
  TrendingUp,
  Zap,
  X,
} from 'lucide-react'

type CareType = 'meal' | 'nap' | 'toilet' | 'water' | 'emotion' | 'temperature'

const careTypes = [
  { key: 'meal' as CareType, label: '进食', icon: UtensilsCrossed, color: 'from-orange-400 to-orange-500', bg: 'bg-soft-orange', light: 'bg-orange-50', count: 28 },
  { key: 'nap' as CareType, label: '午睡', icon: Moon, color: 'from-indigo-400 to-indigo-500', bg: 'bg-indigo-50', light: 'bg-indigo-50', count: 26 },
  { key: 'toilet' as CareType, label: '如厕', icon: Bath, color: 'from-blue-400 to-blue-500', bg: 'bg-soft-blue', light: 'bg-blue-50', count: 22 },
  { key: 'water' as CareType, label: '饮水', icon: Droplets, color: 'from-cyan-400 to-cyan-500', bg: 'bg-cyan-50', light: 'bg-cyan-50', count: 30 },
  { key: 'emotion' as CareType, label: '情绪', icon: Smile, color: 'from-warm-400 to-warm-500', bg: 'bg-warm-50', light: 'bg-warm-50', count: 24 },
  { key: 'temperature' as CareType, label: '体温', icon: Thermometer, color: 'from-rose-400 to-rose-500', bg: 'bg-rose-50', light: 'bg-rose-50', count: 25 },
]

const mockChildren = [
  { id: '1', name: '小明', avatar: 'bg-gradient-to-br from-primary-300 to-primary-500', hasAllergy: true },
  { id: '2', name: '小红', avatar: 'bg-gradient-to-br from-pink-300 to-pink-500', hasAllergy: false },
  { id: '3', name: '小华', avatar: 'bg-gradient-to-br from-blue-300 to-blue-500', hasAllergy: true },
  { id: '4', name: '小丽', avatar: 'bg-gradient-to-br from-purple-300 to-purple-500', hasAllergy: false },
  { id: '5', name: '小强', avatar: 'bg-gradient-to-br from-warm-300 to-warm-500', hasAllergy: false },
  { id: '6', name: '小芳', avatar: 'bg-gradient-to-br from-emerald-300 to-emerald-500', hasAllergy: true },
  { id: '7', name: '小伟', avatar: 'bg-gradient-to-br from-teal-300 to-teal-500', hasAllergy: false },
  { id: '8', name: '小娟', avatar: 'bg-gradient-to-br from-rose-300 to-rose-500', hasAllergy: false },
  { id: '9', name: '小军', avatar: 'bg-gradient-to-br from-amber-300 to-amber-500', hasAllergy: false },
  { id: '10', name: '小燕', avatar: 'bg-gradient-to-br from-violet-300 to-violet-500', hasAllergy: true },
  { id: '11', name: '小龙', avatar: 'bg-gradient-to-br from-lime-300 to-lime-500', hasAllergy: false },
  { id: '12', name: '小凤', avatar: 'bg-gradient-to-br from-fuchsia-300 to-fuchsia-500', hasAllergy: false },
]

function useClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return time
}

function Dashboard() {
  const navigate = useNavigate()
  const time = useClock()
  const [selectedChildren, setSelectedChildren] = useState<string[]>([])
  const [selectedCareType, setSelectedCareType] = useState<CareType | null>(null)
  const [showQuickModal, setShowQuickModal] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const progress = 78

  const toggleChild = (id: string) => {
    setSelectedChildren((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  const selectAll = () => {
    setSelectedChildren(mockChildren.map((c) => c.id))
  }

  const clearSelection = () => {
    setSelectedChildren([])
  }

  const handleQuickRecord = (type: CareType) => {
    if (selectedChildren.length === 0) {
      setToast('请先勾选孩子~')
      setTimeout(() => setToast(null), 2000)
      return
    }
    setSelectedCareType(type)
    setShowQuickModal(true)
  }

  const confirmQuickRecord = async () => {
    setShowQuickModal(false)
    const type = careTypes.find((c) => c.key === selectedCareType)!
    setToast(`已为 ${selectedChildren.length} 名孩子记录${type.label}`)
    setTimeout(() => setToast(null), 2500)
    setSelectedChildren([])
    setSelectedCareType(null)
  }

  const dateStr = time.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  const circumference = 2 * Math.PI * 56
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gray-900/90 text-white rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-2"
          >
            <Check className="w-5 h-5 text-primary-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row gap-6 items-start justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Calendar className="w-4 h-4" />
            <span>{dateStr}</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-1">早上好，李老师 👋</h1>
          <p className="text-gray-500">今天有 <span className="text-primary-600 font-semibold">12</span> 位小朋友，一起加油吧！</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-5 flex items-center gap-5"
        >
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 -rotate-90">
              <circle cx="64" cy="64" r="56" strokeWidth="10" className="stroke-primary-100 fill-none" />
              <motion.circle
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                cx="64"
                cy="64"
                r="56"
                strokeWidth="10"
                className="stroke-primary-500 fill-none"
                strokeLinecap="round"
                strokeDasharray={circumference}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-gray-800">{progress}%</span>
              <span className="text-xs text-gray-500">今日完成</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center">
                <CheckCheck className="w-4 h-4 text-primary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">156 条记录</p>
                <p className="text-xs text-gray-500">已录入今日</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-9 h-9 rounded-xl bg-warm-100 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-warm-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">+12% 效率</p>
                <p className="text-xs text-gray-500">较昨日</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-500 flex items-center justify-center shadow-soft">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">批量快速打卡</h3>
              <p className="text-xs text-gray-500">
                已选择 <span className="text-primary-600 font-bold">{selectedChildren.length}</span> / {mockChildren.length} 名孩子
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={selectAll}
              className="px-4 py-2 rounded-full text-sm font-medium bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors"
            >
              全选
            </button>
            <button
              onClick={clearSelection}
              className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            >
              清空
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-4">
          {careTypes.map((type, idx) => {
            const Icon = type.icon
            return (
              <motion.button
                key={type.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + idx * 0.03 }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleQuickRecord(type.key)}
                className={`p-3 rounded-2xl bg-gradient-to-br ${type.color} text-white shadow-soft transition-all relative overflow-hidden group`}
              >
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-white/10 rounded-full" />
                <Icon className="w-6 h-6 mx-auto mb-1.5" strokeWidth={2.2} />
                <p className="text-sm font-medium">{type.label}</p>
                <p className="text-xs opacity-80">{type.count}次</p>
              </motion.button>
            )
          })}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {mockChildren.map((child, idx) => {
            const selected = selectedChildren.includes(child.id)
            return (
              <motion.div
                key={child.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.03 }}
                whileHover={{ scale: selected ? 1.02 : 1.05 }}
                onClick={() => toggleChild(child.id)}
                className={`relative p-3 rounded-2xl cursor-pointer transition-all ${
                  selected
                    ? 'bg-primary-50 ring-2 ring-primary-400 shadow-soft'
                    : 'bg-white/60 hover:bg-white border border-gray-100'
                }`}
              >
                {selected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center shadow-soft"
                  >
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                )}
                {child.hasAllergy && !selected && (
                  <div className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-rose-400" title="过敏体质" />
                )}
                <div className={`w-12 h-12 mx-auto rounded-2xl ${child.avatar} flex items-center justify-center text-white font-bold text-lg shadow-soft mb-2`}>
                  {child.name.charAt(0)}
                </div>
                <p className={`text-center text-sm font-medium ${selected ? 'text-primary-700' : 'text-gray-700'}`}>
                  {child.name}
                </p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold text-gray-800">六大照护进度</h3>
              <p className="text-sm text-gray-500">今日各类型完成情况</p>
            </div>
            <button
              onClick={() => navigate('/records')}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
            >
              查看全部
            </button>
          </div>
          <div className="space-y-4">
            {careTypes.map((type, idx) => {
              const Icon = type.icon
              const percent = Math.round((type.count / 32) * 100)
              return (
                <motion.div
                  key={type.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + idx * 0.05 }}
                  className="flex items-center gap-4"
                >
                  <div className={`w-11 h-11 rounded-xl ${type.light} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 bg-gradient-to-br ${type.color} text-transparent bg-clip-text`} style={{ color: type.key === 'meal' ? '#f97316' : undefined }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-medium text-gray-700 text-sm">{type.label}</span>
                      <span className="text-sm font-semibold text-gray-600">{type.count}/32 次 · {percent}%</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        transition={{ duration: 1, delay: 0.4 + idx * 0.08, ease: 'easeOut' }}
                        className={`h-full rounded-full bg-gradient-to-r ${type.color}`}
                      />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card p-6 flex flex-col"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-2">实时时钟</h3>
          <p className="text-sm text-gray-500 mb-5">当前时间</p>
          <div className="flex-1 flex flex-col items-center justify-center py-6">
            <div className="relative w-40 h-40 mb-5">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-100 to-primary-200/50" />
              <div className="absolute inset-2 rounded-full bg-white shadow-inner flex items-center justify-center">
                <motion.div
                  animate={{ rotate: (time.getHours() % 12) * 30 + time.getMinutes() * 0.5 }}
                  className="absolute w-1.5 h-10 bg-gray-700 rounded-full origin-bottom"
                  style={{ bottom: '50%' }}
                />
                <motion.div
                  animate={{ rotate: time.getMinutes() * 6 }}
                  className="absolute w-1 h-14 bg-gray-600 rounded-full origin-bottom"
                  style={{ bottom: '50%' }}
                />
                <motion.div
                  animate={{ rotate: time.getSeconds() * 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="absolute w-0.5 h-16 bg-primary-500 rounded-full origin-bottom"
                  style={{ bottom: '50%' }}
                />
                <div className="absolute w-3 h-3 rounded-full bg-gray-800" />
              </div>
            </div>
            <motion.p
              key={time.toTimeString()}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-gray-800 font-mono tracking-wider"
            >
              {time.toLocaleTimeString('zh-CN', { hour12: false })}
            </motion.p>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showQuickModal && selectedCareType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowQuickModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-gray-800">确认录入</h3>
                <button
                  onClick={() => setShowQuickModal(false)}
                  className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              {(() => {
                const type = careTypes.find((c) => c.key === selectedCareType)!
                const Icon = type.icon
                return (
                  <>
                    <div className={`p-5 rounded-2xl bg-gradient-to-br ${type.color} text-white mb-5 text-center`}>
                      <Icon className="w-12 h-12 mx-auto mb-2" />
                      <p className="text-lg font-bold">{type.label}记录</p>
                    </div>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                        <span className="text-gray-600 text-sm">选择孩子</span>
                        <span className="font-semibold text-gray-800">{selectedChildren.length} 名</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                        <span className="text-gray-600 text-sm">录入时间</span>
                        <span className="font-semibold text-gray-800">{time.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                        <span className="text-gray-600 text-sm">录入教师</span>
                        <span className="font-semibold text-gray-800">李老师</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowQuickModal(false)}
                        className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        取消
                      </button>
                      <button
                        onClick={confirmQuickRecord}
                        className={`flex-1 py-3 rounded-2xl font-medium text-white shadow-soft bg-gradient-to-r ${type.color} hover:shadow-lg transition-all`}
                      >
                        确认录入
                      </button>
                    </div>
                  </>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => navigate('/records')}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 text-white shadow-2xl flex items-center justify-center z-40"
      >
        <Plus className="w-7 h-7" strokeWidth={2.5} />
      </motion.button>
    </div>
  )
}

export default Dashboard

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HeartPulse,
  Thermometer,
  Smile,
  Hand,
  Droplets,
  Moon,
  AlertTriangle,
  Check,
  Send,
  User,
  Sun,
} from 'lucide-react'

type CheckType = 'morning' | 'noon'
type AbnormalKey = 'temperature' | 'oral' | 'hands' | 'skin' | 'mental'

interface ChildCheckItem {
  id: string
  name: string
  avatar: string
  temperature: number
  abnormalItems: AbnormalKey[]
  checked: boolean
}

const abnormalConfigs: Record<AbnormalKey, { label: string; icon: typeof Thermometer; color: string }> = {
  temperature: { label: '体温异常', icon: Thermometer, color: 'text-rose-500 bg-rose-50 border-rose-200' },
  oral: { label: '口腔异常', icon: Smile, color: 'text-pink-500 bg-pink-50 border-pink-200' },
  hands: { label: '手部不洁/皮疹', icon: Hand, color: 'text-amber-500 bg-amber-50 border-amber-200' },
  skin: { label: '皮肤异常', icon: Droplets, color: 'text-violet-500 bg-violet-50 border-violet-200' },
  mental: { label: '精神状态差', icon: Moon, color: 'text-indigo-500 bg-indigo-50 border-indigo-200' },
}

const initialChildren: ChildCheckItem[] = [
  { id: '1', name: '小明', avatar: 'bg-gradient-to-br from-primary-300 to-primary-500', temperature: 36.5, abnormalItems: [], checked: false },
  { id: '2', name: '小红', avatar: 'bg-gradient-to-br from-pink-300 to-pink-500', temperature: 37.8, abnormalItems: ['temperature'], checked: false },
  { id: '3', name: '小华', avatar: 'bg-gradient-to-br from-blue-300 to-blue-500', temperature: 36.7, abnormalItems: [], checked: false },
  { id: '4', name: '小丽', avatar: 'bg-gradient-to-br from-purple-300 to-purple-500', temperature: 36.4, abnormalItems: ['oral'], checked: false },
  { id: '5', name: '小强', avatar: 'bg-gradient-to-br from-warm-300 to-warm-500', temperature: 36.9, abnormalItems: [], checked: false },
  { id: '6', name: '小芳', avatar: 'bg-gradient-to-br from-emerald-300 to-emerald-500', temperature: 37.2, abnormalItems: ['hands', 'skin'], checked: false },
  { id: '7', name: '小伟', avatar: 'bg-gradient-to-br from-teal-300 to-teal-500', temperature: 36.6, abnormalItems: [], checked: false },
  { id: '8', name: '小娟', avatar: 'bg-gradient-to-br from-rose-300 to-rose-500', temperature: 36.8, abnormalItems: ['mental'], checked: false },
  { id: '9', name: '小军', avatar: 'bg-gradient-to-br from-amber-300 to-amber-500', temperature: 36.3, abnormalItems: [], checked: false },
  { id: '10', name: '小燕', avatar: 'bg-gradient-to-br from-violet-300 to-violet-500', temperature: 36.7, abnormalItems: [], checked: false },
]

function HealthCheck() {
  const [checkType, setCheckType] = useState<CheckType>('morning')
  const [children, setChildren] = useState<ChildCheckItem[]>(initialChildren)
  const [showReport, setShowReport] = useState(false)
  const [temperatures, setTemperatures] = useState<Record<string, number>>({})
  const [showSubmitSuccess, setShowSubmitSuccess] = useState(false)

  const toggleAbnormal = (childId: string, key: AbnormalKey) => {
    setChildren((prev) =>
      prev.map((c) => {
        if (c.id !== childId) return c
        const has = c.abnormalItems.includes(key)
        const newItems = has ? c.abnormalItems.filter((k) => k !== key) : [...c.abnormalItems, key]
        return { ...c, abnormalItems: newItems }
      })
    )
  }

  const setTemp = (childId: string, val: number) => {
    setTemperatures((prev) => ({ ...prev, [childId]: val }))
    setChildren((prev) =>
      prev.map((c) => {
        if (c.id !== childId) return c
        const hasTemp = c.abnormalItems.includes('temperature')
        const isAbnormal = val >= 37.5
        if (isAbnormal && !hasTemp) {
          return { ...c, temperature: val, abnormalItems: [...c.abnormalItems, 'temperature'] }
        } else if (!isAbnormal && hasTemp) {
          return { ...c, temperature: val, abnormalItems: c.abnormalItems.filter((k) => k !== 'temperature') }
        }
        return { ...c, temperature: val }
      })
    )
  }

  const toggleChecked = (childId: string) => {
    setChildren((prev) =>
      prev.map((c) => (c.id === childId ? { ...c, checked: !c.checked } : c))
    )
  }

  const markAllChecked = () => {
    setChildren((prev) => prev.map((c) => ({ ...c, checked: true })))
  }

  const handleSubmit = () => {
    setShowSubmitSuccess(true)
    setTimeout(() => setShowSubmitSuccess(false), 3000)
  }

  const checkedCount = children.filter((c) => c.checked).length
  const abnormalCount = children.filter((c) => c.abnormalItems.length > 0).length
  const normalCount = children.length - abnormalCount

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {showSubmitSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gray-900/90 text-white rounded-2xl shadow-2xl flex items-center gap-2 backdrop-blur-xl"
          >
            <Check className="w-5 h-5 text-primary-400" />
            {checkType === 'morning' ? '晨检' : '午检'}记录已提交
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">晨午检录入</h1>
          <p className="text-gray-500">每日对孩子进行健康检查，异常及时上报</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={markAllChecked}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            一键全部已检
          </button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowReport(true)}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            提交{checkType === 'morning' ? '晨检' : '午检'}
          </motion.button>
        </div>
      </div>

      <div className="glass-card p-2 inline-flex rounded-3xl">
        {[
          { key: 'morning' as CheckType, label: '晨检', icon: Sun },
          { key: 'noon' as CheckType, label: '午检', icon: HeartPulse },
        ].map((t) => {
          const Icon = t.icon
          const active = checkType === t.key
          return (
            <button
              key={t.key}
              onClick={() => setCheckType(t.key)}
              className={`relative px-6 py-3 rounded-2xl font-semibold text-sm inline-flex items-center gap-2 transition-all ${
                active
                  ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-5 flex items-center gap-4"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-500 flex items-center justify-center shadow-soft">
            <User className="w-7 h-7 text-white" />
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-800">{checkedCount}/{children.length}</p>
            <p className="text-sm text-gray-500">已检查人数</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass-card p-5 flex items-center gap-4"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center shadow-soft">
            <Check className="w-7 h-7 text-white" />
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-800">{normalCount}</p>
            <p className="text-sm text-gray-500">正常人数</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-5 flex items-center gap-4"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-400 to-rose-500 flex items-center justify-center shadow-soft">
            <AlertTriangle className="w-7 h-7 text-white" />
          </div>
          <div>
            <p className="text-3xl font-bold text-rose-600">{abnormalCount}</p>
            <p className="text-sm text-gray-500">异常需关注</p>
          </div>
        </motion.div>
      </div>

      <div className="glass-card p-6">
        <div className="flex flex-wrap gap-2 mb-5 pb-5 border-b border-gray-100">
          {(Object.keys(abnormalConfigs) as AbnormalKey[]).map((key) => {
            const cfg = abnormalConfigs[key]
            const Icon = cfg.icon
            return (
              <div key={key} className={`px-3 py-1.5 rounded-full border-2 text-xs font-medium inline-flex items-center gap-1.5 ${cfg.color}`}>
                <Icon className="w-3.5 h-3.5" />
                {cfg.label}
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {children.map((child, idx) => {
            const hasAbnormal = child.abnormalItems.length > 0
            return (
              <motion.div
                key={child.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className={`p-5 rounded-2xl border-2 transition-all relative ${
                  child.checked
                    ? hasAbnormal
                      ? 'bg-rose-50/50 border-rose-200'
                      : 'bg-primary-50/50 border-primary-200'
                    : 'bg-white border-gray-100 hover:border-primary-200'
                }`}
              >
                {child.checked && (
                  <div className={`absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center shadow-soft ${
                    hasAbnormal ? 'bg-rose-500' : 'bg-primary-500'
                  }`}>
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}

                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-2xl ${child.avatar} flex items-center justify-center text-white font-bold text-xl shadow-soft flex-shrink-0`}>
                    {child.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-gray-800 text-lg">{child.name}</h4>
                      {hasAbnormal && (
                        <span className="chip bg-rose-100 text-rose-600 text-xs">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          {child.abnormalItems.length}项异常
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Thermometer className={`w-4 h-4 ${child.temperature >= 37.5 ? 'text-rose-500' : 'text-gray-400'}`} />
                        <input
                          type="number"
                          step="0.1"
                          value={temperatures[child.id] ?? child.temperature}
                          onChange={(e) => setTemp(child.id, Number(e.target.value))}
                          className={`w-20 px-2 py-1.5 rounded-xl text-center font-bold border-2 outline-none transition-all ${
                            child.temperature >= 37.5
                              ? 'bg-rose-50 border-rose-200 text-rose-600'
                              : 'bg-gray-50 border-gray-100 text-gray-700 focus:border-primary-300'
                          }`}
                        />
                        <span className={`text-sm font-medium ${child.temperature >= 37.5 ? 'text-rose-500' : 'text-gray-500'}`}>℃</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-2 mb-4">
                  {(Object.keys(abnormalConfigs) as AbnormalKey[]).map((key) => {
                    const cfg = abnormalConfigs[key]
                    const Icon = cfg.icon
                    const active = child.abnormalItems.includes(key)
                    return (
                      <motion.button
                        key={key}
                        whileHover={{ scale: active ? 1 : 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleAbnormal(child.id, key)}
                        className={`p-2 rounded-xl border-2 transition-all text-center ${
                          active
                            ? cfg.color + ' shadow-soft'
                            : 'bg-gray-50 border-gray-100 text-gray-400 hover:border-gray-200'
                        }`}
                      >
                        <Icon className="w-4 h-4 mx-auto mb-1" />
                        <p className="text-[10px] font-medium leading-tight">{cfg.label.replace(/异常|不洁\/皮疹|状态差/g, '').slice(0, 2)}</p>
                      </motion.button>
                    )
                  })}
                </div>

                <button
                  onClick={() => toggleChecked(child.id)}
                  className={`w-full py-2.5 rounded-xl font-medium text-sm transition-all ${
                    child.checked
                      ? hasAbnormal
                        ? 'bg-rose-500 text-white'
                        : 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600'
                  }`}
                >
                  {child.checked ? (hasAbnormal ? '✓ 已检查（异常）' : '✓ 已检查（正常）') : '标记为已检查'}
                </button>
              </motion.div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {showReport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowReport(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-md p-6"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-soft mx-auto mb-4">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  确认提交{checkType === 'morning' ? '晨检' : '午检'}记录？
                </h3>
                <p className="text-sm text-gray-500">提交后将自动通知园长及异常孩子家长</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                  <span className="text-gray-600 text-sm">检查类型</span>
                  <span className="font-semibold text-gray-800">{checkType === 'morning' ? '晨检' : '午检'}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                  <span className="text-gray-600 text-sm">检查人数</span>
                  <span className="font-semibold text-gray-800">{checkedCount} / {children.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50">
                  <span className="text-gray-600 text-sm">正常人数</span>
                  <span className="font-semibold text-emerald-600">{normalCount}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-rose-50">
                  <span className="text-gray-600 text-sm">异常人数</span>
                  <span className="font-semibold text-rose-600">{abnormalCount} 人，将自动上报</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowReport(false)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    handleSubmit()
                    setShowReport(false)
                  }}
                  className="flex-1 py-3 rounded-2xl font-medium text-white shadow-soft bg-gradient-to-r from-primary-500 to-primary-400 inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  确认提交
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default HealthCheck

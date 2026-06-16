import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bell,
  AlertCircle,
  Pill,
  Clock,
  User,
  CheckCircle2,
  ChevronRight,
  Stethoscope,
  FileText,
  Camera,
  Shield,
  Check,
  X,
} from 'lucide-react'

type TabKey = 'allergy' | 'medication' | 'delegate' | 'followup'

const tabs = [
  { key: 'allergy' as TabKey, label: '过敏提醒', icon: AlertCircle, color: 'from-rose-400 to-rose-500', badge: 3 },
  { key: 'medication' as TabKey, label: '用药提醒', icon: Pill, color: 'from-blue-400 to-blue-500', badge: 4 },
  { key: 'delegate' as TabKey, label: '喂药委托', icon: FileText, color: 'from-violet-400 to-violet-500', badge: 2 },
  { key: 'followup' as TabKey, label: '异常跟进', icon: Stethoscope, color: 'from-amber-400 to-amber-500', badge: 2 },
]

const allergyAlerts = [
  { id: '1', child: '小明', allergen: '花生', severity: 'high', time: '今日 · 午餐前', note: '午餐餐单含花生成分，需格外注意', avatar: 'bg-gradient-to-br from-primary-300 to-primary-500', handled: false },
  { id: '2', child: '小华', allergen: '牛奶', severity: 'medium', time: '今日 · 全天', note: '禁止饮用牛奶及奶制品', avatar: 'bg-gradient-to-br from-blue-300 to-blue-500', handled: false },
  { id: '3', child: '小芳', allergen: '海鲜', severity: 'high', time: '今日 · 全天', note: '有过严重过敏史，接触即送医', avatar: 'bg-gradient-to-br from-emerald-300 to-emerald-500', handled: true },
  { id: '4', child: '小燕', allergen: '芒果', severity: 'low', time: '今日 · 点心时间', note: '水果拼盘避免芒果', avatar: 'bg-gradient-to-br from-violet-300 to-violet-500', handled: false },
]

const medicationReminders = [
  { id: '1', child: '小红', drug: '退烧药布洛芬', dose: '5ml', time: '10:00', note: '体温超过38.5℃时服用', avatar: 'bg-gradient-to-br from-pink-300 to-pink-500', done: false },
  { id: '2', child: '小强', drug: '维生素D滴剂', dose: '1粒', time: '09:30', note: '饭后服用', avatar: 'bg-gradient-to-br from-warm-300 to-warm-500', done: true },
  { id: '3', child: '小军', drug: '益生菌粉', dose: '1袋', time: '11:00', note: '温水冲服', avatar: 'bg-gradient-to-br from-amber-300 to-amber-500', done: false },
  { id: '4', child: '小娟', drug: '止咳糖浆', dose: '5ml', time: '15:00', note: '服药后30分钟内不饮水', avatar: 'bg-gradient-to-br from-rose-300 to-rose-500', done: false },
]

const medicationOrders = [
  { id: '1', child: '小红', parent: '王女士（妈妈）', drug: '退烧药布洛芬', dose: '5ml/次，每日3次', period: '6月15日-6月17日', submitted: '08:15', avatar: 'bg-gradient-to-br from-pink-300 to-pink-500', status: 'pending' },
  { id: '2', child: '小军', parent: '李先生（爸爸）', drug: '益生菌粉', dose: '1袋/次，每日2次', period: '6月14日-6月20日', submitted: '昨日 20:30', avatar: 'bg-gradient-to-br from-amber-300 to-amber-500', status: 'pending' },
]

const followups = [
  { id: '1', child: '小丽', issue: '昨日下午轻微皮疹', level: 'low', advice: '继续观察，今日若加重送医', reporter: '张老师', time: '昨日 16:30', avatar: 'bg-gradient-to-br from-purple-300 to-purple-500', resolved: false },
  { id: '2', child: '小伟', issue: '晨间情绪异常低落', level: 'medium', advice: '多关注安抚，与家长沟通', reporter: '李老师', time: '今日 08:45', avatar: 'bg-gradient-to-br from-teal-300 to-teal-500', resolved: false },
]

const severityStyle = {
  high: { chip: 'bg-rose-100 text-rose-600 border-rose-200', label: '高危', dot: 'bg-rose-500' },
  medium: { chip: 'bg-amber-100 text-amber-600 border-amber-200', label: '中危', dot: 'bg-amber-500' },
  low: { chip: 'bg-emerald-100 text-emerald-600 border-emerald-200', label: '低危', dot: 'bg-emerald-500' },
}

function Reminders() {
  const [activeTab, setActiveTab] = useState<TabKey>('allergy')
  const [handled, setHandled] = useState<Set<string>>(new Set(['3']))
  const [takenMeds, setTakenMeds] = useState<Set<string>>(new Set(['2']))
  const [showReceipt, setShowReceipt] = useState<string | null>(null)
  const [resolved, setResolved] = useState<Set<string>>(new Set())

  const toggleHandled = (id: string) => {
    setHandled((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleMed = (id: string) => {
    setTakenMeds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleResolve = (id: string) => {
    setResolved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const activeTabData = tabs.find((t) => t.key === activeTab)!
  const totalPending = allergyAlerts.filter((a) => !handled.has(a.id)).length
    + medicationReminders.filter((m) => !takenMeds.has(m.id)).length
    + medicationOrders.length
    + followups.filter((f) => !resolved.has(f.id)).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">健康提醒中心</h1>
          <p className="text-gray-500">处理孩子过敏、用药、异常等健康事项</p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-rose-50 border-2 border-rose-100">
          <Bell className="w-5 h-5 text-rose-500 animate-pulse" />
          <span className="font-semibold text-rose-600">{totalPending} 项待处理</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {tabs.map((tab, idx) => {
          const Icon = tab.icon
          const active = activeTab === tab.key
          return (
            <motion.button
              key={tab.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.key)}
              className={`relative p-5 rounded-2xl text-left transition-all overflow-hidden ${
                active
                  ? 'bg-white shadow-soft ring-2 ring-primary-300'
                  : 'glass-card hover:shadow-md'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="active-tab-glow"
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tab.color}`}
                />
              )}
              <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${tab.color} flex items-center justify-center shadow-soft mb-3`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex items-center justify-between">
                <p className="font-bold text-gray-800">{tab.label}</p>
                <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center bg-gradient-to-br ${tab.color} text-white`}>
                  {tab.badge}
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'allergy' && (
          <motion.div
            key="allergy"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {allergyAlerts.map((a, idx) => {
              const isHandled = handled.has(a.id) || a.handled
              const sev = severityStyle[a.severity as keyof typeof severityStyle]
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`glass-card p-5 relative overflow-hidden ${isHandled ? 'opacity-60' : ''}`}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${sev.dot}`} />
                  <div className="flex items-start gap-4 pl-3">
                    <div className={`w-14 h-14 rounded-2xl ${a.avatar} flex items-center justify-center text-white font-bold text-xl shadow-soft flex-shrink-0`}>
                      {a.child.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="font-bold text-gray-800 text-lg">{a.child}</h4>
                        <span className={`chip border ${sev.chip}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${sev.dot} mr-1.5`} />
                          {sev.label} · {a.allergen}过敏
                        </span>
                        {isHandled && (
                          <span className="chip bg-emerald-100 text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            已处理
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{a.note}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {a.time}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleHandled(a.id)}
                      className={`p-3 rounded-2xl transition-all flex-shrink-0 ${
                        isHandled
                          ? 'bg-emerald-500 text-white shadow-soft'
                          : 'bg-gray-100 text-gray-500 hover:bg-primary-500 hover:text-white'
                      }`}
                    >
                      {isHandled ? <Check className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {activeTab === 'medication' && (
          <motion.div
            key="medication"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {medicationReminders.map((m, idx) => {
              const done = takenMeds.has(m.id) || m.done
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`glass-card p-5 ${done ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl ${m.avatar} flex items-center justify-center text-white font-bold text-xl shadow-soft flex-shrink-0`}>
                      {m.child.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="font-bold text-gray-800 text-lg">{m.child}</h4>
                        <span className="chip bg-blue-50 text-blue-600 border-blue-100">
                          <Pill className="w-3.5 h-3.5 mr-1" />
                          {m.drug}
                        </span>
                        <span className="chip bg-warm-50 text-warm-600">
                          {m.dose}
                        </span>
                        {done && (
                          <span className="chip bg-emerald-100 text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            已服用
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{m.note}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        计划时间：<span className={`font-semibold ${!done ? 'text-blue-600' : ''}`}>{m.time}</span>
                      </div>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleMed(m.id)}
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all flex-shrink-0 ${
                        done
                          ? 'bg-emerald-500 text-white shadow-soft'
                          : 'bg-blue-50 text-blue-500 border-2 border-blue-200 hover:bg-blue-500 hover:text-white'
                      }`}
                    >
                      {done ? <Check className="w-7 h-7" /> : <Pill className="w-6 h-6" />}
                    </motion.button>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {activeTab === 'delegate' && (
          <motion.div
            key="delegate"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {medicationOrders.map((o, idx) => (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="glass-card p-5"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-2xl ${o.avatar} flex items-center justify-center text-white font-bold text-xl shadow-soft flex-shrink-0`}>
                    {o.child.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h4 className="font-bold text-gray-800 text-lg">{o.child}</h4>
                      <span className="chip bg-violet-50 text-violet-600 border-violet-100">
                        <FileText className="w-3.5 h-3.5 mr-1" />
                        喂药委托单
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4 text-gray-400" />
                      委托人：{o.parent}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 p-4 rounded-2xl bg-violet-50/50">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">药品名称</p>
                    <p className="font-semibold text-gray-800">{o.drug}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">用法用量</p>
                    <p className="font-semibold text-gray-800">{o.dose}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">委托周期</p>
                    <p className="font-semibold text-gray-800">{o.period}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock className="w-3.5 h-3.5" />
                    提交时间：{o.submitted}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowReceipt(o.id)}
                    className="btn-primary text-sm py-2"
                  >
                    执行喂药并回执
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'followup' && (
          <motion.div
            key="followup"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {followups.map((f, idx) => {
              const isResolved = resolved.has(f.id) || f.resolved
              const lv = severityStyle[f.level as keyof typeof severityStyle]
              return (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`glass-card p-5 ${isResolved ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-2xl ${f.avatar} flex items-center justify-center text-white font-bold text-xl shadow-soft flex-shrink-0`}>
                      {f.child.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="font-bold text-gray-800 text-lg">{f.child}</h4>
                        <span className={`chip border ${lv.chip}`}>
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {lv.label} · {f.issue}
                        </span>
                        {isResolved && (
                          <span className="chip bg-emerald-100 text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            已跟进
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        <Stethoscope className="w-4 h-4 inline mr-1.5 -mt-0.5 text-gray-400" />
                        处理建议：{f.advice}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                        <span className="inline-flex items-center gap-1">
                          <User className="w-3.5 h-3.5" />
                          {f.reporter}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {f.time}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleResolve(f.id)}
                      className={`p-3 rounded-2xl transition-all flex-shrink-0 ${
                        isResolved
                          ? 'bg-emerald-500 text-white shadow-soft'
                          : 'bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white'
                      }`}
                    >
                      {isResolved ? <Check className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showReceipt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowReceipt(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-gray-800">喂药执行回执</h3>
                <button onClick={() => setShowReceipt(null)} className="p-2 rounded-xl hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-violet-50">
                  <Shield className="w-5 h-5 text-violet-500" />
                  <span className="text-sm text-gray-700">请确认已核对药品信息并安全喂药</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">实际喂药剂量</label>
                  <input className="input-soft" placeholder="如：5ml" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">孩子反应</label>
                  <textarea className="input-soft resize-none" rows={3} placeholder="记录服药后孩子的反应情况" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">拍照留证（可选）</label>
                  <button className="w-full py-8 rounded-2xl border-2 border-dashed border-gray-200 text-gray-500 hover:border-primary-300 hover:text-primary-500 transition-colors">
                    <Camera className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">点击上传喂药照片</p>
                  </button>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowReceipt(null)} className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50">
                  取消
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowReceipt(null)}
                  className="flex-1 py-3 rounded-2xl font-medium text-white shadow-soft bg-gradient-to-r from-violet-500 to-violet-400 inline-flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  提交回执
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Reminders

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CalendarDays,
  Filter,
  Plus,
  UtensilsCrossed,
  Moon,
  Bath,
  Droplets,
  Smile,
  Thermometer,
  ChevronLeft,
  ChevronRight,
  User,
  Clock,
  X,
  Check,
  StickyNote,
} from 'lucide-react'

type RecordType = 'meal' | 'nap' | 'toilet' | 'water' | 'emotion' | 'temperature'

const recordTabs = [
  { key: 'all' as const | RecordType, label: '全部', icon: Filter, color: 'text-gray-600' },
  { key: 'meal' as RecordType, label: '进食', icon: UtensilsCrossed, color: 'text-orange-500' },
  { key: 'nap' as RecordType, label: '午睡', icon: Moon, color: 'text-indigo-500' },
  { key: 'toilet' as RecordType, label: '如厕', icon: Bath, color: 'text-blue-500' },
  { key: 'water' as RecordType, label: '饮水', icon: Droplets, color: 'text-cyan-500' },
  { key: 'emotion' as RecordType, label: '情绪', icon: Smile, color: 'text-warm-500' },
  { key: 'temperature' as RecordType, label: '体温', icon: Thermometer, color: 'text-rose-500' },
]

const childrenList = [
  { id: 'all', name: '全部孩子' },
  { id: '1', name: '小明' },
  { id: '2', name: '小红' },
  { id: '3', name: '小华' },
  { id: '4', name: '小丽' },
  { id: '5', name: '小强' },
]

const mockRecords = [
  { id: '1', type: 'meal' as RecordType, child: '小明', time: '08:30', detail: '早餐 · 小米粥+鸡蛋 · 食欲很好', note: '吃了2碗粥，鸡蛋全部吃完' },
  { id: '2', type: 'water' as RecordType, child: '小红', time: '09:15', detail: '饮水 · 温水 · 120ml', note: '' },
  { id: '3', type: 'toilet' as RecordType, child: '小华', time: '09:45', detail: '小便 · 量正常', note: '' },
  { id: '4', type: 'emotion' as RecordType, child: '小丽', time: '10:00', detail: '情绪 · 开心 · 玩积木游戏', note: '和小朋友互动很好' },
  { id: '5', type: 'temperature' as RecordType, child: '小强', time: '10:30', detail: '体温 · 36.5℃ · 腋温', note: '正常' },
  { id: '6', type: 'meal' as RecordType, child: '小芳', time: '11:30', detail: '午餐 · 番茄牛肉饭 · 食欲一般', note: '牛肉有点挑' },
  { id: '7', type: 'nap' as RecordType, child: '小伟', time: '12:30-14:30', detail: '午睡 · 2小时 · 质量好', note: '没有打鼾，睡得很沉' },
  { id: '8', type: 'water' as RecordType, child: '小娟', time: '15:00', detail: '饮水 · 温水 · 150ml', note: '' },
  { id: '9', type: 'emotion' as RecordType, child: '小军', time: '15:30', detail: '情绪 · 有点闹情绪 · 想妈妈', note: '安抚后恢复正常' },
  { id: '10', type: 'meal' as RecordType, child: '小燕', time: '16:00', detail: '下午茶 · 水果拼盘+牛奶', note: '喜欢吃草莓' },
]

const getTypeStyle = (type: RecordType) => {
  const styles: Record<RecordType, { bg: string; border: string; iconBg: string }> = {
    meal: { bg: 'bg-orange-50', border: 'border-orange-200', iconBg: 'bg-orange-100' },
    nap: { bg: 'bg-indigo-50', border: 'border-indigo-200', iconBg: 'bg-indigo-100' },
    toilet: { bg: 'bg-blue-50', border: 'border-blue-200', iconBg: 'bg-blue-100' },
    water: { bg: 'bg-cyan-50', border: 'border-cyan-200', iconBg: 'bg-cyan-100' },
    emotion: { bg: 'bg-warm-50', border: 'border-warm-200', iconBg: 'bg-warm-100' },
    temperature: { bg: 'bg-rose-50', border: 'border-rose-200', iconBg: 'bg-rose-100' },
  }
  return styles[type]
}

function CareRecords() {
  const [activeTab, setActiveTab] = useState<'all' | RecordType>('all')
  const [selectedChild, setSelectedChild] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [addType, setAddType] = useState<RecordType>('meal')
  const [formData, setFormData] = useState({
    childId: '1',
    foodType: 'lunch',
    appetite: 3,
    quality: 'good',
    amount: 'medium',
    waterMl: 120,
    tempValue: 36.5,
    note: '',
  })

  const today = new Date()

  const filteredRecords = mockRecords.filter((r) => {
    const matchType = activeTab === 'all' || r.type === activeTab
    const matchChild = selectedChild === 'all' || r.child === childrenList.find((c) => c.id === selectedChild)?.name
    return matchType && matchChild
  })

  const AddIcon = recordTabs.find((t) => t.key === addType)?.icon || UtensilsCrossed
  const AddLabel = recordTabs.find((t) => t.key === addType)?.label || '记录'

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">照护记录</h1>
          <p className="text-gray-500">查看和录入孩子的每日照护情况</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowAddModal(true)}
          className="btn-primary inline-flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          新增记录
        </motion.button>
      </div>

      <div className="glass-card p-5">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-primary-50 flex-1 max-w-xs">
            <CalendarDays className="w-5 h-5 text-primary-600 flex-shrink-0" />
            <button className="p-1.5 rounded-xl hover:bg-primary-100 transition-colors">
              <ChevronLeft className="w-4 h-4 text-primary-600" />
            </button>
            <div className="flex-1 text-center">
              <p className="font-semibold text-gray-800">
                {today.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' })}
              </p>
              <p className="text-xs text-gray-500">今日 · 共 {mockRecords.length} 条记录</p>
            </div>
            <button className="p-1.5 rounded-xl hover:bg-primary-100 transition-colors">
              <ChevronRight className="w-4 h-4 text-primary-600" />
            </button>
          </div>

          <div className="flex-1 flex items-center gap-3 p-3 rounded-2xl bg-gray-50">
            <User className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <select
              value={selectedChild}
              onChange={(e) => setSelectedChild(e.target.value)}
              className="flex-1 bg-transparent outline-none text-gray-700 font-medium cursor-pointer"
            >
              {childrenList.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {recordTabs.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.key
            return (
              <motion.button
                key={tab.key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-sm transition-all ${
                  active
                    ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft'
                    : 'bg-white text-gray-600 hover:bg-primary-50 border border-gray-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? '' : tab.color}`} />
                {tab.label}
              </motion.button>
            )
          })}
        </div>

        <div className="relative pl-8">
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-primary-100 to-transparent" />

          {filteredRecords.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center text-gray-500"
            >
              <Filter className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>暂无符合条件的记录</p>
            </motion.div>
          ) : (
            filteredRecords.map((record, idx) => {
              const Tab = recordTabs.find((t) => t.key === record.type)
              const Icon = Tab?.icon || StickyNote
              const style = getTypeStyle(record.type)
              return (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative mb-5 last:mb-0"
                >
                  <div className={`absolute -left-5 top-4 w-4 h-4 rounded-full ${style.iconBg} border-2 border-white shadow-soft flex items-center justify-center`}>
                    <div className={`w-2 h-2 rounded-full ${style.iconBg.replace('100', '500')}`} style={{ backgroundColor: Tab?.color }} />
                  </div>

                  <div className={`p-5 rounded-2xl border-2 ${style.border} ${style.bg} relative overflow-hidden group hover:shadow-md transition-all duration-300`}>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-xl ${style.iconBg} flex items-center justify-center`}>
                          <Icon className={`w-5 h-5 ${Tab?.color}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-gray-800">{record.child}</p>
                            <span className={`chip ${style.iconBg} ${Tab?.color}`}>{Tab?.label}</span>
                          </div>
                          <p className="text-sm text-gray-600">{record.detail}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        {record.time}
                      </div>
                    </div>
                    {record.note && (
                      <div className="flex items-start gap-2 pt-3 mt-3 border-t border-gray-200/50">
                        <StickyNote className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-600">{record.note}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })
          )}
        </div>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 sticky top-0 glass-card border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-800">新增照护记录</h3>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">记录类型</label>
                  <div className="grid grid-cols-3 gap-2">
                    {recordTabs.slice(1).map((tab) => {
                      const Icon = tab.icon
                      const active = addType === tab.key
                      return (
                        <button
                          key={tab.key}
                          onClick={() => setAddType(tab.key as RecordType)}
                          className={`p-3 rounded-2xl transition-all ${
                            active
                              ? 'bg-primary-500 text-white shadow-soft'
                              : 'bg-gray-50 text-gray-600 hover:bg-primary-50'
                          }`}
                        >
                          <Icon className="w-5 h-5 mx-auto mb-1" />
                          <p className="text-xs font-medium">{tab.label}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">选择孩子</label>
                  <select
                    value={formData.childId}
                    onChange={(e) => setFormData({ ...formData, childId: e.target.value })}
                    className="input-soft"
                  >
                    {childrenList.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                {addType === 'meal' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">餐次</label>
                      <div className="grid grid-cols-4 gap-2">
                        {['breakfast', 'lunch', 'dinner', 'snack'].map((t) => (
                          <button
                            key={t}
                            onClick={() => setFormData({ ...formData, foodType: t })}
                            className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                              formData.foodType === t
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-50 text-gray-600 hover:bg-orange-50'
                            }`}
                          >
                            {{ breakfast: '早餐', lunch: '午餐', dinner: '晚餐', snack: '点心' }[t]}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">食欲评分：{formData.appetite}星</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            onClick={() => setFormData({ ...formData, appetite: n })}
                            className={`w-12 h-12 rounded-xl text-2xl transition-all ${
                              formData.appetite >= n ? 'bg-warm-100 scale-110' : 'bg-gray-50 opacity-50'
                            }`}
                          >
                            ⭐
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {addType === 'nap' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">睡眠质量</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: 'good', label: '好', emoji: '😴' },
                        { key: 'normal', label: '一般', emoji: '😐' },
                        { key: 'poor', label: '差', emoji: '😫' },
                      ].map((q) => (
                        <button
                          key={q.key}
                          onClick={() => setFormData({ ...formData, quality: q.key })}
                          className={`p-4 rounded-2xl transition-all ${
                            formData.quality === q.key
                              ? 'bg-indigo-500 text-white shadow-soft'
                              : 'bg-gray-50 text-gray-600 hover:bg-indigo-50'
                          }`}
                        >
                          <p className="text-3xl mb-1">{q.emoji}</p>
                          <p className="text-sm font-medium">{q.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {addType === 'toilet' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">量</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: 'small', label: '少量' },
                        { key: 'medium', label: '中量' },
                        { key: 'large', label: '多量' },
                      ].map((a) => (
                        <button
                          key={a.key}
                          onClick={() => setFormData({ ...formData, amount: a.key })}
                          className={`py-3 rounded-2xl font-medium transition-all ${
                            formData.amount === a.key
                              ? 'bg-blue-500 text-white shadow-soft'
                              : 'bg-gray-50 text-gray-600 hover:bg-blue-50'
                          }`}
                        >
                          {a.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {addType === 'water' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">饮水量：{formData.waterMl}ml</label>
                    <input
                      type="range"
                      min="50"
                      max="300"
                      step="10"
                      value={formData.waterMl}
                      onChange={(e) => setFormData({ ...formData, waterMl: Number(e.target.value) })}
                      className="w-full accent-cyan-500"
                    />
                  </div>
                )}

                {addType === 'temperature' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">体温：{formData.tempValue}℃</label>
                    <input
                      type="range"
                      min="35"
                      max="39"
                      step="0.1"
                      value={formData.tempValue}
                      onChange={(e) => setFormData({ ...formData, tempValue: Number(e.target.value) })}
                      className="w-full accent-rose-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>35℃</span>
                      <span className={formData.tempValue >= 37.5 ? 'text-rose-500 font-medium' : ''}>
                        {formData.tempValue >= 37.5 ? '⚠️ 偏高' : '正常范围'}
                      </span>
                      <span>39℃</span>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">备注</label>
                  <textarea
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    placeholder="输入备注信息..."
                    rows={3}
                    className="input-soft resize-none"
                  />
                </div>
              </div>

              <div className="p-6 sticky bottom-0 glass-card border-t border-gray-100 flex gap-3">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowAddModal(false)
                  }}
                  className="flex-1 py-3 rounded-2xl font-medium text-white shadow-soft bg-gradient-to-r from-primary-500 to-primary-400 inline-flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  保存{AddLabel}记录
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default CareRecords

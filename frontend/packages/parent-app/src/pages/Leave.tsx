import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calendar,
  Clock,
  FileText,
  User,
  Upload,
  ChevronRight,
  ChevronDown,
  X,
  Send,
  CheckCircle,
  AlertCircle,
  Clock3,
  XCircle,
  Paperclip,
} from 'lucide-react'

interface LeaveRecord {
  id: number
  dateRange: string
  type: string
  reason: string
  status: 'approved' | 'pending' | 'rejected'
  submitTime: string
  rejectReason?: string
}

const leaveTypes = [
  { id: 'sick', label: '病假', icon: '🤒', color: 'bg-red-50 border-red-200 text-red-600' },
  { id: 'personal', label: '事假', icon: '📋', color: 'bg-amber-50 border-amber-200 text-amber-600' },
  { id: 'vacation', label: '休假', icon: '🌴', color: 'bg-emerald-50 border-emerald-200 text-emerald-600' },
  { id: 'other', label: '其他', icon: '📝', color: 'bg-sky-50 border-sky-200 text-sky-600' },
]

const leaveHistory: LeaveRecord[] = [
  { id: 1, dateRange: '2024-09-10 ~ 2024-09-12', type: '病假', reason: '感冒发烧，需要在家休息', status: 'approved', submitTime: '2024-09-09 16:30' },
  { id: 2, dateRange: '2024-08-20 ~ 2024-08-25', type: '休假', reason: '回老家探亲', status: 'approved', submitTime: '2024-08-15 10:20' },
  { id: 3, dateRange: '2024-07-05', type: '事假', reason: '家中有事需处理', status: 'rejected', submitTime: '2024-07-03 14:10', rejectReason: '当天有重要活动，建议改期，有事请联系老师' },
  { id: 4, dateRange: '2024-06-18', type: '病假', reason: '肠胃炎就医', status: 'approved', submitTime: '2024-06-18 08:05' },
]

const statusConfig = {
  approved: { label: '已通过', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', dot: 'bg-emerald-500' },
  pending: { label: '审批中', icon: Clock3, color: 'text-amber-600', bg: 'bg-amber-50', dot: 'bg-amber-500' },
  rejected: { label: '已驳回', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50', dot: 'bg-rose-500' },
}

function Leave() {
  const [activeTab, setActiveTab] = useState<'apply' | 'history'>('apply')
  const [selectedType, setSelectedType] = useState('sick')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [halfDay, setHalfDay] = useState<'none' | 'morning' | 'afternoon'>('none')
  const [reason, setReason] = useState('')
  const [files, setFiles] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  function handleSubmit() {
    if (!startDate || !reason) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        setStartDate('')
        setEndDate('')
        setReason('')
        setHalfDay('none')
        setFiles([])
        setActiveTab('history')
      }, 2000)
    }, 1200)
  }

  function removeFile(idx: number) {
    setFiles((prev) => prev.filter((_, i) => i !== idx))
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2 bg-white border-b border-gray-100">
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setActiveTab('apply')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'apply' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FileText size={16} /> 请假申请
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'history' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Clock size={16} /> 历史记录
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'apply' ? (
            <motion.div
              key="apply"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="px-4 py-4 pb-6 space-y-4"
            >
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-4 border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white shadow-md flex-shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">请假须知</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      请提前1天提交请假申请，病假超过3天需提供医院证明。紧急情况请直接致电班主任。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-gradient-to-b from-blue-400 to-indigo-500" />
                  请假类型
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {leaveTypes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedType(t.id)}
                      className={`flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all ${
                        selectedType === t.id
                          ? `${t.color} border-current shadow-md scale-[1.02]`
                          : 'bg-gray-50 border-transparent text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-2xl">{t.icon}</span>
                      <span className="text-xs font-medium">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-gradient-to-b from-emerald-400 to-green-500" />
                  请假时间
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1.5 ml-1">开始日期 *</label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-emerald-400 focus:bg-white text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 block mb-1.5 ml-1">结束日期（同天可不填）</label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-emerald-400 focus:bg-white text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  {startDate && !endDate && (
                    <div>
                      <label className="text-xs text-gray-500 block mb-1.5 ml-1">请假时段</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { key: 'none', label: '全天' },
                          { key: 'morning', label: '上午' },
                          { key: 'afternoon', label: '下午' },
                        ].map((h) => (
                          <button
                            key={h.key}
                            onClick={() => setHalfDay(h.key as any)}
                            className={`py-2.5 rounded-xl text-xs font-medium transition-all border-2 ${
                              halfDay === h.key
                                ? 'bg-emerald-500 border-emerald-500 text-white shadow-md'
                                : 'bg-gray-50 border-transparent text-gray-600 hover:bg-gray-100'
                            }`}
                          >
                            {h.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-gradient-to-b from-rose-400 to-pink-500" />
                  请假原因
                </h3>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value.slice(0, 200))}
                  placeholder="请详细描述请假原因，便于老师了解情况..."
                  rows={4}
                  className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-rose-400 focus:bg-white text-sm outline-none transition-all resize-none"
                />
                <div className="flex justify-end mt-1.5">
                  <span className={`text-[11px] ${reason.length >= 180 ? 'text-rose-500' : 'text-gray-400'}`}>
                    {reason.length}/200
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-gradient-to-b from-amber-400 to-orange-500" />
                  附件上传
                  <span className="text-xs font-normal text-gray-400">(病历、证明等，选填)</span>
                </h3>

                {files.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {files.map((f, i) => (
                      <div key={i} className="relative group">
                        <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200">
                          <Paperclip size={24} className="text-gray-400" />
                        </div>
                        <button
                          onClick={() => removeFile(i)}
                          className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center text-white shadow-md"
                        >
                          <X size={12} />
                        </button>
                        <p className="text-[9px] text-gray-500 text-center mt-1 truncate w-20">附件{i + 1}.jpg</p>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => setFiles((prev) => [...prev, `file-${Date.now()}`])}
                  className="w-full h-20 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-1.5 text-gray-400 hover:border-emerald-400 hover:text-emerald-500 hover:bg-emerald-50/30 transition-colors"
                >
                  <Upload size={22} />
                  <span className="text-xs font-medium">点击上传图片/文件</span>
                  <span className="text-[10px] text-gray-400">支持 JPG、PNG、PDF 格式</span>
                </button>
              </div>

              <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-gradient-to-b from-violet-400 to-purple-500" />
                  申请人信息
                </h3>
                <div className="flex items-center gap-3 p-3 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-white shadow-md">
                    <User size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">王女士（母亲）</p>
                    <p className="text-xs text-gray-500">138****8888</p>
                  </div>
                  <span className="px-2 py-1 rounded-lg bg-white text-violet-600 text-[10px] font-bold border border-violet-100">
                    主联系人
                  </span>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={submitting || !startDate || !reason}
                className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 text-white font-semibold shadow-lg shadow-blue-200 disabled:opacity-50 disabled:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    提交中...
                  </>
                ) : (
                  <>
                    <Send size={18} /> 提交申请
                  </>
                )}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-4 pb-6 space-y-3"
            >
              {leaveHistory.map((record, i) => {
                const sc = statusConfig[record.status]
                return (
                  <motion.div
                    key={record.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ background: `var(--tw-ring-color)` }}>
                          <span className={`block w-full h-full rounded-full ${sc.dot}`} />
                        </span>
                        <span className="font-bold text-gray-900">{record.type}</span>
                      </div>
                      <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${sc.bg} ${sc.color}`}>
                        <sc.icon size={12} />
                        {sc.label}
                      </span>
                    </div>

                    <div className={`${sc.bg} rounded-2xl p-3 mb-3`}>
                      <div className="flex items-center gap-2 mb-1.5">
                        <Calendar size={14} className={sc.color} />
                        <span className={`text-sm font-semibold ${sc.color}`}>{record.dateRange}</span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{record.reason}</p>
                    </div>

                    {record.rejectReason && (
                      <div className="bg-rose-50 border border-rose-100 rounded-2xl p-3 mb-3 flex items-start gap-2">
                        <AlertCircle size={16} className="text-rose-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-rose-700 mb-0.5">驳回原因</p>
                          <p className="text-xs text-rose-600/90">{record.rejectReason}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <span className="text-[11px] text-gray-400 flex items-center gap-1">
                        <Clock size={11} />
                        提交于 {record.submitTime}
                      </span>
                      <button className="text-xs text-emerald-600 font-semibold flex items-center gap-0.5 hover:text-emerald-700">
                        查看详情 <ChevronRight size={12} />
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            style={{ maxWidth: 375, left: '50%', transform: 'translateX(-50%)' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl p-6 mx-8 text-center shadow-2xl"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center mb-4 shadow-lg shadow-emerald-200">
                <CheckCircle size={36} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">提交成功</h3>
              <p className="text-sm text-gray-500">等待老师审批，结果将通过消息通知您</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Leave

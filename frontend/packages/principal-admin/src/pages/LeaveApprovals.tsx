import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CalendarClock,
  Search,
  Filter,
  Check,
  X,
  Clock,
  Calendar,
  Baby,
  Users,
  ChevronRight,
  AlertCircle,
  FileText,
  CheckCircle2,
  XCircle,
  MessageSquare,
} from 'lucide-react'

interface LeaveRequest {
  id: string
  childName: string
  childAvatar: string
  className: string
  guardianName: string
  guardianRelation: string
  guardianPhone: string
  leaveType: '病假' | '事假' | '其他'
  startDate: string
  endDate: string
  days: number
  reason: string
  submittedAt: string
  status: 'pending' | 'approved' | 'rejected'
  reviewedBy?: string
  reviewedAt?: string
  reviewNote?: string
  attachments?: string[]
}

const mockLeaveRequests: LeaveRequest[] = [
  {
    id: '1',
    childName: '李小华', childAvatar: 'from-blue-300 to-blue-500',
    className: '向日葵中班',
    guardianName: '李军', guardianRelation: '父亲', guardianPhone: '133****7788',
    leaveType: '病假',
    startDate: '2026-06-15', endDate: '2026-06-17', days: 3,
    reason: '孩子昨晚开始发烧，伴有咳嗽症状，已前往医院就诊，诊断为上呼吸道感染，医嘱建议在家休息3天，特此请假。',
    submittedAt: '2026-06-15 07:30',
    status: 'pending',
    attachments: ['诊断证明.jpg', '处方单.pdf'],
  },
  {
    id: '2',
    childName: '周小娟', childAvatar: 'from-rose-300 to-rose-500',
    className: '小嫩芽托班',
    guardianName: '周涛', guardianRelation: '父亲', guardianPhone: '188****3344',
    leaveType: '病假',
    startDate: '2026-06-15', endDate: '2026-06-15', days: 1,
    reason: '孩子感冒咳嗽加重，需要在家休息一天观察。',
    submittedAt: '2026-06-15 06:50',
    status: 'pending',
  },
  {
    id: '3',
    childName: '张小明', childAvatar: 'from-primary-300 to-primary-500',
    className: '向日葵小班',
    guardianName: '张伟', guardianRelation: '父亲', guardianPhone: '138****6688',
    leaveType: '事假',
    startDate: '2026-06-16', endDate: '2026-06-18', days: 3,
    reason: '全家外出旅游，需请假3天。',
    submittedAt: '2026-06-14 20:15',
    status: 'pending',
  },
  {
    id: '4',
    childName: '郑小燕', childAvatar: 'from-violet-300 to-violet-500',
    className: '向日葵小班',
    guardianName: '郑华', guardianRelation: '父亲', guardianPhone: '166****1122',
    leaveType: '其他',
    startDate: '2026-06-15', endDate: '2026-07-15', days: 30,
    reason: '随父母移居外地，申请休学一学期。',
    submittedAt: '2026-06-10 14:20',
    status: 'pending',
  },
  {
    id: '5',
    childName: '孙小伟', childAvatar: 'from-teal-300 to-teal-500',
    className: '小嫩芽托班',
    guardianName: '孙明', guardianRelation: '父亲', guardianPhone: '151****6677',
    leaveType: '病假',
    startDate: '2026-06-12', endDate: '2026-06-13', days: 2,
    reason: '孩子轻微腹泻，遵医嘱在家休息。',
    submittedAt: '2026-06-12 08:00',
    status: 'approved',
    reviewedBy: '王园长', reviewedAt: '2026-06-12 08:30',
    reviewNote: '同意，祝早日康复！',
  },
  {
    id: '6',
    childName: '王小红', childAvatar: 'from-pink-300 to-pink-500',
    className: '向日葵小班',
    guardianName: '王强', guardianRelation: '父亲', guardianPhone: '137****3344',
    leaveType: '事假',
    startDate: '2026-06-09', endDate: '2026-06-09', days: 1,
    reason: '家中有事，需请假一天。',
    submittedAt: '2026-06-08 22:00',
    status: 'approved',
    reviewedBy: '王园长', reviewedAt: '2026-06-08 22:30',
  },
  {
    id: '7',
    childName: '吴小军', childAvatar: 'from-amber-300 to-amber-500',
    className: '向日葵中班',
    guardianName: '吴刚', guardianRelation: '父亲', guardianPhone: '176****7788',
    leaveType: '事假',
    startDate: '2026-06-01', endDate: '2026-06-05', days: 5,
    reason: '带孩子回老家探亲。',
    submittedAt: '2026-05-28 16:40',
    status: 'rejected',
    reviewedBy: '王园长', reviewedAt: '2026-05-28 17:20',
    reviewNote: '临近月底活动较多，请调整出行时间或缩短假期，建议最多请假3天。',
  },
]

const tabConfig = [
  { key: 'pending', label: '待审批', icon: Clock, badge: 8 },
  { key: 'approved', label: '已通过', icon: CheckCircle2, badge: null },
  { key: 'rejected', label: '已拒绝', icon: XCircle, badge: null },
]

function LeaveApprovals() {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('全部类型')
  const [selectedClass, setSelectedClass] = useState('全部班级')
  const [reviewModal, setReviewModal] = useState<{ request: LeaveRequest; action: 'approve' | 'reject' } | null>(null)
  const [reviewNote, setReviewNote] = useState('')
  const [toast, setToast] = useState<string | null>(null)

  const filtered = mockLeaveRequests.filter(r => {
    const matchTab = r.status === activeTab
    const matchSearch = r.childName.includes(searchTerm) || r.guardianName.includes(searchTerm)
    const matchType = selectedType === '全部类型' || r.leaveType === selectedType
    const matchClass = selectedClass === '全部班级' || r.className === selectedClass
    return matchTab && matchSearch && matchType && matchClass
  })

  const pendingCount = mockLeaveRequests.filter(r => r.status === 'pending').length

  const handleReview = () => {
    if (!reviewModal) return
    const { request, action } = reviewModal
    request.status = action === 'approve' ? 'approved' : 'rejected'
    request.reviewedBy = '王园长'
    request.reviewedAt = new Date().toLocaleString('zh-CN')
    request.reviewNote = reviewNote
    setToast(`${request.childName} 的请假已${action === 'approve' ? '通过' : '拒绝'}`)
    setTimeout(() => setToast(null), 2500)
    setReviewModal(null)
    setReviewNote('')
  }

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gray-900/90 text-white rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-2"
          >
            <Check className="w-5 h-5 text-primary-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row gap-6 items-start justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-1">请假审批</h1>
          <p className="text-gray-500">审核幼儿请假申请，管理出勤记录</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-2xl bg-white border-2 border-gray-100 text-gray-600 hover:border-primary-200 hover:text-primary-600 transition-all flex items-center gap-2 text-sm font-medium">
            <CalendarClock className="w-4 h-4" />
            审批记录
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: '待审批', value: pendingCount, icon: Clock, color: 'from-warm-400 to-orange-500' },
          { label: '本月请假', value: 32, icon: Calendar, color: 'from-blue-400 to-blue-600' },
          { label: '病假占比', value: '62%', icon: AlertCircle, color: 'from-rose-400 to-rose-600' },
          { label: '审批通过', value: '92%', icon: Check, color: 'from-primary-400 to-primary-600' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-4 flex items-center gap-4 card-hover"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-soft flex-shrink-0`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-800">{s.value}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card overflow-hidden"
      >
        <div className="flex border-b border-gray-50 px-2">
          {tabConfig.map(tab => {
            const Icon = tab.icon
            const active = activeTab === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`relative flex-1 px-6 py-4 flex items-center justify-center gap-2 text-sm font-medium transition-colors ${
                  active ? 'text-primary-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {tab.badge && (
                  <span className="ml-1 px-2 py-0.5 rounded-full text-xs font-bold bg-rose-500 text-white">
                    {pendingCount}
                  </span>
                )}
                {active && (
                  <motion.div
                    layoutId="leaveTab"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-primary-400 to-primary-500 rounded-full"
                  />
                )}
              </button>
            )
          })}
        </div>

        <div className="p-5 border-b border-gray-50">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索孩子姓名、家长姓名..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-soft pl-12 py-2.5"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer"
                >
                  <option>全部类型</option>
                  <option>病假</option>
                  <option>事假</option>
                  <option>其他</option>
                </select>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer"
                >
                  <option>全部班级</option>
                  <option>向日葵小班</option>
                  <option>向日葵中班</option>
                  <option>向日葵大班</option>
                  <option>小嫩芽托班</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-4 max-h-[600px] overflow-y-auto">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gray-50 flex items-center justify-center">
                <FileText className="w-10 h-10 text-gray-300" />
              </div>
              <p className="text-gray-400">暂无{activeTab === 'pending' ? '待审批' : activeTab === 'approved' ? '已通过' : '已拒绝'}的请假申请</p>
            </motion.div>
          ) : (
            filtered.map((req, idx) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, y: 15, x: -10 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="glass-card p-5 card-hover"
              >
                <div className="flex flex-col lg:flex-row gap-5">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${req.childAvatar} flex items-center justify-center text-white text-xl font-bold shadow-soft flex-shrink-0`}>
                      {req.childName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg text-gray-800">{req.childName}</h3>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          req.leaveType === '病假' ? 'bg-rose-50 text-rose-700' :
                          req.leaveType === '事假' ? 'bg-blue-50 text-blue-700' :
                          'bg-purple-50 text-purple-700'
                        }`}>
                          {req.leaveType}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700">
                          {req.className}
                        </span>
                        {req.status === 'approved' && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            已通过
                          </span>
                        )}
                        {req.status === 'rejected' && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 flex items-center gap-1">
                            <XCircle className="w-3 h-3" />
                            已拒绝
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                        <div className="text-sm">
                          <span className="text-gray-400 block text-xs mb-0.5">请假时间</span>
                          <span className="font-medium text-gray-700 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                            {req.startDate} ~ {req.endDate}
                          </span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-400 block text-xs mb-0.5">请假天数</span>
                          <span className="font-medium text-gray-700 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            共 {req.days} 天
                          </span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-400 block text-xs mb-0.5">申请人</span>
                          <span className="font-medium text-gray-700 flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-gray-400" />
                            {req.guardianName}（{req.guardianRelation}）
                          </span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-400 block text-xs mb-0.5">提交时间</span>
                          <span className="font-medium text-gray-700 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            {req.submittedAt}
                          </span>
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-gray-50/60">
                        <p className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          请假原因
                        </p>
                        <p className="text-sm text-gray-700 leading-relaxed">{req.reason}</p>
                        {req.attachments && req.attachments.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 mt-2 pt-2 border-t border-gray-100">
                            <span className="text-xs text-gray-400">附件：</span>
                            {req.attachments.map(a => (
                              <span key={a} className="px-2 py-0.5 rounded-lg bg-white border border-gray-200 text-xs text-gray-600 flex items-center gap-1">
                                📎 {a}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      {(req.status === 'approved' || req.status === 'rejected') && (
                        <div className={`mt-3 p-3 rounded-xl ${
                          req.status === 'approved' ? 'bg-green-50' : 'bg-rose-50'
                        }`}>
                          <div className="flex items-center gap-3 text-xs">
                            <span className={`font-bold ${req.status === 'approved' ? 'text-green-700' : 'text-rose-700'}`}>
                              {req.reviewedBy}
                            </span>
                            <span className="text-gray-400">
                              {req.reviewedAt}
                            </span>
                          </div>
                          {req.reviewNote && (
                            <p className={`text-sm mt-1.5 ${req.status === 'approved' ? 'text-green-700' : 'text-rose-700'}`}>
                              「{req.reviewNote}」
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {req.status === 'pending' && (
                    <div className="flex lg:flex-col gap-2 lg:justify-center lg:border-l lg:border-gray-100 lg:pl-5">
                      <button
                        onClick={() => {
                          setReviewModal({ request: req, action: 'approve' })
                          setReviewNote('同意，祝孩子早日康复！')
                        }}
                        className="flex-1 lg:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-400 text-white font-medium text-sm shadow-soft hover:shadow-lg transition-all flex items-center justify-center gap-1.5"
                      >
                        <Check className="w-4 h-4" />
                        通过
                      </button>
                      <button
                        onClick={() => {
                          setReviewModal({ request: req, action: 'reject' })
                          setReviewNote('')
                        }}
                        className="flex-1 lg:flex-none px-5 py-2.5 rounded-xl bg-rose-50 text-rose-600 font-medium text-sm hover:bg-rose-100 transition-all flex items-center justify-center gap-1.5"
                      >
                        <X className="w-4 h-4" />
                        拒绝
                      </button>
                      <button className="flex-1 lg:flex-none px-5 py-2.5 rounded-xl bg-gray-50 text-gray-600 font-medium text-sm hover:bg-gray-100 transition-all flex items-center justify-center gap-1.5">
                        <ChevronRight className="w-4 h-4" />
                        详情
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {reviewModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setReviewModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-3xl flex items-center justify-center ${
                reviewModal.action === 'approve'
                  ? 'bg-gradient-to-br from-primary-400 to-primary-600'
                  : 'bg-gradient-to-br from-rose-400 to-rose-600'
              }`}>
                {reviewModal.action === 'approve' ? (
                  <Check className="w-8 h-8 text-white" strokeWidth={3} />
                ) : (
                  <X className="w-8 h-8 text-white" strokeWidth={3} />
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-800 text-center mb-1">
                {reviewModal.action === 'approve' ? '通过请假申请' : '拒绝请假申请'}
              </h3>
              <p className="text-sm text-gray-500 text-center mb-5">
                {reviewModal.request.childName} · {reviewModal.request.leaveType} · {reviewModal.request.days}天
              </p>
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">审批意见</label>
                <textarea
                  rows={3}
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder={reviewModal.action === 'approve' ? '可输入审批意见，如：同意，请好好休息~' : '请说明拒绝原因'}
                  className="input-soft py-2.5 resize-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setReviewModal(null)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleReview}
                  className={`flex-1 py-3 rounded-2xl font-medium text-white shadow-soft hover:shadow-lg transition-all ${
                    reviewModal.action === 'approve'
                      ? 'bg-gradient-to-r from-primary-500 to-primary-400'
                      : 'bg-gradient-to-r from-rose-500 to-rose-400'
                  }`}
                >
                  确认{reviewModal.action === 'approve' ? '通过' : '拒绝'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LeaveApprovals

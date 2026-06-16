import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Search,
  Filter,
  Globe,
  Users,
  Edit2,
  Trash2,
  Eye,
  X,
  Check,
  Clock,
  Calendar,
  Megaphone,
  CalendarClock,
  FileText,
  ChevronDown,
  ChevronRight,
  Image as ImageIcon,
  Link as LinkIcon,
  AtSign,
} from 'lucide-react'

interface Announcement {
  id: string
  title: string
  content: string
  scope: '全园' | '指定班级'
  targetClasses: string[]
  publishedAt: string
  publishTime: string | null
  isScheduled: boolean
  publishedBy: string
  readCount: number
  totalReaders: number
  isPinned: boolean
  status: '已发布' | '待发布' | '草稿'
  coverColor: string
}

const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: '【重要通知】2026年夏季防暑温馨提示',
    content: '尊敬的各位家长：\n\n近日气温持续升高，为保障孩子们的健康与安全，园区已启动夏季防暑方案，请家长朋友们配合做好以下事项：\n\n1. 每日为孩子准备充足的饮用水\n2. 给孩子穿着透气、吸汗的棉质衣物\n3. 入园前如孩子有不适请及时告知老师\n4. 配合做好每日晨午检工作\n\n感谢您的配合与支持！',
    scope: '全园',
    targetClasses: [],
    publishedAt: '2026-06-14',
    publishTime: null,
    isScheduled: false,
    publishedBy: '王园长',
    readCount: 182,
    totalReaders: 186,
    isPinned: true,
    status: '已发布',
    coverColor: 'from-rose-400 to-pink-500',
  },
  {
    id: '2',
    title: '向日葵大班·幼小衔接专题家长会邀请函',
    content: '尊敬的向日葵大班家长：\n\n为帮助孩子们顺利完成从幼儿园到小学的过渡，特定于6月20日（周六）上午9:00在园区多功能厅召开幼小衔接专题家长会。',
    scope: '指定班级',
    targetClasses: ['向日葵大班'],
    publishedAt: '2026-06-13',
    publishTime: null,
    isScheduled: false,
    publishedBy: '赵老师',
    readCount: 38,
    totalReaders: 38,
    isPinned: false,
    status: '已发布',
    coverColor: 'from-primary-400 to-green-500',
  },
  {
    id: '3',
    title: '小嫩芽托班·6月亲子活动报名开始啦！',
    content: '亲爱的家长们：\n\n本月亲子活动主题为「缤纷夏日·创意手工」，欢迎家长们踊跃报名参加！',
    scope: '指定班级',
    targetClasses: ['小嫩芽托班'],
    publishedAt: '2026-06-12',
    publishTime: null,
    isScheduled: false,
    publishedBy: '孙老师',
    readCount: 26,
    totalReaders: 28,
    isPinned: false,
    status: '已发布',
    coverColor: 'from-warm-400 to-amber-500',
  },
  {
    id: '4',
    title: '【预告】端午假期安排及节日活动通知',
    content: '各位家长：\n\n根据国家法定节假日安排，端午节放假时间为6月22日-24日，共3天。园区将在节前开展端午主题活动。',
    scope: '全园',
    targetClasses: [],
    publishedAt: '2026-06-15',
    publishTime: '2026-06-16 08:00',
    isScheduled: true,
    publishedBy: '郑助理',
    readCount: 0,
    totalReaders: 186,
    isPinned: false,
    status: '待发布',
    coverColor: 'from-blue-400 to-indigo-500',
  },
  {
    id: '5',
    title: '期末家长满意度问卷调查',
    content: '尊敬的各位家长：\n\n学期即将结束，为更好地改进我们的工作，现邀请您参与期末家长满意度问卷调查。',
    scope: '全园',
    targetClasses: [],
    publishedAt: '2026-06-10',
    publishTime: null,
    isScheduled: false,
    publishedBy: '王园长',
    readCount: 145,
    totalReaders: 186,
    isPinned: false,
    status: '已发布',
    coverColor: 'from-purple-400 to-violet-500',
  },
  {
    id: '6',
    title: '（草稿）新学期课程升级说明',
    content: '',
    scope: '全园',
    targetClasses: [],
    publishedAt: '2026-06-15',
    publishTime: null,
    isScheduled: false,
    publishedBy: '王园长',
    readCount: 0,
    totalReaders: 0,
    isPinned: false,
    status: '草稿',
    coverColor: 'from-gray-400 to-gray-500',
  },
]

const allClasses = ['向日葵小班', '向日葵中班', '向日葵大班', '小嫩芽托班', '萌芽亲子班']

function Announcements() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedScope, setSelectedScope] = useState('全部范围')
  const [selectedStatus, setSelectedStatus] = useState('全部状态')
  const [showPublishModal, setShowPublishModal] = useState(false)
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null)
  const [selectedClasses, setSelectedClasses] = useState<string[]>([])
  const [isScheduled, setIsScheduled] = useState(false)
  const [scheduleDate, setScheduleDate] = useState('')
  const [scheduleTime, setScheduleTime] = useState('08:00')
  const [toast, setToast] = useState<string | null>(null)

  const filtered = mockAnnouncements.filter(a => {
    const matchSearch = a.title.includes(searchTerm) || a.content.includes(searchTerm)
    const matchScope = selectedScope === '全部范围' || a.scope === selectedScope
    const matchStatus = selectedStatus === '全部状态' || a.status === selectedStatus
    return matchSearch && matchScope && matchStatus
  })

  const stats = {
    total: mockAnnouncements.length,
    published: mockAnnouncements.filter(a => a.status === '已发布').length,
    scheduled: mockAnnouncements.filter(a => a.status === '待发布').length,
    avgRead: Math.round(
      mockAnnouncements.filter(a => a.status === '已发布')
        .reduce((s, a) => s + (a.totalReaders > 0 ? (a.readCount / a.totalReaders) * 100 : 0), 0) /
      Math.max(mockAnnouncements.filter(a => a.status === '已发布').length, 1)
    ),
  }

  const openPublish = (ann?: Announcement) => {
    if (ann) {
      setEditingAnnouncement(ann)
      setSelectedClasses(ann.targetClasses || [])
      setIsScheduled(ann.isScheduled)
    } else {
      setEditingAnnouncement(null)
      setSelectedClasses([])
      setIsScheduled(false)
    }
    setShowPublishModal(true)
  }

  const toggleClass = (cls: string) => {
    setSelectedClasses(prev => prev.includes(cls) ? prev.filter(c => c !== cls) : [...prev, cls])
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
          <h1 className="text-3xl font-bold text-gray-800 mb-1">公告管理</h1>
          <p className="text-gray-500">发布、管理园区通知公告，查看家长阅读情况</p>
        </div>
        <button
          onClick={() => openPublish()}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft hover:shadow-lg transition-all flex items-center gap-2 text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          发布公告
        </button>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: '公告总数', value: stats.total, icon: Megaphone, color: 'from-primary-400 to-primary-600' },
          { label: '已发布', value: stats.published, icon: Check, color: 'from-blue-400 to-blue-600' },
          { label: '待发布', value: stats.scheduled, icon: Clock, color: 'from-warm-400 to-warm-600' },
          { label: '平均阅读率', value: `${stats.avgRead}%`, icon: Eye, color: 'from-rose-400 to-rose-600' },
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
        transition={{ delay: 0.1 }}
        className="glass-card p-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索公告标题、内容..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-soft pl-12 py-2.5"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={selectedScope}
                onChange={(e) => setSelectedScope(e.target.value)}
                className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer"
              >
                <option>全部范围</option>
                <option>全园</option>
                <option>指定班级</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer"
              >
                <option>全部状态</option>
                <option>已发布</option>
                <option>待发布</option>
                <option>草稿</option>
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        {filtered.map((ann, idx) => {
          const readPercent = ann.totalReaders > 0 ? Math.round((ann.readCount / ann.totalReaders) * 100) : 0
          return (
            <motion.div
              key={ann.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ x: 4 }}
              className="glass-card overflow-hidden card-hover"
            >
              <div className="flex flex-col lg:flex-row">
                <div className={`w-full lg:w-2 bg-gradient-to-b ${ann.coverColor}`} />
                <div className={`w-full lg:w-4 h-48 lg:h-auto bg-gradient-to-br ${ann.coverColor} relative flex lg:flex-col items-center justify-center`}>
                  <Megaphone className="w-8 h-8 text-white/80 lg:mt-8" />
                  {ann.isPinned && (
                    <div className="absolute top-3 left-3 lg:top-3 lg:left-1/2 lg:-translate-x-1/2 px-2 py-0.5 rounded-full bg-white/90 text-xs font-bold text-gray-700 flex items-center gap-1">
                      📌 置顶
                    </div>
                  )}
                </div>
                <div className="flex-1 p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                          ann.scope === '全园'
                            ? 'bg-primary-50 text-primary-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}>
                          {ann.scope === '全园' ? <Globe className="w-3 h-3" /> : <Users className="w-3 h-3" />}
                          {ann.scope}
                        </span>
                        {ann.targetClasses.length > 0 && ann.scope === '指定班级' && (
                          <span className="text-xs text-gray-500">
                            {ann.targetClasses.join('、')}
                          </span>
                        )}
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          ann.status === '已发布' ? 'bg-green-50 text-green-700' :
                          ann.status === '待发布' ? 'bg-warm-50 text-warm-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {ann.status}
                        </span>
                        {ann.isScheduled && ann.status === '待发布' && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 flex items-center gap-1">
                            <CalendarClock className="w-3 h-3" />
                            定时发布：{ann.publishTime}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-lg text-gray-800 mb-1">{ann.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {ann.publishedAt}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          {ann.publishedBy}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openPublish(ann)}
                        className="p-2 rounded-xl hover:bg-primary-50 text-gray-500 hover:text-primary-600 transition-colors"
                        title="编辑"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 rounded-xl hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-colors"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
                    {ann.content || <span className="text-gray-400 italic">（暂无内容）</span>}
                  </p>
                  <div className="pt-3 border-t border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-gray-400" />
                        <div className="w-40 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${readPercent}%` }}
                            transition={{ duration: 0.8, delay: 0.3 + idx * 0.05, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              readPercent >= 90 ? 'bg-gradient-to-r from-primary-400 to-primary-500' :
                              readPercent >= 70 ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
                              readPercent >= 50 ? 'bg-gradient-to-r from-warm-400 to-warm-500' :
                              'bg-gradient-to-r from-rose-400 to-rose-500'
                            }`}
                          />
                        </div>
                        <span className="text-xs font-semibold text-gray-600 min-w-[48px]">
                          {ann.readCount}/{ann.totalReaders} ({readPercent}%)
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => openPublish(ann)}
                      className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                    >
                      查看详情
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <AnimatePresence>
        {showPublishModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowPublishModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-gray-50 flex items-center justify-between flex-shrink-0">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {editingAnnouncement ? '编辑公告' : '发布新公告'}
                  </h3>
                  <p className="text-sm text-gray-500">填写公告内容并选择发布范围</p>
                </div>
                <button
                  onClick={() => setShowPublishModal(false)}
                  className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">公告标题 *</label>
                  <input
                    type="text"
                    defaultValue={editingAnnouncement?.title}
                    placeholder="请输入公告标题..."
                    className="input-soft py-2.5"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">发布范围</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {}}
                        className={`flex-1 py-2.5 rounded-2xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                          !selectedClasses.length || true
                            ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft'
                            : 'bg-white border-2 border-gray-100 text-gray-600 hover:border-primary-200'
                        }`}
                      >
                        <Globe className="w-4 h-4" />
                        全园可见
                      </button>
                      <button
                        onClick={() => {}}
                        className={`flex-1 py-2.5 rounded-2xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                          selectedClasses.length > 0
                            ? 'bg-gradient-to-r from-blue-500 to-blue-400 text-white shadow-soft'
                            : 'bg-white border-2 border-gray-100 text-gray-600 hover:border-blue-200'
                        }`}
                      >
                        <Users className="w-4 h-4" />
                        指定班级
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <span className="inline-flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        定时发布
                        <span className="text-gray-400 text-xs font-normal">（不设置则立即发布）</span>
                      </span>
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="date"
                        value={scheduleDate}
                        onChange={(e) => {
                          setScheduleDate(e.target.value)
                          setIsScheduled(!!e.target.value)
                        }}
                        className="flex-1 input-soft py-2.5 text-sm"
                      />
                      <input
                        type="time"
                        value={scheduleTime}
                        onChange={(e) => setScheduleTime(e.target.value)}
                        className="w-28 input-soft py-2.5 text-sm"
                      />
                    </div>
                  </div>
                </div>
                {selectedClasses.length > 0 || (
                  <div className="p-4 rounded-2xl bg-blue-50/60">
                    <p className="text-xs text-blue-700 mb-3 flex items-center gap-1.5 font-medium">
                      <Users className="w-4 h-4" />
                      选择发布班级（可多选）
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {allClasses.map(cls => {
                        const selected = selectedClasses.includes(cls)
                        return (
                          <motion.button
                            key={cls}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => toggleClass(cls)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                              selected
                                ? 'bg-blue-500 text-white shadow-soft'
                                : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
                            }`}
                          >
                            {selected && <Check className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />}
                            {cls}
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">正文内容 *</label>
                  <div className="border-2 border-gray-100 rounded-2xl overflow-hidden focus-within:border-primary-300 focus-within:ring-4 focus-within:ring-primary-100 transition-all">
                    <div className="flex items-center gap-1 p-2 border-b border-gray-50 bg-gray-50/50">
                      {[
                        { icon: FileText, label: '正文' },
                        { icon: ImageIcon, label: '图片' },
                        { icon: AtSign, label: '提及' },
                        { icon: LinkIcon, label: '链接' },
                      ].map((t, i) => (
                        <button
                          key={i}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1 transition-colors ${
                            i === 0 ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:bg-white'
                          }`}
                        >
                          <t.icon className="w-3.5 h-3.5" />
                          {t.label}
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={8}
                      defaultValue={editingAnnouncement?.content}
                      placeholder="在此输入公告正文内容...\n\n支持换行、分段，可插入图片、附件等。"
                      className="w-full p-4 bg-white outline-none resize-none text-sm text-gray-700 leading-relaxed"
                    />
                    <div className="flex items-center justify-between p-3 border-t border-gray-50 bg-gray-50/30">
                      <div className="flex items-center gap-2">
                        <button className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white border border-gray-200 text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5" />
                          插入图片
                        </button>
                        <button className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white border border-gray-200 text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5" />
                          添加附件
                        </button>
                      </div>
                      <span className="text-xs text-gray-400">已输入 {(editingAnnouncement?.content || '').length} 字</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-warm-50/60">
                  <div className="w-10 h-10 rounded-xl bg-warm-100 flex items-center justify-center flex-shrink-0">
                    <Megaphone className="w-5 h-5 text-warm-600" />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-medium text-gray-700">发布后将通过以下方式通知</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      · APP站内通知 · 微信服务号推送 · 短信通知（重要公告）
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-gray-50 flex justify-end gap-3 flex-shrink-0 bg-gray-50/40">
                <button
                  onClick={() => setShowPublishModal(false)}
                  className="px-5 py-2.5 rounded-xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    setShowPublishModal(false)
                    setToast('已保存为草稿')
                    setTimeout(() => setToast(null), 2500)
                  }}
                  className="px-5 py-2.5 rounded-xl font-medium bg-white border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  存为草稿
                </button>
                <button
                  onClick={() => {
                    setShowPublishModal(false)
                    setToast(isScheduled ? `已设置定时发布：${scheduleDate} ${scheduleTime}` : '公告发布成功！')
                    setTimeout(() => setToast(null), 3000)
                  }}
                  className="px-5 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Megaphone className="w-4 h-4" />
                  {isScheduled ? '确认定时发布' : '立即发布'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Announcements

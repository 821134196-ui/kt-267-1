import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Plus,
  Download,
  Edit2,
  X,
  Check,
  Mail,
  Phone,
  Calendar,
  Users,
  Award,
  Briefcase,
  GraduationCap,
  Shield,
  Building2,
  ChevronDown,
  Star,
  Filter,
  Power,
} from 'lucide-react'

interface Teacher {
  id: string
  name: string
  gender: '男' | '女'
  avatarColor: string
  position: string
  subject: string
  className: string[]
  phone: string
  email: string
  joinDate: string
  education: string
  experience: string
  certification: string[]
  accountActive: boolean
  performance: number
  branch: string
}

const mockTeachers: Teacher[] = [
  {
    id: '1', name: '李雯雯', gender: '女', avatarColor: 'from-primary-300 to-primary-500',
    position: '主班老师', subject: '幼儿教育', className: ['向日葵小班'],
    phone: '138****1234', email: 'liwenwen@xiaodouya.com', joinDate: '2021-03-15',
    education: '本科 · 学前教育', experience: '5年', certification: ['教师资格证', '普通话二甲', '蒙台梭利证'],
    accountActive: true, performance: 95, branch: '总园',
  },
  {
    id: '2', name: '张晓琳', gender: '女', avatarColor: 'from-pink-300 to-pink-500',
    position: '配班老师', subject: '幼儿教育', className: ['向日葵小班'],
    phone: '139****2345', email: 'zhangxiaolin@xiaodouya.com', joinDate: '2022-07-01',
    education: '本科 · 学前教育', experience: '3年', certification: ['教师资格证', '普通话一乙'],
    accountActive: true, performance: 88, branch: '总园',
  },
  {
    id: '3', name: '王春华', gender: '女', avatarColor: 'from-warm-300 to-warm-500',
    position: '生活老师', subject: '生活护理', className: ['向日葵小班', '向日葵中班'],
    phone: '137****3456', email: 'wangchunhua@xiaodouya.com', joinDate: '2020-09-10',
    education: '大专 · 护理', experience: '7年', certification: ['保育员证', '健康证', '急救证'],
    accountActive: true, performance: 92, branch: '总园',
  },
  {
    id: '4', name: '陈志远', gender: '男', avatarColor: 'from-blue-300 to-blue-500',
    position: '主班老师', subject: '幼儿教育', className: ['向日葵中班'],
    phone: '136****4567', email: 'chenzhiyuan@xiaodouya.com', joinDate: '2019-05-20',
    education: '硕士 · 儿童发展心理学', experience: '8年', certification: ['教师资格证', '心理咨询师二级'],
    accountActive: true, performance: 97, branch: '总园',
  },
  {
    id: '5', name: '刘思雨', gender: '女', avatarColor: 'from-purple-300 to-purple-500',
    position: '配班老师', subject: '音乐教育', className: ['向日葵中班', '向日葵大班'],
    phone: '135****5678', email: 'liusiyu@xiaodouya.com', joinDate: '2021-11-08',
    education: '本科 · 音乐学', experience: '4年', certification: ['教师资格证', '钢琴十级'],
    accountActive: true, performance: 90, branch: '总园',
  },
  {
    id: '6', name: '赵雅琴', gender: '女', avatarColor: 'from-rose-300 to-rose-500',
    position: '主班老师', subject: '幼儿教育', className: ['向日葵大班'],
    phone: '134****6789', email: 'zhaoqinqin@xiaodouya.com', joinDate: '2018-08-15',
    education: '本科 · 学前教育', experience: '10年', certification: ['教师资格证', '高级育婴师'],
    accountActive: true, performance: 96, branch: '总园',
  },
  {
    id: '7', name: '孙萌萌', gender: '女', avatarColor: 'from-teal-300 to-teal-500',
    position: '主班老师', subject: '幼儿教育', className: ['小嫩芽托班'],
    phone: '133****7890', email: 'sunmengmeng@xiaodouya.com', joinDate: '2022-02-28',
    education: '本科 · 婴幼儿早期教育', experience: '5年', certification: ['教师资格证', '早教师证'],
    accountActive: true, performance: 91, branch: '总园',
  },
  {
    id: '8', name: '周文博', gender: '男', avatarColor: 'from-amber-300 to-amber-500',
    position: '体育老师', subject: '幼儿体育', className: ['全园'],
    phone: '132****8901', email: 'zhouwenbo@xiaodouya.com', joinDate: '2021-06-10',
    education: '本科 · 体育教育', experience: '6年', certification: ['教师资格证', '社会体育指导员'],
    accountActive: true, performance: 89, branch: '总园',
  },
  {
    id: '9', name: '吴静怡', gender: '女', avatarColor: 'from-emerald-300 to-emerald-500',
    position: '美术老师', subject: '美术教育', className: ['全园'],
    phone: '131****9012', email: 'wujingyi@xiaodouya.com', joinDate: '2020-03-22',
    education: '本科 · 美术学', experience: '6年', certification: ['教师资格证'],
    accountActive: false, performance: 85, branch: '总园',
  },
  {
    id: '10', name: '郑丽丽', gender: '女', avatarColor: 'from-violet-300 to-violet-500',
    position: '园长助理', subject: '行政管理', className: [],
    phone: '158****0123', email: 'zhenglili@xiaodouya.com', joinDate: '2017-01-10',
    education: '硕士 · 教育管理', experience: '12年', certification: ['园长资格证'],
    accountActive: true, performance: 94, branch: '总园',
  },
]

const positionOptions = ['全部职位', '主班老师', '配班老师', '生活老师', '体育老师', '美术老师', '音乐老师', '行政人员']
const branchOptions = ['全部园区', '总园', '海淀分园']

function TeacherArchives() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPosition, setSelectedPosition] = useState('全部职位')
  const [selectedBranch, setSelectedBranch] = useState('全部园区')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null)
  const [showAssignClass, setShowAssignClass] = useState<Teacher | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const filteredTeachers = useMemo(() => {
    return mockTeachers.filter(t => {
      const matchSearch = t.name.includes(searchTerm) || t.email.includes(searchTerm) || t.phone.includes(searchTerm)
      const matchPosition = selectedPosition === '全部职位' || t.position === selectedPosition
      const matchBranch = selectedBranch === '全部园区' || t.branch === selectedBranch
      return matchSearch && matchPosition && matchBranch
    })
  }, [searchTerm, selectedPosition, selectedBranch])

  const stats = {
    total: mockTeachers.length,
    active: mockTeachers.filter(t => t.accountActive).length,
    certified: mockTeachers.filter(t => t.certification.length >= 2).length,
    avgPerformance: Math.round(mockTeachers.reduce((s, t) => s + t.performance, 0) / mockTeachers.length),
  }

  const toggleAccount = (id: string) => {
    const teacher = mockTeachers.find(t => t.id === id)
    if (!teacher) return
    teacher.accountActive = !teacher.accountActive
    setToast(`已${teacher.accountActive ? '启用' : '停用'} ${teacher.name} 的账号`)
    setTimeout(() => setToast(null), 2500)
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
          <h1 className="text-3xl font-bold text-gray-800 mb-1">教师档案</h1>
          <p className="text-gray-500">管理全园教师信息、资质档案与账号权限</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-2xl bg-white border-2 border-gray-100 text-gray-600 hover:border-primary-200 hover:text-primary-600 transition-all flex items-center gap-2 text-sm font-medium">
            <Download className="w-4 h-4" />
            导出名单
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft hover:shadow-lg transition-all flex items-center gap-2 text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            新增教师
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: '教职员工', value: stats.total, icon: Users, color: 'from-primary-400 to-primary-600' },
          { label: '在职账号', value: stats.active, icon: Shield, color: 'from-blue-400 to-blue-600' },
          { label: '双证以上', value: stats.certified, icon: Award, color: 'from-warm-400 to-warm-600' },
          { label: '平均绩效', value: `${stats.avgPerformance}分`, icon: Star, color: 'from-rose-400 to-rose-600' },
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
              placeholder="搜索教师姓名、手机号、邮箱..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-soft pl-12 py-2.5"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={selectedPosition}
                onChange={(e) => setSelectedPosition(e.target.value)}
                className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer"
              >
                {positionOptions.map(opt => <option key={opt}>{opt}</option>)}
              </select>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer"
              >
                {branchOptions.map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredTeachers.map((teacher, idx) => (
          <motion.div
            key={teacher.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
            whileHover={{ y: -4 }}
            className="glass-card overflow-hidden card-hover relative"
          >
            <div className={`h-32 bg-gradient-to-br ${teacher.avatarColor} relative overflow-hidden`}>
              <div className="absolute inset-0 opacity-20">
                <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-white/30" />
                <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-white/20 translate-x-1/4 translate-y-1/4" />
              </div>
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md bg-white/90 text-gray-700">
                  {teacher.branch}
                </span>
              </div>
              <div className="absolute -bottom-10 left-5">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${teacher.avatarColor} border-4 border-white shadow-soft flex items-center justify-center text-white text-3xl font-bold`}>
                  {teacher.name.charAt(0)}
                </div>
              </div>
            </div>
            <div className="pt-12 pb-5 px-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{teacher.name}</h3>
                  <p className="text-sm text-gray-500">{teacher.position} · {teacher.subject}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < Math.round(teacher.performance / 20) ? 'text-warm-400 fill-warm-400' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">绩效 {teacher.performance}分</span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Phone className="w-3.5 h-3.5" />
                  {teacher.phone}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Mail className="w-3.5 h-3.5" />
                  {teacher.email}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {teacher.joinDate} 入职 · {teacher.experience}经验
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {teacher.education}
                </div>
              </div>

              {teacher.className.length > 0 && (
                <div className="mb-4 pt-3 border-t border-gray-50">
                  <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    负责班级
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {teacher.className.map(c => (
                      <span key={c} className="px-2 py-0.5 rounded-full bg-primary-50 text-primary-700 text-xs font-medium">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-4 pt-3 border-t border-gray-50">
                <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  资质证书 ({teacher.certification.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {teacher.certification.slice(0, 3).map(c => (
                    <span key={c} className="px-2 py-0.5 rounded-full bg-warm-50 text-warm-700 text-xs font-medium">
                      {c}
                    </span>
                  ))}
                  {teacher.certification.length > 3 && (
                    <span className="px-2 py-0.5 rounded-full bg-gray-50 text-gray-500 text-xs font-medium">
                      +{teacher.certification.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setEditingTeacher(teacher)}
                    className="p-2 rounded-xl hover:bg-primary-50 text-gray-500 hover:text-primary-600 transition-colors"
                    title="编辑"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setShowAssignClass(teacher)}
                    className="p-2 rounded-xl hover:bg-warm-50 text-gray-500 hover:text-warm-600 transition-colors"
                    title="分配班级"
                  >
                    <Users className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium ${teacher.accountActive ? 'text-primary-600' : 'text-gray-400'}`}>
                    {teacher.accountActive ? '账号正常' : '已停用'}
                  </span>
                  <button
                    onClick={() => toggleAccount(teacher.id)}
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      teacher.accountActive ? 'bg-primary-500' : 'bg-gray-200'
                    }`}
                  >
                    <motion.div
                      animate={{ x: teacher.accountActive ? 22 : 2 }}
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {(showAddModal || editingTeacher) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => {
              setShowAddModal(false)
              setEditingTeacher(null)
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-gray-50 flex items-center justify-between flex-shrink-0">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {editingTeacher ? `编辑教师档案 · ${editingTeacher.name}` : '新增教师档案'}
                  </h3>
                  <p className="text-sm text-gray-500">请填写教师基本信息</p>
                </div>
                <button
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingTeacher(null)
                  }}
                  className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">姓名 *</label>
                    <input type="text" defaultValue={editingTeacher?.name} className="input-soft py-2.5" placeholder="教师姓名" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">性别</label>
                    <select defaultValue={editingTeacher?.gender} className="input-soft py-2.5">
                      <option value="女">女</option>
                      <option value="男">男</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">职位 *</label>
                    <select defaultValue={editingTeacher?.position} className="input-soft py-2.5">
                      {positionOptions.filter(p => p !== '全部职位').map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">所属园区</label>
                    <select defaultValue={editingTeacher?.branch} className="input-soft py-2.5">
                      {branchOptions.filter(b => b !== '全部园区').map(b => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">联系电话 *</label>
                    <input type="text" defaultValue={editingTeacher?.phone} className="input-soft py-2.5" placeholder="手机号" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">电子邮箱</label>
                    <input type="email" defaultValue={editingTeacher?.email} className="input-soft py-2.5" placeholder="邮箱地址" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">入职日期</label>
                    <input type="date" defaultValue={editingTeacher?.joinDate} className="input-soft py-2.5" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">最高学历</label>
                    <input type="text" defaultValue={editingTeacher?.education} className="input-soft py-2.5" placeholder="如：本科 · 学前教育" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-warm-500" />
                    资质证书
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['教师资格证', '普通话一乙', '普通话二甲', '保育员证', '高级育婴师', '早教师证', '心理咨询师', '急救证', '健康证'].map(c => {
                      const checked = (editingTeacher?.certification || []).includes(c)
                      return (
                        <label key={c} className={`px-3 py-1.5 rounded-full text-sm cursor-pointer transition-all ${
                          checked ? 'bg-warm-100 text-warm-700 ring-2 ring-warm-300' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}>
                          <input type="checkbox" className="hidden" defaultChecked={checked} />
                          {c}
                        </label>
                      )
                    })}
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-gray-50 flex justify-end gap-3 flex-shrink-0 bg-gray-50/40">
                <button
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingTeacher(null)
                  }}
                  className="px-5 py-2.5 rounded-xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingTeacher(null)
                    setToast(editingTeacher ? '教师档案已更新' : '教师档案已创建')
                    setTimeout(() => setToast(null), 2500)
                  }}
                  className="px-5 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg transition-all"
                >
                  {editingTeacher ? '保存修改' : '确认添加'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAssignClass && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowAssignClass(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">分配班级</h3>
                  <p className="text-sm text-gray-500">{showAssignClass.name} · {showAssignClass.position}</p>
                </div>
                <button onClick={() => setShowAssignClass(null)} className="p-2 rounded-xl hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-2 mb-6">
                {['向日葵小班', '向日葵中班', '向日葵大班', '小嫩芽托班', '萌芽亲子班'].map(cls => {
                  const assigned = showAssignClass.className.includes(cls)
                  return (
                    <motion.label
                      key={cls}
                      whileHover={{ x: 4 }}
                      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                        assigned ? 'bg-primary-50 ring-2 ring-primary-300' : 'hover:bg-gray-50'
                      }`}
                    >
                      <input type="checkbox" className="hidden" defaultChecked={assigned} />
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                        assigned ? 'bg-primary-500' : 'bg-white border-2 border-gray-200'
                      }`}>
                        {assigned && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <span className={`font-medium ${assigned ? 'text-primary-700' : 'text-gray-700'}`}>{cls}</span>
                    </motion.label>
                  )
                })}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAssignClass(null)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    setShowAssignClass(null)
                    setToast('班级分配已更新')
                    setTimeout(() => setToast(null), 2500)
                  }}
                  className="flex-1 py-3 rounded-2xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg"
                >
                  确认分配
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default TeacherArchives

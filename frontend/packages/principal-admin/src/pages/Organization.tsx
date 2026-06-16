import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Users,
  Plus,
  Edit2,
  Trash2,
  ChevronRight,
  ChevronDown,
  X,
  Check,
  Search,
  UserPlus,
  Building,
  Layers,
  Save,
} from 'lucide-react'

interface ClassItem {
  id: string
  name: string
  capacity: number
  enrolled: number
  ageRange: string
  teacherCount: number
  children: { id: string; name: string; role: string }[]
}

interface BranchItem {
  id: string
  name: string
  address: string
  phone: string
  email: string
  principal: string
  totalChildren: number
  totalTeachers: number
  classes: ClassItem[]
  expanded?: boolean
}

const initialBranches: BranchItem[] = [
  {
    id: 'b1',
    name: '小豆芽托育总园',
    address: '北京市朝阳区建国路88号SOHO现代城A座1-3层',
    phone: '010-8888-6666',
    email: 'head@xiaodouya.com',
    principal: '王园长',
    totalChildren: 155,
    totalTeachers: 42,
    expanded: true,
    classes: [
      { id: 'c1', name: '向日葵小班', capacity: 35, enrolled: 32, ageRange: '2-3岁', teacherCount: 5, children: [
        { id: 't1', name: '李老师', role: '主班老师' },
        { id: 't2', name: '张老师', role: '配班老师' },
        { id: 't3', name: '王老师', role: '生活老师' },
      ]},
      { id: 'c2', name: '向日葵中班', capacity: 40, enrolled: 35, ageRange: '3-4岁', teacherCount: 5, children: [
        { id: 't4', name: '陈老师', role: '主班老师' },
        { id: 't5', name: '刘老师', role: '配班老师' },
      ]},
      { id: 'c3', name: '向日葵大班', capacity: 40, enrolled: 38, ageRange: '4-5岁', teacherCount: 5, children: [] },
      { id: 'c4', name: '小嫩芽托班', capacity: 30, enrolled: 28, ageRange: '1.5-2岁', teacherCount: 6, children: [] },
      { id: 'c5', name: '萌芽亲子班', capacity: 25, enrolled: 22, ageRange: '0-1.5岁', teacherCount: 4, children: [] },
    ],
  },
  {
    id: 'b2',
    name: '小豆芽托育·海淀分园',
    address: '北京市海淀区中关村大街1号海龙大厦2层',
    phone: '010-8888-7777',
    email: 'haidian@xiaodouya.com',
    principal: '赵园长',
    totalChildren: 128,
    totalTeachers: 35,
    expanded: false,
    classes: [
      { id: 'c6', name: '蒲公英小班', capacity: 30, enrolled: 28, ageRange: '2-3岁', teacherCount: 5, children: [] },
      { id: 'c7', name: '蒲公英中班', capacity: 35, enrolled: 32, ageRange: '3-4岁', teacherCount: 5, children: [] },
      { id: 'c8', name: '蒲公英大班', capacity: 35, enrolled: 30, ageRange: '4-5岁', teacherCount: 5, children: [] },
      { id: 'c9', name: '小树苗托班', capacity: 25, enrolled: 22, ageRange: '1.5-2岁', teacherCount: 6, children: [] },
    ],
  },
]

const allTeachers = [
  { id: 't1', name: '李老师', subject: '幼儿教育', assigned: true },
  { id: 't2', name: '张老师', subject: '幼儿教育', assigned: true },
  { id: 't3', name: '王老师', subject: '生活护理', assigned: true },
  { id: 't4', name: '陈老师', subject: '幼儿教育', assigned: true },
  { id: 't5', name: '刘老师', subject: '音乐教育', assigned: true },
  { id: 't6', name: '赵老师', subject: '美术教育', assigned: false },
  { id: 't7', name: '孙老师', subject: '幼儿体育', assigned: false },
  { id: 't8', name: '周老师', subject: '英语启蒙', assigned: false },
  { id: 't9', name: '吴老师', subject: '幼儿心理', assigned: false },
  { id: 't10', name: '郑老师', subject: '生活护理', assigned: false },
]

function Organization() {
  const [branches, setBranches] = useState(initialBranches)
  const [editingBranch, setEditingBranch] = useState<BranchItem | null>(null)
  const [showAddClass, setShowAddClass] = useState<{ branchId: string } | null>(null)
  const [showAssignTeacher, setShowAssignTeacher] = useState<{ branchId: string; classId: string } | null>(null)
  const [newClass, setNewClass] = useState({ name: '', capacity: 30, ageRange: '2-3岁' })
  const [selectedTeachers, setSelectedTeachers] = useState<string[]>([])
  const [addClassForm, setAddClassForm] = useState(null as any)
  const [editClassForm, setEditClassForm] = useState<{ branchId: string; classId: string; data: ClassItem } | null>(null)

  const toggleBranch = (id: string) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, expanded: !b.expanded } : b))
  }

  const handleEditBranch = (branch: BranchItem) => {
    setEditingBranch({ ...branch })
  }

  const saveBranch = () => {
    if (!editingBranch) return
    setBranches(prev => prev.map(b => b.id === editingBranch.id ? editingBranch : b))
    setEditingBranch(null)
  }

  const handleDeleteClass = (branchId: string, classId: string) => {
    setBranches(prev => prev.map(b => b.id === branchId ? {
      ...b,
      classes: b.classes.filter(c => c.id !== classId),
      totalChildren: b.totalChildren - (b.classes.find(c => c.id === classId)?.enrolled || 0),
    } : b))
  }

  const handleAddClass = () => {
    if (!showAddClass || !newClass.name) return
    const classId = `c${Date.now()}`
    setBranches(prev => prev.map(b => b.id === showAddClass.branchId ? {
      ...b,
      classes: [...b.classes, {
        id: classId,
        name: newClass.name,
        capacity: newClass.capacity,
        enrolled: 0,
        ageRange: newClass.ageRange,
        teacherCount: 0,
        children: [],
      }],
    } : b))
    setNewClass({ name: '', capacity: 30, ageRange: '2-3岁' })
    setShowAddClass(null)
  }

  const openAssignTeacher = (branchId: string, classId: string) => {
    const cls = branches.find(b => b.id === branchId)?.classes.find(c => c.id === classId)
    setSelectedTeachers(cls?.children.map(c => c.id) || [])
    setShowAssignTeacher({ branchId, classId })
  }

  const toggleTeacher = (id: string) => {
    setSelectedTeachers(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id])
  }

  const saveAssignTeacher = () => {
    if (!showAssignTeacher) return
    const assigned = allTeachers.filter(t => selectedTeachers.includes(t.id)).map(t => ({
      id: t.id,
      name: t.name,
      role: t.subject.includes('教育') ? '主班老师' : '配班老师',
    }))
    setBranches(prev => prev.map(b => b.id === showAssignTeacher.branchId ? {
      ...b,
      classes: b.classes.map(c => c.id === showAssignTeacher.classId ? {
        ...c,
        children: assigned,
        teacherCount: assigned.length,
      } : c),
    } : b))
    setShowAssignTeacher(null)
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-1">园所管理</h1>
          <p className="text-gray-500">管理园区信息、班级设置和教师分配</p>
        </div>
        <button className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft hover:shadow-lg transition-all flex items-center gap-2 text-sm font-medium">
          <Plus className="w-4 h-4" />
          新增园所
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 space-y-4"
        >
          <div className="glass-card p-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索园所、班级..."
                className="input-soft pl-10 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary-500" />
              园所组织架构
            </h3>
            <div className="space-y-2">
              {branches.map((branch) => (
                <div key={branch.id}>
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    onClick={() => toggleBranch(branch.id)}
                    className="flex items-center gap-2 p-3 rounded-xl cursor-pointer hover:bg-primary-50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                      <Building className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-gray-800 truncate">{branch.name}</p>
                      <p className="text-xs text-gray-500">{branch.totalChildren}名幼儿 · {branch.totalTeachers}名教师</p>
                    </div>
                    <motion.div animate={{ rotate: branch.expanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </motion.div>
                  </motion.div>
                  <AnimatePresence>
                    {branch.expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden ml-4 border-l-2 border-primary-100 pl-3"
                      >
                        {branch.classes.map((cls) => (
                          <motion.div
                            key={cls.id}
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="flex items-center gap-2 p-2 rounded-lg cursor-pointer hover:bg-warm-50 transition-colors my-1"
                          >
                            <div className="w-7 h-7 rounded-lg bg-warm-100 flex items-center justify-center">
                              <Users className="w-3.5 h-3.5 text-warm-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm text-gray-700 truncate">{cls.name}</p>
                              <p className="text-xs text-gray-400">{cls.enrolled}/{cls.capacity}人 · {cls.ageRange}</p>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-2 space-y-6">
          {branches.map((branch, bIdx) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + bIdx * 0.1 }}
              className="glass-card overflow-hidden"
            >
              <div className="p-6 border-b border-gray-50 relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 via-warm-400 to-primary-400" />
                {editingBranch?.id === branch.id ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <input
                        type="text"
                        value={editingBranch.name}
                        onChange={(e) => setEditingBranch({ ...editingBranch, name: e.target.value })}
                        className="input-soft py-2 text-lg font-bold"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <input
                          type="text"
                          value={editingBranch.address}
                          onChange={(e) => setEditingBranch({ ...editingBranch, address: e.target.value })}
                          className="input-soft py-2 text-sm flex-1"
                          placeholder="园区地址"
                        />
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <input
                          type="text"
                          value={editingBranch.principal}
                          onChange={(e) => setEditingBranch({ ...editingBranch, principal: e.target.value })}
                          className="input-soft py-2 text-sm flex-1"
                          placeholder="园长姓名"
                        />
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <input
                          type="text"
                          value={editingBranch.phone}
                          onChange={(e) => setEditingBranch({ ...editingBranch, phone: e.target.value })}
                          className="input-soft py-2 text-sm flex-1"
                          placeholder="联系电话"
                        />
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <input
                          type="text"
                          value={editingBranch.email}
                          onChange={(e) => setEditingBranch({ ...editingBranch, email: e.target.value })}
                          className="input-soft py-2 text-sm flex-1"
                          placeholder="电子邮箱"
                        />
                      </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={saveBranch}
                        className="px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-primary-500 to-primary-400 text-white flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        保存修改
                      </button>
                      <button
                        onClick={() => setEditingBranch(null)}
                        className="px-4 py-2 rounded-xl text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-soft flex-shrink-0">
                        <Building2 className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{branch.name}</h3>
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <MapPin className="w-4 h-4" />
                            <span>{branch.address}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1.5">
                              <Phone className="w-4 h-4" />
                              {branch.phone}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Mail className="w-4 h-4" />
                              {branch.email}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Users className="w-4 h-4" />
                              园长：{branch.principal}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditBranch(branch)}
                        className="p-2.5 rounded-xl bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
                      >
                        <Edit2 className="w-4.5 h-4.5" />
                      </button>
                      <button className="p-2.5 rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-100 transition-colors">
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 mt-5 pt-5 border-t border-gray-50">
                  <div className="px-4 py-2 rounded-xl bg-primary-50 text-primary-700">
                    <span className="text-xs text-gray-500 block">在园幼儿</span>
                    <span className="font-bold text-lg">{branch.totalChildren}</span>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-warm-50 text-warm-700">
                    <span className="text-xs text-gray-500 block">教职员工</span>
                    <span className="font-bold text-lg">{branch.totalTeachers}</span>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700">
                    <span className="text-xs text-gray-500 block">开设班级</span>
                    <span className="font-bold text-lg">{branch.classes.length}</span>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-purple-50 text-purple-700">
                    <span className="text-xs text-gray-500 block">整体容量</span>
                    <span className="font-bold text-lg">
                      {branch.classes.reduce((s, c) => s + c.enrolled, 0)}/{branch.classes.reduce((s, c) => s + c.capacity, 0)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Users className="w-5 h-5 text-warm-500" />
                    班级列表
                  </h4>
                  <button
                    onClick={() => setShowAddClass({ branchId: branch.id })}
                    className="px-4 py-2 rounded-xl text-sm font-medium bg-warm-50 text-warm-700 hover:bg-warm-100 transition-colors flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    新增班级
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {branch.classes.map((cls, cIdx) => {
                    const percent = Math.round((cls.enrolled / cls.capacity) * 100)
                    return (
                      <motion.div
                        key={cls.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: cIdx * 0.05 }}
                        whileHover={{ y: -2 }}
                        className="p-4 rounded-2xl bg-white/60 border border-gray-100 hover:shadow-soft transition-all group"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h5 className="font-bold text-gray-800 mb-1">{cls.name}</h5>
                            <p className="text-xs text-gray-500">{cls.ageRange} · {cls.teacherCount}名教师</p>
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => setEditClassForm({ branchId: branch.id, classId: cls.id, data: { ...cls } })}
                              className="p-1.5 rounded-lg hover:bg-primary-50 text-gray-400 hover:text-primary-600"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteClass(branch.id, cls.id)}
                              className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-400 hover:text-rose-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <span className="text-gray-500">班额</span>
                            <span className="font-semibold text-gray-700">{cls.enrolled} / {cls.capacity} 人</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percent}%` }}
                              transition={{ duration: 0.8, delay: 0.3 + cIdx * 0.05, ease: 'easeOut' }}
                              className={`h-full rounded-full ${
                                percent > 90 ? 'bg-gradient-to-r from-rose-400 to-rose-500' :
                                percent > 75 ? 'bg-gradient-to-r from-warm-400 to-warm-500' :
                                'bg-gradient-to-r from-primary-400 to-primary-500'
                              }`}
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex -space-x-2">
                            {cls.children.slice(0, 3).map((t, ti) => (
                              <div
                                key={t.id}
                                className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-sm"
                                style={{ zIndex: 10 - ti }}
                              >
                                {t.name.charAt(0)}
                              </div>
                            ))}
                            {cls.teacherCount > 3 && (
                              <div className="w-7 h-7 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-gray-500 text-xs font-bold">
                                +{cls.teacherCount - 3}
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => openAssignTeacher(branch.id, cls.id)}
                            className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            分配教师
                          </button>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showAddClass && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowAddClass(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-gray-800">新增班级</h3>
                <button onClick={() => setShowAddClass(null)} className="p-2 rounded-xl hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">班级名称</label>
                  <input
                    type="text"
                    value={newClass.name}
                    onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                    placeholder="如：小花朵小班"
                    className="input-soft py-2.5"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">年龄段</label>
                    <select
                      value={newClass.ageRange}
                      onChange={(e) => setNewClass({ ...newClass, ageRange: e.target.value })}
                      className="input-soft py-2.5 text-sm"
                    >
                      <option value="0-1.5岁">0-1.5岁</option>
                      <option value="1.5-2岁">1.5-2岁</option>
                      <option value="2-3岁">2-3岁</option>
                      <option value="3-4岁">3-4岁</option>
                      <option value="4-5岁">4-5岁</option>
                      <option value="5-6岁">5-6岁</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">额定人数</label>
                    <input
                      type="number"
                      value={newClass.capacity}
                      onChange={(e) => setNewClass({ ...newClass, capacity: parseInt(e.target.value) || 30 })}
                      className="input-soft py-2.5"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAddClass(null)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  onClick={handleAddClass}
                  className="flex-1 py-3 rounded-2xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg"
                >
                  确认添加
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAssignTeacher && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowAssignTeacher(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-lg max-h-[80vh] flex flex-col"
            >
              <div className="flex items-center justify-between mb-5 flex-shrink-0">
                <h3 className="text-xl font-bold text-gray-800">分配教师</h3>
                <button onClick={() => setShowAssignTeacher(null)} className="p-2 rounded-xl hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="relative mb-4 flex-shrink-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="搜索教师姓名..." className="input-soft pl-10 py-2.5 text-sm" />
              </div>
              <div className="space-y-2 overflow-y-auto flex-1 -mx-2 px-2">
                {allTeachers.map((t, idx) => {
                  const selected = selectedTeachers.includes(t.id)
                  return (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      whileHover={{ x: 4 }}
                      onClick={() => toggleTeacher(t.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                        selected ? 'bg-primary-50 ring-2 ring-primary-300' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white ${
                        selected ? 'bg-gradient-to-br from-primary-400 to-primary-600' : 'bg-gradient-to-br from-gray-300 to-gray-400'
                      }`}>
                        {t.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{t.name}</p>
                        <p className="text-xs text-gray-500">{t.subject}</p>
                      </div>
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                        selected ? 'bg-primary-500' : 'bg-gray-100 border-2 border-gray-200'
                      }`}>
                        {selected && <Check className="w-4 h-4 text-white" />}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100 flex-shrink-0">
                <p className="text-sm text-gray-500">
                  已选择 <span className="font-bold text-primary-600">{selectedTeachers.length}</span> 名教师
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowAssignTeacher(null)}
                    className="px-5 py-2.5 rounded-xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                  >
                    取消
                  </button>
                  <button
                    onClick={saveAssignTeacher}
                    className="px-5 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg"
                  >
                    确认分配
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editClassForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setEditClassForm(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-gray-800">编辑班级</h3>
                <button onClick={() => setEditClassForm(null)} className="p-2 rounded-xl hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">班级名称</label>
                  <input
                    type="text"
                    value={editClassForm.data.name}
                    onChange={(e) => setEditClassForm({ ...editClassForm, data: { ...editClassForm.data, name: e.target.value } })}
                    className="input-soft py-2.5"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">年龄段</label>
                    <input
                      type="text"
                      value={editClassForm.data.ageRange}
                      onChange={(e) => setEditClassForm({ ...editClassForm, data: { ...editClassForm.data, ageRange: e.target.value } })}
                      className="input-soft py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">额定人数</label>
                    <input
                      type="number"
                      value={editClassForm.data.capacity}
                      onChange={(e) => setEditClassForm({ ...editClassForm, data: { ...editClassForm.data, capacity: parseInt(e.target.value) || 30 } })}
                      className="input-soft py-2.5"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setEditClassForm(null)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    setBranches(prev => prev.map(b => b.id === editClassForm.branchId ? {
                      ...b,
                      classes: b.classes.map(c => c.id === editClassForm.classId ? editClassForm.data : c),
                    } : b))
                    setEditClassForm(null)
                  }}
                  className="flex-1 py-3 rounded-2xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg"
                >
                  保存修改
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Organization

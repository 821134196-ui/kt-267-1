import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield,
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  Check,
  X,
  ChevronDown,
  ChevronRight,
  Building2,
  Calendar,
  ClipboardCheck,
  Heart,
  Baby,
  Megaphone,
  BarChart3,
  Settings,
  FileText,
  AlertTriangle,
  Lock,
  Crown,
} from 'lucide-react'

interface Role {
  id: string
  name: string
  description: string
  color: string
  userCount: number
  permissions: string[]
}

interface RoleUser {
  id: string
  name: string
  avatarColor: string
  position: string
  roleId: string
  lastActive: string
}

const roleCategories = [
  {
    category: '运营管理',
    categoryIcon: Building2,
    items: [
      { key: 'org:view', label: '查看园所信息' },
      { key: 'org:edit', label: '编辑园所信息' },
      { key: 'class:manage', label: '班级管理' },
      { key: 'teacher:assign', label: '教师分配' },
    ],
  },
  {
    category: '档案管理',
    categoryIcon: FileText,
    items: [
      { key: 'child:view', label: '查看幼儿档案' },
      { key: 'child:edit', label: '编辑幼儿档案' },
      { key: 'child:export', label: '导出幼儿档案' },
      { key: 'teacher:view', label: '查看教师档案' },
      { key: 'teacher:edit', label: '编辑教师档案' },
    ],
  },
  {
    category: '照护健康',
    categoryIcon: Heart,
    items: [
      { key: 'care:view', label: '查看照护记录' },
      { key: 'care:edit', label: '录入照护记录' },
      { key: 'health:view', label: '查看健康数据' },
      { key: 'health:edit', label: '录入健康数据' },
    ],
  },
  {
    category: '家园沟通',
    categoryIcon: Megaphone,
    items: [
      { key: 'announce:view', label: '查看公告' },
      { key: 'announce:publish', label: '发布公告' },
      { key: 'leave:view', label: '查看请假' },
      { key: 'leave:approve', label: '审批请假' },
    ],
  },
  {
    category: '统计报表',
    categoryIcon: BarChart3,
    items: [
      { key: 'report:view', label: '查看报表' },
      { key: 'report:export', label: '导出报表' },
    ],
  },
  {
    category: '系统管理',
    categoryIcon: Settings,
    items: [
      { key: 'role:view', label: '查看角色权限' },
      { key: 'role:manage', label: '管理角色权限' },
      { key: 'user:manage', label: '管理系统账号' },
      { key: 'system:config', label: '系统配置' },
    ],
  },
]

const initialRoles: Role[] = [
  {
    id: 'r1',
    name: '总园长',
    description: '园区最高管理员，拥有全部权限',
    color: 'from-primary-400 to-primary-600',
    userCount: 2,
    permissions: roleCategories.flatMap(c => c.items.map(i => i.key)),
  },
  {
    id: 'r2',
    name: '分园园长',
    description: '分园管理员，管理本分园运营',
    color: 'from-blue-400 to-blue-600',
    userCount: 2,
    permissions: [
      'org:view', 'org:edit', 'class:manage', 'teacher:assign',
      'child:view', 'child:edit', 'child:export', 'teacher:view', 'teacher:edit',
      'care:view', 'health:view',
      'announce:view', 'announce:publish', 'leave:view', 'leave:approve',
      'report:view', 'report:export',
      'role:view',
    ],
  },
  {
    id: 'r3',
    name: '教研主任',
    description: '负责教学教研、教师管理',
    color: 'from-purple-400 to-violet-600',
    userCount: 1,
    permissions: [
      'org:view', 'class:manage', 'teacher:assign',
      'child:view', 'teacher:view', 'teacher:edit',
      'care:view', 'health:view',
      'announce:view', 'announce:publish',
      'report:view',
    ],
  },
  {
    id: 'r4',
    name: '保健医',
    description: '负责健康管理与卫生保健',
    color: 'from-rose-400 to-pink-600',
    userCount: 2,
    permissions: [
      'org:view',
      'child:view', 'child:edit', 'teacher:view',
      'care:view', 'care:edit', 'health:view', 'health:edit',
      'announce:view', 'leave:view', 'leave:approve',
      'report:view',
    ],
  },
  {
    id: 'r5',
    name: '主班老师',
    description: '班级主要负责人，管理本班事务',
    color: 'from-warm-400 to-amber-500',
    userCount: 8,
    permissions: [
      'org:view',
      'child:view', 'child:edit',
      'care:view', 'care:edit', 'health:view', 'health:edit',
      'announce:view', 'leave:view',
      'report:view',
    ],
  },
  {
    id: 'r6',
    name: '配班老师',
    description: '协助主班老师开展工作',
    color: 'from-teal-400 to-cyan-500',
    userCount: 10,
    permissions: [
      'org:view',
      'child:view',
      'care:view', 'care:edit', 'health:view',
      'announce:view',
    ],
  },
]

const roleUsers: RoleUser[] = [
  { id: 'u1', name: '王园长', avatarColor: 'from-primary-300 to-primary-500', position: '总园长', roleId: 'r1', lastActive: '刚刚' },
  { id: 'u2', name: '郑助理', avatarColor: 'from-violet-300 to-violet-500', position: '园长助理', roleId: 'r1', lastActive: '10分钟前' },
  { id: 'u3', name: '赵园长', avatarColor: 'from-blue-300 to-blue-500', position: '海淀分园园长', roleId: 'r2', lastActive: '30分钟前' },
  { id: 'u4', name: '钱主任', avatarColor: 'from-purple-300 to-purple-500', position: '教研主任', roleId: 'r3', lastActive: '1小时前' },
  { id: 'u5', name: '孙医生', avatarColor: 'from-rose-300 to-rose-500', position: '保健医', roleId: 'r4', lastActive: '2小时前' },
  { id: 'u6', name: '李雯雯', avatarColor: 'from-primary-300 to-primary-500', position: '主班老师', roleId: 'r5', lastActive: '刚刚' },
  { id: 'u7', name: '陈志远', avatarColor: 'from-blue-300 to-blue-500', position: '主班老师', roleId: 'r5', lastActive: '15分钟前' },
  { id: 'u8', name: '赵雅琴', avatarColor: 'from-rose-300 to-rose-500', position: '主班老师', roleId: 'r5', lastActive: '45分钟前' },
  { id: 'u9', name: '张晓琳', avatarColor: 'from-pink-300 to-pink-500', position: '配班老师', roleId: 'r6', lastActive: '20分钟前' },
  { id: 'u10', name: '刘思雨', avatarColor: 'from-purple-300 to-purple-500', position: '配班老师', roleId: 'r6', lastActive: '35分钟前' },
]

function Permissions() {
  const [roles, setRoles] = useState(initialRoles)
  const [selectedRole, setSelectedRole] = useState<Role>(initialRoles[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddRole, setShowAddRole] = useState(false)
  const [newRoleName, setNewRoleName] = useState('')
  const [newRoleDesc, setNewRoleDesc] = useState('')
  const [expandedCategories, setExpandedCategories] = useState<string[]>(roleCategories.map(c => c.category))
  const [editingUser, setEditingUser] = useState<RoleUser | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const hasPermission = (key: string) => selectedRole.permissions.includes(key)

  const togglePermission = (key: string) => {
    setSelectedRole(prev => ({
      ...prev,
      permissions: prev.permissions.includes(key)
        ? prev.permissions.filter(p => p !== key)
        : [...prev.permissions, key],
    }))
  }

  const toggleCategory = (name: string) => {
    setExpandedCategories(prev =>
      prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name]
    )
  }

  const filteredUsers = roleUsers.filter(u =>
    (u.roleId === selectedRole.id || selectedRole.id === 'all') &&
    (u.name.includes(searchTerm) || u.position.includes(searchTerm))
  )

  const handleAddRole = () => {
    if (!newRoleName) return
    const newRole: Role = {
      id: `r${Date.now()}`,
      name: newRoleName,
      description: newRoleDesc || '自定义角色',
      color: 'from-gray-400 to-gray-600',
      userCount: 0,
      permissions: [],
    }
    setRoles(prev => [...prev, newRole])
    setSelectedRole(newRole)
    setShowAddRole(false)
    setNewRoleName('')
    setNewRoleDesc('')
    setToast(`角色「${newRoleName}」已创建`)
    setTimeout(() => setToast(null), 2500)
  }

  const saveRolePermissions = () => {
    setRoles(prev => prev.map(r => r.id === selectedRole.id ? selectedRole : r))
    setToast(`角色「${selectedRole.name}」权限已更新`)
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
          <h1 className="text-3xl font-bold text-gray-800 mb-1">权限配置</h1>
          <p className="text-gray-500">管理系统角色、分配功能权限、配置用户访问级别</p>
        </div>
        <button
          onClick={() => setShowAddRole(true)}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft hover:shadow-lg transition-all flex items-center gap-2 text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          新增角色
        </button>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: '角色总数', value: roles.length, icon: Shield, color: 'from-primary-400 to-primary-600' },
          { label: '用户总数', value: roleUsers.length, icon: Users, color: 'from-blue-400 to-blue-600' },
          { label: '权限项', value: roleCategories.reduce((s, c) => s + c.items.length, 0), icon: Lock, color: 'from-warm-400 to-amber-500' },
          { label: '今日活跃', value: 18, icon: Check, color: 'from-teal-400 to-cyan-500' },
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3"
        >
          <div className="glass-card p-4 sticky top-24">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2 px-2">
              <Shield className="w-5 h-5 text-primary-500" />
              角色列表
            </h3>
            <div className="space-y-1">
              {roles.map((role, idx) => {
                const active = selectedRole.id === role.id
                const RoleIcon = role.id === 'r1' ? Crown : Shield
                return (
                  <motion.div
                    key={role.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    whileHover={{ x: 4 }}
                    onClick={() => setSelectedRole(role)}
                    className={`p-3 rounded-xl cursor-pointer transition-all relative ${
                      active ? 'bg-primary-50 ring-2 ring-primary-300' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                        <RoleIcon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <h4 className={`font-semibold text-sm truncate ${active ? 'text-primary-700' : 'text-gray-800'}`}>
                            {role.name}
                          </h4>
                          <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
                            active ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {role.userCount}人
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{role.description}</p>
                      </div>
                    </div>
                    {active && (
                      <motion.div
                        layoutId="activeRole"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-gradient-to-b from-primary-400 to-primary-600"
                      />
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-9 space-y-6"
        >
          <div className="glass-card p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6 pb-6 border-b border-gray-50">
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedRole.color} flex items-center justify-center shadow-soft flex-shrink-0`}>
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-2xl font-bold text-gray-800">{selectedRole.name}</h2>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700">
                      {selectedRole.userCount} 名用户
                    </span>
                  </div>
                  <p className="text-gray-500">{selectedRole.description}</p>
                  <p className="text-sm text-gray-400 mt-2 flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      已分配 {selectedRole.permissions.length} 项权限
                    </span>
                    <span className="flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {roleCategories.reduce((s, c) => s + c.items.length, 0) - selectedRole.permissions.length} 项未授权
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={saveRolePermissions}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft hover:shadow-lg transition-all flex items-center gap-2 text-sm font-medium"
                >
                  <Check className="w-4 h-4" />
                  保存权限
                </button>
                <button className="p-2.5 rounded-xl hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
                  <Edit2 className="w-4.5 h-4.5" />
                </button>
                <button className="p-2.5 rounded-xl hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-colors">
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {roleCategories.map((cat, ci) => {
                const Icon = cat.categoryIcon
                const expanded = expandedCategories.includes(cat.category)
                const totalPerms = cat.items.length
                const grantedPerms = cat.items.filter(i => selectedRole.permissions.includes(i.key)).length
                const allGranted = totalPerms === grantedPerms
                return (
                  <motion.div
                    key={cat.category}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: ci * 0.04 }}
                    className="rounded-2xl border border-gray-100 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleCategory(cat.category)}
                      className="w-full p-4 flex items-center justify-between bg-gray-50/50 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${
                          allGranted ? 'bg-primary-100' : grantedPerms > 0 ? 'bg-warm-100' : 'bg-gray-100'
                        } flex items-center justify-center`}>
                          <Icon className={`w-5 h-5 ${
                            allGranted ? 'text-primary-600' : grantedPerms > 0 ? 'text-warm-600' : 'text-gray-500'
                          }`} />
                        </div>
                        <div className="text-left">
                          <h4 className={`font-semibold ${allGranted ? 'text-primary-700' : 'text-gray-800'}`}>
                            {cat.category}
                          </h4>
                          <p className="text-xs text-gray-500">
                            已授权 {grantedPerms}/{totalPerms} 项
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-28 h-2 bg-gray-100 rounded-full overflow-hidden hidden sm:block">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(grantedPerms / totalPerms) * 100}%` }}
                            transition={{ duration: 0.6, delay: 0.3 + ci * 0.05, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              allGranted ? 'bg-gradient-to-r from-primary-400 to-primary-500' :
                              grantedPerms > 0 ? 'bg-gradient-to-r from-warm-400 to-warm-500' :
                              'bg-gray-200'
                            }`}
                          />
                        </div>
                        <motion.div animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </motion.div>
                      </div>
                    </button>
                    <AnimatePresence>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {cat.items.map(item => {
                              const active = hasPermission(item.key)
                              return (
                                <motion.label
                                  key={item.key}
                                  whileHover={{ x: 4 }}
                                  onClick={() => togglePermission(item.key)}
                                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                                    active ? 'bg-primary-50 ring-1 ring-primary-200' : 'hover:bg-gray-50'
                                  }`}
                                >
                                  <div className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all flex-shrink-0 ${
                                    active ? 'bg-primary-500 shadow-sm' : 'bg-white border-2 border-gray-200'
                                  }`}>
                                    {active && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                                  </div>
                                  <span className={`text-sm font-medium ${active ? 'text-primary-700' : 'text-gray-700'}`}>
                                    {item.label}
                                  </span>
                                </motion.label>
                              )
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-gray-800">角色用户</h3>
                <p className="text-sm text-gray-500">拥有「{selectedRole.name}」角色的用户列表</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索用户..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 rounded-xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all w-48"
                  />
                </div>
                <button className="px-4 py-2 rounded-xl text-sm font-medium bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors flex items-center gap-1.5">
                  <Plus className="w-4 h-4" />
                  添加用户
                </button>
              </div>
            </div>
            <div className="overflow-x-auto -mx-6 px-6">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    {['用户', '职位', '角色', '最近活跃', '操作'].map(h => (
                      <th key={h} className="pb-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredUsers.map((user, idx) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className="hover:bg-primary-50/30 transition-colors"
                    >
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${user.avatarColor} flex items-center justify-center text-white font-bold shadow-sm`}>
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{user.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 pr-4 text-sm text-gray-600">{user.position}</td>
                      <td className="py-4 pr-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${selectedRole.color} text-white shadow-sm`}>
                          {selectedRole.name}
                        </span>
                      </td>
                      <td className="py-4 pr-4 text-sm text-gray-500 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        {user.lastActive}
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setEditingUser(user)}
                            className="p-1.5 rounded-lg hover:bg-primary-100 text-gray-500 hover:text-primary-600 transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-gray-400">
                        暂无匹配用户
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showAddRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowAddRole(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">新增角色</h3>
                    <p className="text-sm text-gray-500">创建新的系统角色</p>
                  </div>
                </div>
                <button onClick={() => setShowAddRole(false)} className="p-2 rounded-xl hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">角色名称 *</label>
                  <input
                    type="text"
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                    placeholder="如：招生主管"
                    className="input-soft py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">角色描述</label>
                  <textarea
                    rows={3}
                    value={newRoleDesc}
                    onChange={(e) => setNewRoleDesc(e.target.value)}
                    placeholder="简单描述该角色的职责范围"
                    className="input-soft py-2.5 resize-none"
                  />
                </div>
                <div className="p-4 rounded-2xl bg-warm-50/60 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-warm-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-warm-800">提示</p>
                    <p className="text-warm-700 mt-0.5">创建角色后需要在权限配置中为该角色分配具体的功能权限。</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAddRole(false)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleAddRole}
                  className="flex-1 py-3 rounded-2xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg transition-all"
                >
                  创建角色
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editingUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setEditingUser(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-gray-800">调整用户角色</h3>
                <button onClick={() => setEditingUser(null)} className="p-2 rounded-xl hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50/60 mb-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${editingUser.avatarColor} flex items-center justify-center text-white font-bold shadow-sm`}>
                  {editingUser.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{editingUser.name}</p>
                  <p className="text-sm text-gray-500">{editingUser.position}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">分配角色</label>
                <select
                  defaultValue={editingUser.roleId}
                  className="input-soft py-2.5"
                >
                  {roles.map(r => (
                    <option key={r.id} value={r.id}>{r.name}（{r.userCount}人）</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setEditingUser(null)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    setEditingUser(null)
                    setToast('用户角色已更新')
                    setTimeout(() => setToast(null), 2500)
                  }}
                  className="flex-1 py-3 rounded-2xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg transition-all"
                >
                  确认调整
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Permissions

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Plus,
  Filter,
  Download,
  Edit2,
  X,
  Check,
  ChevronDown,
  Baby,
  Calendar,
  MapPin,
  Phone,
  Heart,
  Pill,
  AlertTriangle,
  Users,
  Shield,
  FileText,
  Grid3X3,
  List,
} from 'lucide-react'

interface Child {
  id: string
  name: string
  gender: '男' | '女'
  birthday: string
  age: string
  className: string
  avatarColor: string
  enrollmentDate: string
  guardians: { name: string; relation: string; phone: string }[]
  allergies: string[]
  medications: { name: string; dosage: string; time: string }[]
  emergencyContacts: { name: string; relation: string; phone: string }[]
  healthNotes: string
  status: '在园' | '请假' | '休学'
  bloodType: string
  height: string
  weight: string
}

const mockChildren: Child[] = [
  {
    id: '1', name: '张小明', gender: '男', birthday: '2021-05-15', age: '3岁1个月',
    className: '向日葵小班', avatarColor: 'from-primary-300 to-primary-500',
    enrollmentDate: '2023-09-01', status: '在园', bloodType: 'A型', height: '98cm', weight: '15.5kg',
    guardians: [
      { name: '张伟', relation: '父亲', phone: '138****6688' },
      { name: '李娜', relation: '母亲', phone: '139****8899' },
    ],
    allergies: ['花生', '海鲜'],
    medications: [{ name: '维生素D', dosage: '1粒', time: '早餐后' }],
    emergencyContacts: [{ name: '张奶奶', relation: '祖母', phone: '136****1122' }],
    healthNotes: '过敏体质，需注意饮食。运动能力良好，社交表现优秀。',
  },
  {
    id: '2', name: '王小红', gender: '女', birthday: '2021-08-20', age: '2岁10个月',
    className: '向日葵小班', avatarColor: 'from-pink-300 to-pink-500',
    enrollmentDate: '2023-09-01', status: '在园', bloodType: 'B型', height: '95cm', weight: '14.2kg',
    guardians: [{ name: '王强', relation: '父亲', phone: '137****3344' }],
    allergies: [],
    medications: [],
    emergencyContacts: [{ name: '王外婆', relation: '外祖母', phone: '135****5566' }],
    healthNotes: '性格开朗，语言表达能力强。饮食正常，无特殊注意事项。',
  },
  {
    id: '3', name: '李小华', gender: '男', birthday: '2020-12-10', age: '4岁6个月',
    className: '向日葵中班', avatarColor: 'from-blue-300 to-blue-500',
    enrollmentDate: '2022-09-01', status: '请假', bloodType: 'O型', height: '108cm', weight: '18kg',
    guardians: [
      { name: '李军', relation: '父亲', phone: '133****7788' },
      { name: '赵敏', relation: '母亲', phone: '134****9900' },
    ],
    allergies: ['牛奶'],
    medications: [{ name: '益生菌', dosage: '1袋', time: '睡前' }],
    emergencyContacts: [{ name: '李爷爷', relation: '祖父', phone: '132****3344' }],
    healthNotes: '乳糖不耐受，饮用特殊配方奶。注意力集中，喜欢画画。',
  },
  {
    id: '4', name: '陈小丽', gender: '女', birthday: '2020-06-18', age: '5岁',
    className: '向日葵大班', avatarColor: 'from-purple-300 to-purple-500',
    enrollmentDate: '2022-03-01', status: '在园', bloodType: 'AB型', height: '112cm', weight: '19kg',
    guardians: [{ name: '陈浩', relation: '父亲', phone: '131****5566' }],
    allergies: ['芒果'],
    medications: [],
    emergencyContacts: [{ name: '陈姑姑', relation: '姑姑', phone: '130****7788' }],
    healthNotes: '学习能力强，记忆力好。舞蹈兴趣班学员。',
  },
  {
    id: '5', name: '刘小强', gender: '男', birthday: '2021-02-28', age: '3岁4个月',
    className: '向日葵小班', avatarColor: 'from-warm-300 to-warm-500',
    enrollmentDate: '2023-09-01', status: '在园', bloodType: 'A型', height: '100cm', weight: '16kg',
    guardians: [{ name: '刘洋', relation: '父亲', phone: '158****1122' }],
    allergies: [],
    medications: [{ name: '钙片', dosage: '1片', time: '午餐后' }],
    emergencyContacts: [{ name: '刘奶奶', relation: '祖母', phone: '159****3344' }],
    healthNotes: '性格活泼，运动能力出众。午入睡质量好。',
  },
  {
    id: '6', name: '赵小芳', gender: '女', birthday: '2019-11-05', age: '5岁7个月',
    className: '向日葵大班', avatarColor: 'from-emerald-300 to-emerald-500',
    enrollmentDate: '2021-09-01', status: '在园', bloodType: 'B型', height: '115cm', weight: '20kg',
    guardians: [{ name: '赵磊', relation: '父亲', phone: '186****2233' }],
    allergies: ['鸡蛋'],
    medications: [],
    emergencyContacts: [{ name: '赵阿姨', relation: '姨母', phone: '187****4455' }],
    healthNotes: '鸡蛋过敏。阅读能力超群，识字量大。即将升入小学。',
  },
  {
    id: '7', name: '孙小伟', gender: '男', birthday: '2022-01-12', age: '2岁5个月',
    className: '小嫩芽托班', avatarColor: 'from-teal-300 to-teal-500',
    enrollmentDate: '2024-02-01', status: '在园', bloodType: 'O型', height: '88cm', weight: '12.5kg',
    guardians: [
      { name: '孙明', relation: '父亲', phone: '151****6677' },
      { name: '周丽', relation: '母亲', phone: '152****8899' },
    ],
    allergies: [],
    medications: [],
    emergencyContacts: [{ name: '孙外婆', relation: '外祖母', phone: '153****1122' }],
    healthNotes: '新入园，适应期。分离焦虑较明显，需更多关注。',
  },
  {
    id: '8', name: '周小娟', gender: '女', birthday: '2022-03-20', age: '2岁3个月',
    className: '小嫩芽托班', avatarColor: 'from-rose-300 to-rose-500',
    enrollmentDate: '2024-02-01', status: '请假', bloodType: 'A型', height: '85cm', weight: '11.8kg',
    guardians: [{ name: '周涛', relation: '父亲', phone: '188****3344' }],
    allergies: ['坚果', '巧克力'],
    medications: [{ name: '止咳糖浆', dosage: '5ml', time: '睡前' }],
    emergencyContacts: [{ name: '周奶奶', relation: '祖母', phone: '189****5566' }],
    healthNotes: '严重过敏体质，严禁接触坚果。目前感冒中，需注意观察。',
  },
  {
    id: '9', name: '吴小军', gender: '男', birthday: '2020-09-08', age: '4岁9个月',
    className: '向日葵中班', avatarColor: 'from-amber-300 to-amber-500',
    enrollmentDate: '2022-09-01', status: '在园', bloodType: 'AB型', height: '110cm', weight: '18.5kg',
    guardians: [{ name: '吴刚', relation: '父亲', phone: '176****7788' }],
    allergies: [],
    medications: [],
    emergencyContacts: [{ name: '吴叔叔', relation: '叔父', phone: '177****9900' }],
    healthNotes: '动手能力强，喜欢建构游戏。数学启蒙表现优秀。',
  },
  {
    id: '10', name: '郑小燕', gender: '女', birthday: '2021-07-14', age: '2岁11个月',
    className: '向日葵小班', avatarColor: 'from-violet-300 to-violet-500',
    enrollmentDate: '2023-09-01', status: '休学', bloodType: 'O型', height: '96cm', weight: '14kg',
    guardians: [{ name: '郑华', relation: '父亲', phone: '166****1122' }],
    allergies: ['海鲜'],
    medications: [],
    emergencyContacts: [{ name: '郑爷爷', relation: '祖父', phone: '167****3344' }],
    healthNotes: '随父母移居外地，暂时休学一学期。',
  },
  {
    id: '11', name: '冯小龙', gender: '男', birthday: '2020-04-22', age: '5岁2个月',
    className: '向日葵大班', avatarColor: 'from-lime-300 to-lime-500',
    enrollmentDate: '2022-03-01', status: '在园', bloodType: 'B型', height: '113cm', weight: '19.5kg',
    guardians: [{ name: '冯强', relation: '父亲', phone: '198****5566' }],
    allergies: [],
    medications: [{ name: '维生素C', dosage: '1片', time: '午餐后' }],
    emergencyContacts: [{ name: '冯舅舅', relation: '舅舅', phone: '199****7788' }],
    healthNotes: '体育特长，平衡感极佳。性格稍内向。',
  },
  {
    id: '12', name: '许小凤', gender: '女', birthday: '2022-05-30', age: '2岁1个月',
    className: '萌芽亲子班', avatarColor: 'from-fuchsia-300 to-fuchsia-500',
    enrollmentDate: '2024-03-01', status: '在园', bloodType: 'A型', height: '82cm', weight: '11kg',
    guardians: [
      { name: '许磊', relation: '父亲', phone: '155****3344' },
      { name: '林梅', relation: '母亲', phone: '156****5566' },
    ],
    allergies: ['猕猴桃'],
    medications: [],
    emergencyContacts: [{ name: '许阿姨', relation: '阿姨', phone: '157****7788' }],
    healthNotes: '亲子班学员，适应良好。母亲陪同上课。',
  },
]

const classOptions = ['全部班级', '向日葵小班', '向日葵中班', '向日葵大班', '小嫩芽托班', '萌芽亲子班']
const genderOptions = ['全部性别', '男', '女']

const tabItems = [
  { key: 'guardian', label: '监护关系', icon: Users },
  { key: 'allergy', label: '过敏原', icon: AlertTriangle },
  { key: 'medication', label: '用药信息', icon: Pill },
  { key: 'emergency', label: '紧急联系人', icon: Shield },
]

function ChildArchives() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedClass, setSelectedClass] = useState('全部班级')
  const [selectedGender, setSelectedGender] = useState('全部性别')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [editingChild, setEditingChild] = useState<Child | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [activeTab, setActiveTab] = useState('guardian')
  const [formData, setFormData] = useState<Partial<Child>>({})

  const filteredChildren = useMemo(() => {
    return mockChildren.filter(c => {
      const matchSearch = c.name.includes(searchTerm) || c.guardians.some(g => g.name.includes(searchTerm))
      const matchClass = selectedClass === '全部班级' || c.className === selectedClass
      const matchGender = selectedGender === '全部性别' || c.gender === selectedGender
      return matchSearch && matchClass && matchGender
    })
  }, [searchTerm, selectedClass, selectedGender])

  const stats = {
    total: mockChildren.length,
    active: mockChildren.filter(c => c.status === '在园').length,
    boys: mockChildren.filter(c => c.gender === '男').length,
    girls: mockChildren.filter(c => c.gender === '女').length,
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row gap-6 items-start justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-1">婴幼儿档案</h1>
          <p className="text-gray-500">管理全部婴幼儿的个人信息、健康档案与监护资料</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-2xl bg-white border-2 border-gray-100 text-gray-600 hover:border-primary-200 hover:text-primary-600 transition-all flex items-center gap-2 text-sm font-medium">
            <Download className="w-4 h-4" />
            导出Excel
          </button>
          <button
            onClick={() => {
              setFormData({ gender: '男', status: '在园', avatarColor: 'from-primary-300 to-primary-500' })
              setShowAddModal(true)
            }}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft hover:shadow-lg transition-all flex items-center gap-2 text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            新增档案
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: '档案总数', value: stats.total, icon: Baby, color: 'from-primary-400 to-primary-600', bg: 'bg-primary-50' },
          { label: '在园幼儿', value: stats.active, icon: Check, color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50' },
          { label: '男宝宝', value: stats.boys, icon: Users, color: 'from-warm-400 to-warm-600', bg: 'bg-warm-50' },
          { label: '女宝宝', value: stats.girls, icon: Heart, color: 'from-pink-400 to-pink-600', bg: 'bg-pink-50' },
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
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer"
              >
                {classOptions.map(opt => <option key={opt}>{opt}</option>)}
              </select>
              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer"
              >
                {genderOptions.map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
            <div className="flex items-center p-1 rounded-2xl bg-gray-100">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-400'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-xl transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-400'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredChildren.map((child, idx) => (
            <motion.div
              key={child.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              className="glass-card overflow-hidden card-hover cursor-pointer group"
              onClick={() => {
                setEditingChild(child)
                setActiveTab('guardian')
              }}
            >
              <div className={`h-24 bg-gradient-to-br ${child.avatarColor} relative`}>
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-4 left-4 w-16 h-16 rounded-full bg-white/30" />
                  <div className="absolute bottom-2 right-6 w-10 h-10 rounded-full bg-white/30" />
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${child.avatarColor} border-4 border-white shadow-soft flex items-center justify-center text-white text-2xl font-bold`}>
                    {child.name.charAt(0)}
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md ${
                    child.status === '在园' ? 'bg-white/90 text-primary-700' :
                    child.status === '请假' ? 'bg-warm-200/90 text-warm-800' :
                    'bg-gray-200/90 text-gray-700'
                  }`}>
                    {child.status}
                  </span>
                </div>
              </div>
              <div className="pt-10 pb-5 px-5">
                <div className="text-center mb-3">
                  <h3 className="font-bold text-lg text-gray-800">{child.name}</h3>
                  <p className="text-xs text-gray-500">{child.className} · {child.gender} · {child.age}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      出生日期
                    </span>
                    <span className="font-medium text-gray-700">{child.birthday}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      血型/身高
                    </span>
                    <span className="font-medium text-gray-700">{child.bloodType} / {child.height}</span>
                  </div>
                </div>
                {child.allergies.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-50">
                    <div className="flex flex-wrap gap-1.5">
                      {child.allergies.map(a => (
                        <span key={a} className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-xs font-medium flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {a}过敏
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-4 pt-3 border-t border-gray-50 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setEditingChild(child)
                      setActiveTab('guardian')
                    }}
                    className="w-full py-2 rounded-xl text-sm font-medium bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    查看/编辑档案
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/80">
                <tr>
                  {['孩子信息', '班级', '出生日期', '性别', '监护人', '过敏原', '状态', '操作'].map(h => (
                    <th key={h} className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredChildren.map((child, idx) => (
                  <motion.tr
                    key={child.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className="hover:bg-primary-50/40 transition-colors cursor-pointer"
                    onClick={() => {
                      setEditingChild(child)
                      setActiveTab('guardian')
                    }}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${child.avatarColor} flex items-center justify-center text-white font-bold shadow-sm`}>
                          {child.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{child.name}</p>
                          <p className="text-xs text-gray-500">{child.age}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700">{child.className}</td>
                    <td className="px-5 py-4 text-sm text-gray-700">{child.birthday}</td>
                    <td className="px-5 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        child.gender === '男' ? 'bg-blue-50 text-blue-600' : 'bg-pink-50 text-pink-600'
                      }`}>{child.gender}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700">
                      {child.guardians[0]?.name} <span className="text-gray-400">({child.guardians[0]?.relation})</span>
                    </td>
                    <td className="px-5 py-4">
                      {child.allergies.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {child.allergies.slice(0, 2).map(a => (
                            <span key={a} className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-xs font-medium">
                              {a}
                            </span>
                          ))}
                          {child.allergies.length > 2 && <span className="text-xs text-gray-400">+{child.allergies.length - 2}</span>}
                        </div>
                      ) : <span className="text-gray-400 text-sm">无</span>}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        child.status === '在园' ? 'bg-primary-50 text-primary-700' :
                        child.status === '请假' ? 'bg-warm-100 text-warm-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {child.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setEditingChild(child)
                            setActiveTab('guardian')
                          }}
                          className="p-1.5 rounded-lg hover:bg-primary-100 text-primary-600 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {(editingChild || showAddModal) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => {
              setEditingChild(null)
              setShowAddModal(false)
              setFormData({})
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-gray-50 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${editingChild?.avatarColor || formData.avatarColor || 'from-primary-400 to-primary-600'} flex items-center justify-center text-white text-2xl font-bold shadow-soft`}>
                    {(editingChild || formData)?.name?.charAt(0) || '新'}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {editingChild ? `编辑档案 · ${editingChild.name}` : '新增婴幼儿档案'}
                    </h3>
                    <p className="text-sm text-gray-500">请完整填写各项信息</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setEditingChild(null)
                    setShowAddModal(false)
                    setFormData({})
                  }}
                  className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="flex border-b border-gray-50 px-6 flex-shrink-0">
                {tabItems.map(tab => {
                  const Icon = tab.icon
                  const active = activeTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`relative px-5 py-4 flex items-center gap-2 text-sm font-medium transition-colors ${
                        active ? 'text-primary-600' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                      {active && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-primary-400 to-primary-500 rounded-full"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 'guardian' && (
                      <div className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">姓名 *</label>
                            <input
                              type="text"
                              defaultValue={editingChild?.name}
                              placeholder="请输入孩子姓名"
                              className="input-soft py-2.5"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">性别 *</label>
                            <select defaultValue={editingChild?.gender} className="input-soft py-2.5">
                              <option value="男">男</option>
                              <option value="女">女</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">出生日期 *</label>
                            <input
                              type="date"
                              defaultValue={editingChild?.birthday}
                              className="input-soft py-2.5"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">所在班级 *</label>
                            <select defaultValue={editingChild?.className} className="input-soft py-2.5">
                              {classOptions.filter(c => c !== '全部班级').map(c => <option key={c}>{c}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">血型</label>
                            <select defaultValue={editingChild?.bloodType} className="input-soft py-2.5">
                              <option>A型</option><option>B型</option><option>AB型</option><option>O型</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">入园时间</label>
                            <input type="date" defaultValue={editingChild?.enrollmentDate} className="input-soft py-2.5" />
                          </div>
                        </div>
                        <div className="pt-4 border-t border-gray-50">
                          <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                            <Users className="w-4 h-4 text-primary-500" />
                            监护人信息
                          </label>
                          <div className="space-y-3">
                            {(editingChild?.guardians || [{ name: '', relation: '父亲', phone: '' }]).map((g, i) => (
                              <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-2xl bg-gray-50/60">
                                <div>
                                  <label className="block text-xs text-gray-500 mb-1.5">监护人{i + 1}姓名</label>
                                  <input type="text" defaultValue={g.name} placeholder="姓名" className="input-soft py-2 text-sm bg-white" />
                                </div>
                                <div>
                                  <label className="block text-xs text-gray-500 mb-1.5">关系</label>
                                  <select defaultValue={g.relation} className="input-soft py-2 text-sm bg-white">
                                    <option>父亲</option><option>母亲</option><option>祖父</option>
                                    <option>祖母</option><option>外祖父</option><option>外祖母</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-xs text-gray-500 mb-1.5">联系电话</label>
                                  <input type="text" defaultValue={g.phone} placeholder="138****8888" className="input-soft py-2 text-sm bg-white" />
                                </div>
                              </div>
                            ))}
                            <button className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                              <Plus className="w-4 h-4" />
                              添加监护人
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'allergy' && (
                      <div className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">身高 (cm)</label>
                            <input type="text" defaultValue={editingChild?.height} className="input-soft py-2.5" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">体重 (kg)</label>
                            <input type="text" defaultValue={editingChild?.weight} className="input-soft py-2.5" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-rose-500" />
                            过敏原信息
                          </label>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {(editingChild?.allergies || []).map(a => (
                              <span key={a} className="px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 text-sm font-medium flex items-center gap-1.5">
                                {a}
                                <X className="w-3.5 h-3.5 cursor-pointer hover:bg-rose-200 rounded-full p-0.5" />
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {['花生', '海鲜', '牛奶', '鸡蛋', '坚果', '芒果', '猕猴桃', '巧克力'].map(a => (
                              <label key={a} className={`px-3 py-1.5 rounded-full text-sm cursor-pointer transition-all ${
                                (editingChild?.allergies || []).includes(a)
                                  ? 'bg-rose-100 text-rose-700 ring-2 ring-rose-300'
                                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                              }`}>
                                <input type="checkbox" className="hidden" defaultChecked={(editingChild?.allergies || []).includes(a)} />
                                {a}
                              </label>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                            <Heart className="w-4 h-4 text-primary-500" />
                            健康备注
                          </label>
                          <textarea
                            defaultValue={editingChild?.healthNotes}
                            rows={4}
                            placeholder="请填写孩子的特殊体质、病史、性格特点等..."
                            className="input-soft py-2.5 resize-none"
                          />
                        </div>
                      </div>
                    )}

                    {activeTab === 'medication' && (
                      <div className="space-y-5">
                        <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                          <Pill className="w-4 h-4 text-warm-500" />
                          常用药品/保健用品
                        </label>
                        <div className="space-y-3">
                          {(editingChild?.medications || [{ name: '', dosage: '', time: '' }]).map((m, i) => (
                            <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-2xl bg-warm-50/60">
                              <div>
                                <label className="block text-xs text-gray-500 mb-1.5">药品名称</label>
                                <input type="text" defaultValue={m.name} placeholder="如：维生素D" className="input-soft py-2 text-sm bg-white" />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-500 mb-1.5">服用剂量</label>
                                <input type="text" defaultValue={m.dosage} placeholder="如：1粒" className="input-soft py-2 text-sm bg-white" />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-500 mb-1.5">服用时间</label>
                                <select defaultValue={m.time} className="input-soft py-2 text-sm bg-white">
                                  <option>早餐后</option><option>午餐后</option><option>晚餐后</option><option>睡前</option>
                                </select>
                              </div>
                            </div>
                          ))}
                        </div>
                        <button className="text-sm text-warm-600 hover:text-warm-700 font-medium flex items-center gap-1">
                          <Plus className="w-4 h-4" />
                          添加药品
                        </button>
                      </div>
                    )}

                    {activeTab === 'emergency' && (
                      <div className="space-y-5">
                        <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                          <Shield className="w-4 h-4 text-purple-500" />
                          紧急联系人
                        </label>
                        <div className="space-y-3">
                          {(editingChild?.emergencyContacts || [{ name: '', relation: '', phone: '' }]).map((c, i) => (
                            <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-2xl bg-purple-50/60">
                              <div>
                                <label className="block text-xs text-gray-500 mb-1.5">联系人姓名</label>
                                <input type="text" defaultValue={c.name} placeholder="姓名" className="input-soft py-2 text-sm bg-white" />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-500 mb-1.5">与孩子关系</label>
                                <input type="text" defaultValue={c.relation} placeholder="如：祖母" className="input-soft py-2 text-sm bg-white" />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-500 mb-1.5">紧急联系电话</label>
                                <input type="text" defaultValue={c.phone} placeholder="138****8888" className="input-soft py-2 text-sm bg-white" />
                              </div>
                            </div>
                          ))}
                        </div>
                        <button className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1">
                          <Plus className="w-4 h-4" />
                          添加紧急联系人
                        </button>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="p-6 border-t border-gray-50 flex items-center justify-between flex-shrink-0 bg-gray-50/40">
                <p className="text-xs text-gray-400 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  档案信息将同步至相关教师与家长端
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setEditingChild(null)
                      setShowAddModal(false)
                      setFormData({})
                    }}
                    className="px-5 py-2.5 rounded-xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => {
                      setEditingChild(null)
                      setShowAddModal(false)
                      setFormData({})
                    }}
                    className="px-5 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-primary-500 to-primary-400 shadow-soft hover:shadow-lg transition-all"
                  >
                    {editingChild ? '保存修改' : '创建档案'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ChildArchives

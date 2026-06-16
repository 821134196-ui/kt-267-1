import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users,
  Search,
  Filter,
  User,
  ChevronRight,
  AlertCircle,
  Heart,
  Phone,
  X,
  FileText,
  Pill,
  Baby,
  CalendarDays,
  Sparkles,
  Check,
} from 'lucide-react'

interface ChildProfile {
  id: string
  name: string
  gender: '男' | '女'
  age: number
  birthday: string
  avatar: string
  avatarBg: string
  allergens: string[]
  medications: { drug: string; note: string }[]
  guardians: { relation: string; name: string; phone: string }[]
  className: string
  enrollmentDate: string
  emergencyContact: { name: string; phone: string; relation: string }
  notes: string
}

const children: ChildProfile[] = [
  {
    id: '1', name: '陈小明', gender: '男', age: 3, birthday: '2023-03-15',
    avatar: '明', avatarBg: 'bg-gradient-to-br from-primary-300 to-primary-500',
    allergens: ['花生', '坚果'],
    medications: [{ drug: '维生素D滴剂', note: '每日1粒' }],
    guardians: [
      { relation: '妈妈', name: '王女士', phone: '138****1234' },
      { relation: '爸爸', name: '陈先生', phone: '139****5678' },
    ],
    className: '向日葵小班', enrollmentDate: '2025-09-01',
    emergencyContact: { name: '外婆', phone: '136****9999', relation: '外祖母' },
    notes: '性格活泼，喜欢汽车玩具，分离焦虑较轻',
  },
  {
    id: '2', name: '李小红', gender: '女', age: 4, birthday: '2022-07-22',
    avatar: '红', avatarBg: 'bg-gradient-to-br from-pink-300 to-pink-500',
    allergens: [],
    medications: [{ drug: '布洛芬退烧药', note: '体温超38.5服用5ml' }],
    guardians: [
      { relation: '妈妈', name: '张女士', phone: '137****2222' },
    ],
    className: '向日葵小班', enrollmentDate: '2025-09-01',
    emergencyContact: { name: '奶奶', phone: '135****8888', relation: '祖母' },
    notes: '喜欢画画，手工能力强，需要多鼓励喝水',
  },
  {
    id: '3', name: '王小华', gender: '男', age: 3, birthday: '2023-01-10',
    avatar: '华', avatarBg: 'bg-gradient-to-br from-blue-300 to-blue-500',
    allergens: ['牛奶', '奶制品'],
    medications: [],
    guardians: [
      { relation: '妈妈', name: '刘女士', phone: '136****3333' },
      { relation: '爸爸', name: '王先生', phone: '138****4444' },
    ],
    className: '向日葵小班', enrollmentDate: '2025-12-15',
    emergencyContact: { name: '爷爷', phone: '134****7777', relation: '祖父' },
    notes: '严禁牛奶及奶制品，对牛奶蛋白过敏，有过急诊史',
  },
  {
    id: '4', name: '张小丽', gender: '女', age: 4, birthday: '2022-05-08',
    avatar: '丽', avatarBg: 'bg-gradient-to-br from-purple-300 to-purple-500',
    allergens: [],
    medications: [],
    guardians: [
      { relation: '妈妈', name: '陈女士', phone: '135****5555' },
    ],
    className: '向日葵小班', enrollmentDate: '2025-09-01',
    emergencyContact: { name: '姑姑', phone: '133****6666', relation: '姑母' },
    notes: '口腔近期有溃疡迹象，注意观察饮食',
  },
  {
    id: '5', name: '赵小强', gender: '男', age: 5, birthday: '2021-11-30',
    avatar: '强', avatarBg: 'bg-gradient-to-br from-warm-300 to-warm-500',
    allergens: [],
    medications: [{ drug: '维生素D滴剂', note: '每日1粒' }],
    guardians: [
      { relation: '妈妈', name: '孙女士', phone: '139****7777' },
      { relation: '爸爸', name: '赵先生', phone: '138****8888' },
    ],
    className: '向日葵小班', enrollmentDate: '2024-09-01',
    emergencyContact: { name: '外公', phone: '132****5555', relation: '外祖父' },
    notes: '大班孩子，自理能力强，可帮助老师照顾小弟弟小妹妹',
  },
  {
    id: '6', name: '刘小芳', gender: '女', age: 3, birthday: '2023-08-18',
    avatar: '芳', avatarBg: 'bg-gradient-to-br from-emerald-300 to-emerald-500',
    allergens: ['海鲜', '芒果'],
    medications: [],
    guardians: [
      { relation: '妈妈', name: '周女士', phone: '131****9999' },
    ],
    className: '向日葵小班', enrollmentDate: '2026-03-01',
    emergencyContact: { name: '外婆', phone: '130****1111', relation: '外祖母' },
    notes: '海鲜过敏严重，接触皮疹，芒果嘴周长疹子，新入园需多关注',
  },
  {
    id: '7', name: '陈小伟', gender: '男', age: 4, birthday: '2022-04-25',
    avatar: '伟', avatarBg: 'bg-gradient-to-br from-teal-300 to-teal-500',
    allergens: [],
    medications: [],
    guardians: [
      { relation: '妈妈', name: '吴女士', phone: '188****2222' },
    ],
    className: '向日葵小班', enrollmentDate: '2025-09-01',
    emergencyContact: { name: '舅舅', phone: '187****3333', relation: '舅舅' },
    notes: '喜欢户外活动，运动协调能力好，吃饭速度慢',
  },
  {
    id: '8', name: '林小娟', gender: '女', age: 3, birthday: '2023-02-14',
    avatar: '娟', avatarBg: 'bg-gradient-to-br from-rose-300 to-rose-500',
    allergens: [],
    medications: [{ drug: '止咳糖浆', note: '每日3次，每次5ml' }],
    guardians: [
      { relation: '妈妈', name: '黄女士', phone: '186****4444' },
    ],
    className: '向日葵小班', enrollmentDate: '2025-09-01',
    emergencyContact: { name: '奶奶', phone: '185****5555', relation: '祖母' },
    notes: '近期轻微咳嗽，按医嘱服药，避免剧烈运动',
  },
  {
    id: '9', name: '黄小军', gender: '男', age: 3, birthday: '2023-06-01',
    avatar: '军', avatarBg: 'bg-gradient-to-br from-amber-300 to-amber-500',
    allergens: [],
    medications: [{ drug: '益生菌粉', note: '每日1袋温水冲服' }],
    guardians: [
      { relation: '妈妈', name: '郑女士', phone: '184****6666' },
      { relation: '爸爸', name: '黄先生', phone: '183****7777' },
    ],
    className: '向日葵小班', enrollmentDate: '2025-11-01',
    emergencyContact: { name: '爷爷', phone: '182****8888', relation: '祖父' },
    notes: '肠胃较弱，饭后不要立即剧烈运动，多注意如厕情况',
  },
  {
    id: '10', name: '吴小燕', gender: '女', age: 4, birthday: '2022-09-20',
    avatar: '燕', avatarBg: 'bg-gradient-to-br from-violet-300 to-violet-500',
    allergens: ['芒果'],
    medications: [],
    guardians: [
      { relation: '妈妈', name: '何女士', phone: '181****9999' },
    ],
    className: '向日葵小班', enrollmentDate: '2025-09-01',
    emergencyContact: { name: '小姨', phone: '180****0000', relation: '姨母' },
    notes: '芒果过敏，喜欢唱歌跳舞，是班级的文艺小骨干',
  },
  {
    id: '11', name: '杨小龙', gender: '男', age: 5, birthday: '2021-12-08',
    avatar: '龙', avatarBg: 'bg-gradient-to-br from-lime-300 to-lime-500',
    allergens: [],
    medications: [],
    guardians: [
      { relation: '妈妈', name: '马女士', phone: '150****1111' },
    ],
    className: '向日葵小班', enrollmentDate: '2024-09-01',
    emergencyContact: { name: '伯父', phone: '151****2222', relation: '伯父' },
    notes: '大班孩子，数学能力强，可以当老师的小助手',
  },
  {
    id: '12', name: '徐小凤', gender: '女', age: 3, birthday: '2023-10-05',
    avatar: '凤', avatarBg: 'bg-gradient-to-br from-fuchsia-300 to-fuchsia-500',
    allergens: [],
    medications: [],
    guardians: [
      { relation: '妈妈', name: '朱女士', phone: '152****3333' },
    ],
    className: '向日葵小班', enrollmentDate: '2026-02-15',
    emergencyContact: { name: '姑妈', phone: '153****4444', relation: '姑母' },
    notes: '新入园，分离焦虑较明显，需要多安抚陪伴',
  },
]

const genderColors = {
  '男': { chip: 'bg-blue-50 text-blue-600 border-blue-100', dot: 'bg-blue-400' },
  '女': { chip: 'bg-pink-50 text-pink-600 border-pink-100', dot: 'bg-pink-400' },
}

function ChildrenRoster() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterGender, setFilterGender] = useState<'all' | '男' | '女'>('all')
  const [filterAllergy, setFilterAllergy] = useState(false)
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const filteredChildren = children.filter((c) => {
    const matchSearch = !searchQuery || c.name.includes(searchQuery) || c.allergens.some((a) => a.includes(searchQuery))
    const matchGender = filterGender === 'all' || c.gender === filterGender
    const matchAllergy = !filterAllergy || c.allergens.length > 0
    return matchSearch && matchGender && matchAllergy
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">婴幼儿名册</h1>
          <p className="text-gray-500">查看班级孩子档案及健康信息</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-primary-50 border-2 border-primary-100">
          <Users className="w-5 h-5 text-primary-600" />
          <span className="font-semibold text-primary-700">共 {children.length} 名孩子</span>
        </div>
      </div>

      <div className="glass-card p-5">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索孩子姓名、过敏原..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-soft pl-12"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterGender('all')}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                filterGender === 'all'
                  ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft'
                  : 'bg-white border border-gray-100 text-gray-600 hover:border-primary-200'
              }`}
            >
              全部
            </button>
            <button
              onClick={() => setFilterGender('男')}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                filterGender === '男'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-400 text-white shadow-soft'
                  : 'bg-white border border-gray-100 text-gray-600 hover:border-blue-200'
              }`}
            >
              男孩
            </button>
            <button
              onClick={() => setFilterGender('女')}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                filterGender === '女'
                  ? 'bg-gradient-to-r from-pink-500 to-pink-400 text-white shadow-soft'
                  : 'bg-white border border-gray-100 text-gray-600 hover:border-pink-200'
              }`}
            >
              女孩
            </button>
            <button
              onClick={() => setFilterAllergy(!filterAllergy)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all inline-flex items-center gap-1.5 ${
                filterAllergy
                  ? 'bg-gradient-to-r from-rose-500 to-rose-400 text-white shadow-soft'
                  : 'bg-white border border-gray-100 text-gray-600 hover:border-rose-200'
              }`}
            >
              <AlertCircle className="w-4 h-4" />
              过敏体质
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredChildren.map((child, idx) => {
          const gc = genderColors[child.gender]
          const isHovered = hoveredId === child.id
          return (
            <motion.div
              key={child.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: idx * 0.03 }}
              whileHover={{ y: -4 }}
              onHoverStart={() => setHoveredId(child.id)}
              onHoverEnd={() => setHoveredId(null)}
              onClick={() => setSelectedChild(child)}
              className="glass-card p-5 card-hover cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/50 to-warm-100/30 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-500" />

              <div className="relative flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 rounded-2xl ${child.avatarBg} flex items-center justify-center text-white font-bold text-2xl shadow-soft relative flex-shrink-0`}>
                  {child.avatar}
                  {child.allergens.length > 0 && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-soft border-2 border-white">
                      <AlertCircle className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{child.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`chip border text-xs ${gc.chip} inline-flex items-center gap-1`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${gc.dot}`} />
                      {child.gender}
                    </span>
                    <span className="chip bg-gray-50 text-gray-600 text-xs">
                      <Sparkles className="w-3 h-3 mr-1" />
                      {child.age}岁
                    </span>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {isHovered && child.allergens.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className="mb-4 p-3 rounded-2xl bg-rose-50 border-2 border-rose-100"
                  >
                    <p className="text-xs text-rose-600 font-medium mb-2 flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5" />
                      过敏原提醒
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {child.allergens.map((a) => (
                        <span key={a} className="chip bg-white text-rose-600 text-xs border border-rose-100">
                          {a}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!isHovered && child.allergens.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {child.allergens.slice(0, 2).map((a) => (
                    <span key={a} className="chip bg-rose-50 text-rose-600 text-xs">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {a}
                    </span>
                  ))}
                  {child.allergens.length > 2 && (
                    <span className="chip bg-rose-50 text-rose-500 text-xs">
                      +{child.allergens.length - 2}
                    </span>
                  )}
                </div>
              )}

              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span>生日：{child.birthday}</span>
                </div>
                {child.medications.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Pill className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>{child.medications.length}种用药需注意</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span>{child.guardians.length}位监护人</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex -space-x-2">
                  {child.guardians.slice(0, 2).map((g, gi) => (
                    <div
                      key={gi}
                      className="w-7 h-7 rounded-xl bg-gray-100 border-2 border-white flex items-center justify-center text-gray-500 text-xs font-bold"
                      title={`${g.relation}：${g.phone}`}
                    >
                      {g.relation.charAt(0)}
                    </div>
                  ))}
                </div>
                <button className="px-3 py-1.5 rounded-full text-xs font-medium bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors inline-flex items-center gap-1 group-hover:bg-primary-500 group-hover:text-white">
                  <FileText className="w-3.5 h-3.5" />
                  详情
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>

      {filteredChildren.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-20 text-center glass-card"
        >
          <User className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500">没有找到符合条件的孩子</p>
        </motion.div>
      )}

      <AnimatePresence>
        {selectedChild && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedChild(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className={`relative p-8 ${selectedChild.avatarBg}`}>
                <button
                  onClick={() => setSelectedChild(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-white/20 text-white hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-4xl shadow-soft mb-4 border-2 border-white/30">
                  {selectedChild.avatar}
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">{selectedChild.name}</h2>
                <div className="flex items-center gap-2">
                  <span className="chip bg-white/20 text-white backdrop-blur-sm border border-white/20">
                    {selectedChild.gender} · {selectedChild.age}岁
                  </span>
                  <span className="chip bg-white/20 text-white backdrop-blur-sm border border-white/20">
                    {selectedChild.className}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-gray-50">
                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <CalendarDays className="w-3 h-3" />
                      出生日期
                    </p>
                    <p className="font-bold text-gray-800">{selectedChild.birthday}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-gray-50">
                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      入园时间
                    </p>
                    <p className="font-bold text-gray-800">{selectedChild.enrollmentDate}</p>
                  </div>
                </div>

                {selectedChild.allergens.length > 0 && (
                  <div className="p-5 rounded-2xl bg-rose-50 border-2 border-rose-100">
                    <h4 className="font-semibold text-rose-700 mb-3 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      过敏原（{selectedChild.allergens.length}项）
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedChild.allergens.map((a) => (
                        <span key={a} className="chip bg-white text-rose-600 border border-rose-200">
                          {a}过敏
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedChild.medications.length > 0 && (
                  <div className="p-5 rounded-2xl bg-blue-50 border-2 border-blue-100">
                    <h4 className="font-semibold text-blue-700 mb-3 flex items-center gap-2">
                      <Pill className="w-5 h-5" />
                      用药须知（{selectedChild.medications.length}项）
                    </h4>
                    <div className="space-y-2">
                      {selectedChild.medications.map((m, mi) => (
                        <div key={mi} className="flex items-center gap-3 p-3 rounded-xl bg-white">
                          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                            <Pill className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-gray-800 text-sm">{m.drug}</p>
                            <p className="text-xs text-gray-500">{m.note}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary-600" />
                    监护人信息
                  </h4>
                  <div className="space-y-2">
                    {selectedChild.guardians.map((g, gi) => (
                      <div key={gi} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-white ${gi === 0 ? 'bg-gradient-to-br from-primary-400 to-primary-600' : 'bg-gradient-to-br from-blue-400 to-blue-600'}`}>
                          {g.relation.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="font-semibold text-gray-800">{g.name}</p>
                            <span className="chip bg-primary-50 text-primary-600 text-xs">{g.relation}</span>
                          </div>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5" />
                            {g.phone}
                          </p>
                        </div>
                        <button className="p-2.5 rounded-xl bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors">
                          <Phone className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-rose-50/50 border-2 border-rose-100">
                  <h4 className="font-semibold text-rose-700 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    紧急联系人
                  </h4>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-800">
                        {selectedChild.emergencyContact.name}
                        <span className="chip bg-white text-gray-600 text-xs ml-2 border border-gray-100">
                          {selectedChild.emergencyContact.relation}
                        </span>
                      </p>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        <Phone className="w-3.5 h-3.5" />
                        {selectedChild.emergencyContact.phone}
                      </p>
                    </div>
                    <button className="px-4 py-2 rounded-xl bg-rose-500 text-white font-medium text-sm hover:bg-rose-600 inline-flex items-center gap-1.5">
                      <Phone className="w-4 h-4" />
                      一键拨打
                    </button>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-warm-50 border-2 border-warm-100">
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-warm-600" />
                    教师备注
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedChild.notes}</p>
                </div>
              </div>

              <div className="p-6 sticky bottom-0 glass-card border-t border-gray-100 flex gap-3">
                <button
                  onClick={() => setSelectedChild(null)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  关闭
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedChild(null)
                    navigate(`/children/${selectedChild.id}/profile`)
                  }}
                  className="flex-1 py-3 rounded-2xl font-medium text-white shadow-soft bg-gradient-to-r from-primary-500 to-primary-400 inline-flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  查看完整档案
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ChildrenRoster

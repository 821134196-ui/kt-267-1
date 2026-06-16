import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Phone,
  Users,
  Calendar,
  ShieldCheck,
  Plus,
  QrCode,
  X,
  Trash2,
  ChevronRight,
  Clock,
  AlertCircle,
  Download,
  Share2,
  Heart,
} from 'lucide-react'

interface AuthPerson {
  id: number
  name: string
  phone: string
  relation: string
  avatar: string
  validUntil: string
  status: 'active' | 'expired' | 'pending'
  isPrimary?: boolean
  pickups: number
}

const authPersons: AuthPerson[] = [
  { id: 1, name: '王女士', phone: '138****8888', relation: '母亲', avatar: '👩', validUntil: '永久有效', status: 'active', isPrimary: true, pickups: 86 },
  { id: 2, name: '李先生', phone: '139****6666', relation: '父亲', avatar: '👨', validUntil: '永久有效', status: 'active', pickups: 24 },
  { id: 3, name: '张奶奶', phone: '136****2222', relation: '祖母', avatar: '👵', validUntil: '2024-12-31', status: 'active', pickups: 12 },
  { id: 4, name: '刘阿姨', phone: '137****3333', relation: '保姆', avatar: '👩‍🦰', validUntil: '2024-09-30', status: 'expired', pickups: 5 },
  { id: 5, name: '赵叔叔', phone: '135****5555', relation: '舅舅', avatar: '🧑', validUntil: '2024-10-15', status: 'pending', pickups: 0 },
]

const relations = ['父亲', '母亲', '祖父', '祖母', '外祖父', '外祖母', '兄弟', '姐妹', '其他亲属', '保姆', '朋友']
const statusConfig = {
  active: { label: '已授权', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  expired: { label: '已过期', color: 'text-gray-500', bg: 'bg-gray-100', border: 'border-gray-200', dot: 'bg-gray-400' },
  pending: { label: '待确认', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', dot: 'bg-amber-500' },
}

function PickupAuth() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [showQrModal, setShowQrModal] = useState(false)
  const [selectedPerson, setSelectedPerson] = useState<AuthPerson | null>(null)
  const [newPerson, setNewPerson] = useState({ name: '', phone: '', relation: '', validDays: '30' })

  function handleAdd() {
    if (!newPerson.name || !newPerson.phone || !newPerson.relation) return
    setShowAddModal(false)
    setNewPerson({ name: '', phone: '', relation: '', validDays: '30' })
  }

  function viewQr(person: AuthPerson) {
    setSelectedPerson(person)
    setShowQrModal(true)
  }

  return (
    <div className="px-4 py-4 pb-6 space-y-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 rounded-3xl p-5 text-white shadow-xl shadow-violet-200"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <ShieldCheck size={18} />
              </div>
              <h2 className="text-xl font-bold">接送授权</h2>
            </div>
            <p className="text-white/80 text-sm">管理可接送孩子的授权人，确保孩子安全</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold">{authPersons.filter((p) => p.status === 'active').length}</p>
            <p className="text-[10px] text-white/80 mt-0.5">当前授权</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold">{authPersons.reduce((s, p) => s + p.pickups, 0)}</p>
            <p className="text-[10px] text-white/80 mt-0.5">累计接送</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold">100%</p>
            <p className="text-[10px] text-white/80 mt-0.5">安全率</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-gradient-to-b from-violet-400 to-indigo-500" />
            授权人列表
          </h3>
          <span className="text-xs text-gray-400">共{authPersons.length}人</span>
        </div>

        <div className="space-y-3">
          {authPersons.map((person, i) => {
            const sc = statusConfig[person.status]
            return (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                className={`relative rounded-2xl border-2 p-4 transition-all ${
                  person.status === 'active'
                    ? 'bg-gradient-to-br from-white to-violet-50/30 border-violet-100 hover:border-violet-200'
                    : `${sc.bg} ${sc.border} opacity-80`
                }`}
              >
                {person.isPrimary && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 text-white text-[10px] font-bold shadow-md">
                    主联系人
                  </span>
                )}

                <div className="flex items-start gap-3 mb-3">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center text-3xl shadow-sm">
                      {person.avatar}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${sc.bg} border-2 border-white flex items-center justify-center`}>
                      <span className={`w-2 h-2 rounded-full ${sc.dot}`} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h4 className="font-bold text-gray-900">{person.name}</h4>
                      <span className="px-1.5 py-0.5 rounded-md bg-gray-100 text-gray-600 text-[10px] font-medium">
                        {person.relation}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1.5">
                      <Phone size={11} />
                      <span>{person.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${sc.bg} ${sc.color} border ${sc.border}`}>
                        {sc.label}
                      </span>
                      <span className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Clock size={10} />
                        {person.validUntil}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-gray-100/70">
                  <div className="flex-1 flex items-center gap-1 text-[11px] text-gray-500">
                    <Users size={12} />
                    <span>累计接送 <strong className="text-violet-600">{person.pickups}</strong> 次</span>
                  </div>

                  <button
                    onClick={() => viewQr(person)}
                    disabled={person.status !== 'active'}
                    className="h-8 px-3 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-xs font-semibold shadow-md shadow-violet-200 flex items-center gap-1 disabled:opacity-40 disabled:shadow-none active:scale-95 transition-all"
                  >
                    <QrCode size={13} /> 接送码
                  </button>

                  {!person.isPrimary && (
                    <button className="h-8 w-8 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-100 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-4 border border-amber-100"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white flex-shrink-0 shadow-md">
            <AlertCircle size={18} />
          </div>
          <div>
            <h4 className="font-semibold text-amber-900 mb-1">安全提示</h4>
            <ul className="text-xs text-amber-800/90 space-y-1 leading-relaxed">
              <li>• 授权人接送时需出示本人接送码或身份证</li>
              <li>• 临时接送请设置有效期，到期自动失效</li>
              <li>• 如有疑问请第一时间联系班主任确认</li>
            </ul>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-sm"
            style={{ maxWidth: 375, left: '50%', transform: 'translateX(-50%)' }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full bg-white rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto safe-bottom"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">新增授权人</h3>
                  <p className="text-xs text-gray-500 mt-0.5">添加可接送孩子的亲属或朋友</p>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1.5 ml-1">授权人姓名 *</label>
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={newPerson.name}
                      onChange={(e) => setNewPerson({ ...newPerson, name: e.target.value })}
                      placeholder="请输入姓名"
                      className="w-full h-12 pl-12 pr-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-violet-400 focus:bg-white text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1.5 ml-1">手机号码 *</label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={newPerson.phone}
                      onChange={(e) => setNewPerson({ ...newPerson, phone: e.target.value.replace(/\D/g, '').slice(0, 11) })}
                      placeholder="请输入手机号"
                      className="w-full h-12 pl-12 pr-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-violet-400 focus:bg-white text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1.5 ml-1">与孩子关系 *</label>
                  <div className="flex flex-wrap gap-2">
                    {relations.map((r) => (
                      <button
                        key={r}
                        onClick={() => setNewPerson({ ...newPerson, relation: r })}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
                          newPerson.relation === r
                            ? 'bg-violet-500 text-white border-violet-500 shadow-md'
                            : 'bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1.5 ml-1">授权有效期</label>
                  <div className="flex gap-2">
                    {[
                      { key: '7', label: '7天' },
                      { key: '30', label: '30天' },
                      { key: '90', label: '90天' },
                      { key: 'forever', label: '永久' },
                    ].map((v) => (
                      <button
                        key={v.key}
                        onClick={() => setNewPerson({ ...newPerson, validDays: v.key })}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-medium transition-all border ${
                          newPerson.validDays === v.key
                            ? 'bg-violet-50 border-violet-200 text-violet-700 font-bold'
                            : 'bg-gray-50 border-gray-100 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleAdd}
                    disabled={!newPerson.name || !newPerson.phone || !newPerson.relation}
                    className="w-full h-13 py-3.5 rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-200 disabled:opacity-50 disabled:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <Plus size={18} /> 添加授权人
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showQrModal && selectedPerson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
            style={{ maxWidth: 375, left: '50%', transform: 'translateX(-50%)' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full bg-white rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-900">接送授权码</h3>
                  <p className="text-xs text-gray-500 mt-0.5">出示给门卫或老师核验</p>
                </div>
                <button
                  onClick={() => setShowQrModal(false)}
                  className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-violet-50 to-indigo-50 rounded-2xl mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center text-2xl">
                  {selectedPerson.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">{selectedPerson.name}</p>
                  <p className="text-xs text-gray-500">{selectedPerson.relation} · {selectedPerson.phone}</p>
                </div>
                <span className="px-2 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-bold">已授权</span>
              </div>

              <div className="bg-white border-2 border-violet-100 rounded-2xl p-6 mb-4 flex items-center justify-center">
                <div className="w-44 h-44 relative">
                  <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-0.5">
                    {Array.from({ length: 64 }).map((_, i) => {
                      const corner = (i < 8 || i >= 56 || i % 8 === 0 || i % 8 === 7)
                      const position = [0,1,2, 5,6,7, 8,10, 13,15, 16,17, 21,22, 40,41, 45,46, 48,50, 53,55, 56,57,58, 61,62,63]
                      const shouldFill = corner ? position.includes(i) : Math.random() > 0.4
                      return (
                        <div
                          key={i}
                          className={`rounded-sm ${shouldFill ? 'bg-gray-900' : 'bg-transparent'}`}
                        />
                      )
                    })}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md">
                      <Heart size={22} className="text-violet-500 fill-violet-500" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center mb-4">
                <span className="font-mono text-xl font-bold tracking-widest text-gray-900 px-4 py-2 bg-gray-50 rounded-xl">
                  A8 K3 92 XQ
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center text-xs text-gray-500 mb-4">
                <div className="p-2 bg-gray-50 rounded-xl">
                  <p className="font-bold text-gray-900">{selectedPerson.validUntil}</p>
                  <p className="text-[10px]">有效期至</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-xl">
                  <p className="font-bold text-gray-900">每日 7:00-18:00</p>
                  <p className="text-[10px]">可用时段</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 h-11 rounded-xl bg-gray-100 text-gray-700 text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-gray-200 transition-colors">
                  <Download size={16} /> 保存
                </button>
                <button className="flex-1 h-11 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-sm font-semibold shadow-md shadow-violet-200 flex items-center justify-center gap-1.5">
                  <Share2 size={16} /> 分享
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default PickupAuth

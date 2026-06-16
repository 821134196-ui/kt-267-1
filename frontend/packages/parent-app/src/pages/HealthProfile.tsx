import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts'
import {
  AlertTriangle,
  Pill,
  Ruler,
  Weight,
  Baby,
  ChevronRight,
  Calendar,
  Info,
  Plus,
  FileText,
} from 'lucide-react'

const allergens = [
  { id: 1, name: '花生', level: 'high', reaction: '皮疹、呼吸困难', color: 'bg-red-500', bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' },
  { id: 2, name: '牛奶', level: 'medium', reaction: '腹泻、皮肤痒', color: 'bg-amber-500', bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
  { id: 3, name: '海鲜', level: 'low', reaction: '轻微皮疹', color: 'bg-yellow-500', bg: 'bg-yellow-50', text: 'text-yellow-600', border: 'border-yellow-200' },
]

const medications = [
  { id: 1, name: '维生素D滴剂', dosage: '400IU', frequency: '每日1次', time: '早餐后', note: '需滴入牛奶中服用' },
  { id: 2, name: '益生菌粉', dosage: '1袋', frequency: '每日2次', time: '早晚各1次', note: '温水冲服' },
]

const growthData = [
  { month: '3月', height: 95, weight: 14.5, whoHeightP50: 96, whoHeightP25: 94, whoHeightP75: 98, whoWeightP50: 14.8, whoWeightP25: 13.8, whoWeightP75: 15.8 },
  { month: '4月', height: 96, weight: 14.8, whoHeightP50: 97, whoHeightP25: 95, whoHeightP75: 99, whoWeightP50: 15.0, whoWeightP25: 14.0, whoWeightP75: 16.0 },
  { month: '5月', height: 97.5, weight: 15.2, whoHeightP50: 98, whoHeightP25: 96, whoHeightP75: 100, whoWeightP50: 15.2, whoWeightP25: 14.2, whoWeightP75: 16.2 },
  { month: '6月', height: 98.5, weight: 15.5, whoHeightP50: 99, whoHeightP25: 97, whoHeightP75: 101, whoWeightP50: 15.4, whoWeightP25: 14.4, whoWeightP75: 16.4 },
  { month: '7月', height: 100, weight: 15.8, whoHeightP50: 100, whoHeightP25: 98, whoHeightP75: 102, whoWeightP50: 15.6, whoWeightP25: 14.6, whoWeightP75: 16.6 },
  { month: '8月', height: 101.2, weight: 16.1, whoHeightP50: 101, whoHeightP25: 99, whoHeightP75: 103, whoWeightP50: 15.8, whoWeightP25: 14.8, whoWeightP75: 16.8 },
]

const abnormalRecords = [
  { id: 1, date: '2024-08-15', type: '发热', value: '38.2℃', status: '已恢复', desc: '上午晨检发现体温偏高，通知家长接回，下午已退烧', color: 'bg-red-500', bg: 'bg-red-50' },
  { id: 2, date: '2024-07-20', type: '轻微擦伤', value: '左膝盖', status: '已处理', desc: '户外活动时不慎摔倒，已消毒包扎，无大碍', color: 'bg-amber-500', bg: 'bg-amber-50' },
  { id: 3, date: '2024-06-10', type: '腹痛', value: '持续1小时', status: '已恢复', desc: '午餐后诉说腹痛，休息后缓解，建议注意饮食', color: 'bg-orange-500', bg: 'bg-orange-50' },
]

const levelText: Record<string, string> = { high: '高风险', medium: '中风险', low: '低风险' }

function HealthProfile() {
  const [activeChart, setActiveChart] = useState<'height' | 'weight'>('height')

  return (
    <div className="px-4 py-4 pb-6 space-y-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-rose-400 via-pink-500 to-red-400 rounded-3xl p-4 text-white shadow-xl shadow-rose-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Baby size={28} />
          </div>
          <div>
            <h2 className="text-xl font-bold">小宝 · 健康档案</h2>
            <p className="text-white/80 text-sm">3岁6个月 · 男 · 身高101cm · 体重16.1kg</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
            <Ruler size={18} className="mx-auto mb-1 opacity-90" />
            <p className="text-xl font-bold">101<span className="text-xs">cm</span></p>
            <p className="text-[10px] text-white/70">身高 P60</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
            <Weight size={18} className="mx-auto mb-1 opacity-90" />
            <p className="text-xl font-bold">16.1<span className="text-xs">kg</span></p>
            <p className="text-[10px] text-white/70">体重 P55</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
            <FileText size={18} className="mx-auto mb-1 opacity-90" />
            <p className="text-xl font-bold">A<span className="text-xs">+</span></p>
            <p className="text-[10px] text-white/70">健康评级</p>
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
            <span className="w-1 h-4 rounded-full bg-gradient-to-b from-red-400 to-rose-500" />
            过敏原信息
          </h3>
          <button className="w-8 h-8 rounded-xl bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-colors">
            <Plus size={18} />
          </button>
        </div>

        <div className="space-y-3">
          {allergens.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className={`${a.bg} border ${a.border} rounded-2xl p-4`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${a.color} flex items-center justify-center text-white shadow-md`}>
                    <AlertTriangle size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                      {a.name}
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${a.bg} ${a.text} border ${a.border}`}>
                        {levelText[a.level]}
                      </span>
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">过敏反应：{a.reaction}</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-gray-400 mt-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-gradient-to-b from-sky-400 to-blue-500" />
            用药须知
          </h3>
          <button className="w-8 h-8 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center hover:bg-sky-100 transition-colors">
            <Plus size={18} />
          </button>
        </div>

        <div className="space-y-3">
          {medications.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 + i * 0.08 }}
              className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 rounded-2xl p-4"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white shadow-md flex-shrink-0">
                  <Pill size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900">{m.name}</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-2 py-1 rounded-lg bg-white text-xs text-sky-700 font-medium">
                      {m.dosage}
                    </span>
                    <span className="px-2 py-1 rounded-lg bg-white text-xs text-sky-700 font-medium">
                      {m.frequency}
                    </span>
                    <span className="px-2 py-1 rounded-lg bg-white text-xs text-sky-700 font-medium">
                      {m.time}
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-white/70 rounded-xl p-3 flex items-start gap-2">
                <Info size={14} className="text-sky-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600">{m.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-gradient-to-b from-emerald-400 to-green-500" />
            生长发育曲线
          </h3>
          <div className="flex bg-gray-100 rounded-xl p-0.5">
            <button
              onClick={() => setActiveChart('height')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeChart === 'height'
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              身高
            </button>
            <button
              onClick={() => setActiveChart('weight')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeChart === 'weight'
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              体重
            </button>
          </div>
        </div>

        <div className="h-56 -ml-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={growthData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" domain={['dataMin - 2', 'dataMax + 2']} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <ReferenceLine
                y={activeChart === 'height' ? 100 : 15.6}
                stroke="#10b981"
                strokeDasharray="5 5"
                label={{ value: 'WHO标准中位线', position: 'insideTopRight', fill: '#10b981', fontSize: 10 }}
              />
              {activeChart === 'height' ? (
                <>
                  <Line type="monotone" dataKey="whoHeightP25" stroke="#d1d5db" strokeWidth={1.5} dot={false} name="WHO P25" />
                  <Line type="monotone" dataKey="whoHeightP50" stroke="#9ca3af" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="WHO P50" />
                  <Line type="monotone" dataKey="whoHeightP75" stroke="#d1d5db" strokeWidth={1.5} dot={false} name="WHO P75" />
                  <Line
                    type="monotone"
                    dataKey="height"
                    stroke="#22c55e"
                    strokeWidth={3}
                    dot={{ fill: '#22c55e', r: 5, strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#16a34a' }}
                    name="实际身高(cm)"
                  />
                </>
              ) : (
                <>
                  <Line type="monotone" dataKey="whoWeightP25" stroke="#d1d5db" strokeWidth={1.5} dot={false} name="WHO P25" />
                  <Line type="monotone" dataKey="whoWeightP50" stroke="#9ca3af" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="WHO P50" />
                  <Line type="monotone" dataKey="whoWeightP75" stroke="#d1d5db" strokeWidth={1.5} dot={false} name="WHO P75" />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="#f43f5e"
                    strokeWidth={3}
                    dot={{ fill: '#f43f5e', r: 5, strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#e11d48' }}
                    name="实际体重(kg)"
                  />
                </>
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex items-center justify-center gap-4 text-[11px] text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-0.5 bg-gray-300 inline-block" /> 正常范围(P25-P75)
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
      >
        <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
          <span className="w-1 h-4 rounded-full bg-gradient-to-b from-orange-400 to-red-500" />
          历史异常记录
        </h3>

        <div className="relative">
          <div className="absolute left-2.5 top-1 bottom-1 w-0.5 bg-gradient-to-b from-orange-200 via-amber-100 to-gray-100 rounded-full" />

          <div className="space-y-4">
            {abnormalRecords.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.08 }}
                className="relative pl-8"
              >
                <div className={`absolute left-0 top-1 w-5 h-5 rounded-full ${r.color} flex items-center justify-center ring-4 ring-white shadow-md`}>
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                <div className={`${r.bg} rounded-2xl p-4 border border-opacity-50`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-gray-900">{r.type}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold">
                          {r.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-0.5">{r.value}</p>
                    </div>
                    <span className="text-[11px] text-gray-400 flex items-center gap-1 flex-shrink-0">
                      <Calendar size={11} />
                      {r.date}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed bg-white/60 rounded-xl px-3 py-2">
                    {r.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default HealthProfile

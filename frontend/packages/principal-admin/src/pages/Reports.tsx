import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3,
  Calendar,
  Download,
  FileSpreadsheet,
  FileText,
  TrendingUp,
  TrendingDown,
  Users,
  CalendarCheck,
  Heart,
  ClipboardCheck,
  Eye,
  ChevronRight,
  ArrowRight,
  Filter,
  Building2,
  Check,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart as ReBarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
} from 'recharts'

type ReportType = 'attendance' | 'health' | 'care' | 'fee' | 'satisfaction'
type PeriodType = 'weekly' | 'monthly' | 'quarterly'

const monthlyAttendance = Array.from({ length: 12 }, (_, i) => {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  return {
    name: months[i],
    计划入园: 186,
    实际入园: Math.round(186 * (0.88 + Math.random() * 0.08)),
    出勤率: Math.round((0.88 + Math.random() * 0.08) * 100),
  }
})

const weeklyAttendance = Array.from({ length: 7 }, (_, i) => {
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  return {
    name: days[i],
    计划入园: i < 5 ? 186 : 20,
    实际入园: i < 5 ? Math.round(186 * (0.9 + Math.random() * 0.06)) : Math.round(20 * (0.7 + Math.random() * 0.2)),
  }
})

const healthByClass = [
  { name: '向日葵小班', 体温异常: 2, 过敏反应: 1, 轻微不适: 3, 总计: 6 },
  { name: '向日葵中班', 体温异常: 1, 过敏反应: 0, 轻微不适: 2, 总计: 3 },
  { name: '向日葵大班', 体温异常: 0, 过敏反应: 1, 轻微不适: 2, 总计: 3 },
  { name: '小嫩芽托班', 体温异常: 3, 过敏反应: 2, 轻微不适: 1, 总计: 6 },
  { name: '萌芽亲子班', 体温异常: 0, 过敏反应: 0, 轻微不适: 0, 总计: 0 },
]

const careCompletion = [
  { name: '进食', 完成: 172, 总数: 186 },
  { name: '午睡', 完成: 165, 总数: 186 },
  { name: '如厕', 完成: 180, 总数: 186 },
  { name: '饮水', 完成: 178, 总数: 186 },
  { name: '情绪', 完成: 170, 总数: 186 },
  { name: '体温', 完成: 184, 总数: 186 },
]

const satisfactionData = [
  { name: '照护质量', value: 95, color: '#22c55e' },
  { name: '餐饮质量', value: 88, color: '#eab308' },
  { name: '园区环境', value: 92, color: '#3b82f6' },
  { name: '师资力量', value: 94, color: '#a855f7' },
  { name: '家园沟通', value: 90, color: '#ec4899' },
]

const reportCards = [
  {
    id: 'attendance',
    title: '出勤率报表',
    description: '幼儿出勤统计与趋势分析',
    icon: CalendarCheck,
    color: 'from-primary-400 to-green-500',
    bg: 'bg-primary-50',
    period: '本月',
    value: '93.5%',
    trend: '+2.1%',
    trendUp: true,
    summary: '全园平均出勤率 93.5%，较上月提升 2.1 个百分点',
  },
  {
    id: 'health',
    title: '健康异常报表',
    description: '幼儿健康状况与异常事件统计',
    icon: Heart,
    color: 'from-rose-400 to-pink-500',
    bg: 'bg-rose-50',
    period: '本月',
    value: '42 例',
    trend: '-8 例',
    trendUp: true,
    summary: '累计健康异常 42 例，较上月减少 8 例',
  },
  {
    id: 'care',
    title: '照护完成度报表',
    description: '六大照护工作完成情况统计',
    icon: ClipboardCheck,
    color: 'from-warm-400 to-amber-500',
    bg: 'bg-warm-50',
    period: '本月',
    value: '91.2%',
    trend: '+5.4%',
    trendUp: true,
    summary: '照护工作平均完成度 91.2%，较上月提升 5.4 个百分点',
  },
  {
    id: 'fee',
    title: '收费统计报表',
    description: '托育费用收缴情况统计',
    icon: FileSpreadsheet,
    color: 'from-blue-400 to-indigo-500',
    bg: 'bg-blue-50',
    period: '本月',
    value: '¥ 58.6万',
    trend: '+3.2万',
    trendUp: true,
    summary: '本月应收 60.8 万，实收 58.6 万，收缴率 96.4%',
  },
  {
    id: 'satisfaction',
    title: '家长满意度报表',
    description: '家长满意度调查结果分析',
    icon: Users,
    color: 'from-purple-400 to-violet-500',
    bg: 'bg-purple-50',
    period: 'Q2季度',
    value: '91.8分',
    trend: '+2.6分',
    trendUp: true,
    summary: 'Q2季度家长综合满意度 91.8 分，环比提升 2.6 分',
  },
  {
    id: 'teacher',
    title: '教师绩效报表',
    description: '教师工作绩效综合评估',
    icon: TrendingUp,
    color: 'from-teal-400 to-cyan-500',
    bg: 'bg-teal-50',
    period: '本月',
    value: '89.4分',
    trend: '+1.8分',
    trendUp: true,
    summary: '全园教师平均绩效 89.4 分，优秀率 62%',
  },
]

function Reports() {
  const [period, setPeriod] = useState<PeriodType>('monthly')
  const [selectedReport, setSelectedReport] = useState<ReportType>('attendance')
  const [previewCard, setPreviewCard] = useState<typeof reportCards[0] | null>(null)

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row gap-6 items-start justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-1">统计报表</h1>
          <p className="text-gray-500">运营数据综合分析，支持多维度报表导出</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-2xl bg-white border-2 border-gray-100 text-gray-600 hover:border-primary-200 hover:text-primary-600 transition-all flex items-center gap-2 text-sm font-medium">
            <FileText className="w-4 h-4" />
            导出PDF
          </button>
          <button className="px-5 py-2.5 rounded-2xl bg-white border-2 border-gray-100 text-gray-600 hover:border-warm-300 hover:text-warm-600 transition-all flex items-center gap-2 text-sm font-medium">
            <FileSpreadsheet className="w-4 h-4" />
            导出Excel
          </button>
          <button className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft hover:shadow-lg transition-all flex items-center gap-2 text-sm font-medium">
            <Download className="w-4 h-4" />
            批量导出
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 p-1 rounded-2xl bg-gray-100">
              {[
                { key: 'weekly', label: '周度' },
                { key: 'monthly', label: '月度' },
                { key: 'quarterly', label: '季度' },
              ].map(p => (
                <button
                  key={p.key}
                  onClick={() => setPeriod(p.key as PeriodType)}
                  className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
                    period === p.key ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer">
                <option>全部园区</option>
                <option>总园</option>
                <option>海淀分园</option>
              </select>
              <select className="px-4 py-2.5 rounded-2xl border-2 border-gray-100 bg-white text-sm focus:border-primary-300 focus:ring-4 focus:ring-primary-100 outline-none transition-all cursor-pointer">
                <option>2026年6月</option>
                <option>2026年5月</option>
                <option>2026年4月</option>
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reportCards.map((card, idx) => {
          const Icon = card.icon
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => setPreviewCard(card)}
              className="glass-card p-5 card-hover cursor-pointer relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 ${card.bg} rounded-full -translate-y-1/3 translate-x-1/3`} />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-soft`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-primary-600 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {card.period}
                </p>
                <h3 className="font-bold text-gray-800 mb-1">{card.title}</h3>
                <p className="text-xs text-gray-500 mb-4">{card.description}</p>
                <div className="flex items-end justify-between mb-3">
                  <span className="text-3xl font-bold text-gray-800">{card.value}</span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 ${
                    card.trendUp ? 'bg-primary-50 text-primary-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {card.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {card.trend}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">{card.summary}</p>
                <button className="w-full py-2 rounded-xl text-xs font-medium bg-gray-50 text-gray-600 hover:bg-primary-50 hover:text-primary-600 transition-colors flex items-center justify-center gap-1">
                  查看详细报表
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800">
              {period === 'weekly' ? '本周出勤率趋势' : period === 'monthly' ? '本年度出勤率趋势' : '季度出勤率对比'}
            </h3>
            <p className="text-sm text-gray-500">
              {period === 'weekly' ? '近7天出勤情况变化' : period === 'monthly' ? '12个月出勤率变化对比' : '各季度出勤率情况'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary-500" />
            <span className="text-xs text-gray-500">实际入园</span>
            <span className="w-3 h-3 rounded-full bg-warm-400 ml-3" />
            <span className="text-xs text-gray-500">计划入园</span>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={period === 'weekly' ? weeklyAttendance : monthlyAttendance}>
              <defs>
                <linearGradient id="attendanceArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="planArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#eab308" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0fdf4" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  borderRadius: '16px',
                  border: 'none',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                  padding: '12px 16px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Area type="monotone" dataKey="实际入园" stroke="#22c55e" strokeWidth={2.5} fill="url(#attendanceArea)" />
              <Area type="monotone" dataKey="计划入园" stroke="#eab308" strokeWidth={2} fill="url(#planArea)" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">各班健康异常对比</h3>
              <p className="text-sm text-gray-500">按异常类型分布统计</p>
            </div>
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 flex items-center gap-1">
              {healthByClass.reduce((s, c) => s + c.总计, 0)} 例
            </span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={healthByClass}>
                <CartesianGrid strokeDasharray="3 3" stroke="#fef3c7" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    padding: '12px 16px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="体温异常" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
                <Bar dataKey="过敏反应" stackId="a" fill="#f97316" />
                <Bar dataKey="轻微不适" stackId="a" fill="#eab308" radius={[4, 4, 0, 0]} />
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">家长满意度分布</h3>
              <p className="text-sm text-gray-500">Q2季度各维度满意度得分</p>
            </div>
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700">
              综合 91.8分
            </span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={satisfactionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {satisfactionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    padding: '12px 16px',
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{ fontSize: '12px' }}
                  formatter={(value) => {
                    const item = satisfactionData.find(s => s.name === value)
                    return <span>{value} <b className="ml-1">{item?.value}分</b></span>
                  }}
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800">六大照护完成度</h3>
            <p className="text-sm text-gray-500">本月各类型照护记录完成情况</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {careCompletion.map((item, idx) => {
            const percent = Math.round((item.完成 / item.总数) * 100)
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="text-center p-4 rounded-2xl bg-gray-50/60 hover:bg-white hover:shadow-soft transition-all"
              >
                <p className="text-sm font-medium text-gray-600 mb-3">{item.name}</p>
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <svg className="w-20 h-20 -rotate-90">
                    <circle cx="40" cy="40" r="32" strokeWidth="8" className="stroke-gray-100 fill-none" />
                    <motion.circle
                      initial={{ strokeDashoffset: 2 * Math.PI * 32 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 32 * (1 - percent / 100) }}
                      transition={{ duration: 1, delay: 0.3 + idx * 0.08, ease: 'easeOut' }}
                      cx="40"
                      cy="40"
                      r="32"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                      stroke={percent >= 95 ? '#22c55e' : percent >= 85 ? '#eab308' : '#ef4444'}
                      strokeDasharray={2 * Math.PI * 32}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-xl font-bold ${
                      percent >= 95 ? 'text-primary-600' : percent >= 85 ? 'text-warm-600' : 'text-rose-600'
                    }`}>{percent}%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{item.完成}/{item.总数}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

export default Reports

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  CalendarCheck,
  AlertTriangle,
  ClipboardCheck,
  TrendingUp,
  TrendingDown,
  Activity,
  Clock,
  Calendar,
  MessageSquare,
  Heart,
  Thermometer,
  FileText,
  Bell,
  ChevronRight,
} from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart as ReBarChart,
  Bar,
  HeatMap,
  HeatmapCell,
} from 'recharts'

const attendanceData = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1
  const base = 88 + Math.sin(i * 0.5) * 6
  return {
    date: `${day}日`,
    出勤率: Math.round(base + Math.random() * 5),
    计划入园: 186,
    实际入园: Math.round(186 * (base + Math.random() * 5) / 100),
  }
})

const healthPieData = [
  { name: '体温异常', value: 3, color: '#ef4444' },
  { name: '过敏反应', value: 2, color: '#f97316' },
  { name: '轻微咳嗽', value: 4, color: '#eab308' },
  { name: '皮肤红疹', value: 1, color: '#a855f7' },
  { name: '肠胃不适', value: 2, color: '#3b82f6' },
]

const generateHeatmapData = () => {
  const hours = ['8时', '9时', '10时', '11时', '12时', '14时', '15时', '16时']
  const days = ['周一', '周二', '周三', '周四', '周五']
  const data: any[] = []
  days.forEach((day, di) => {
    hours.forEach((hour, hi) => {
      const v = Math.round(Math.random() * 5)
      data.push({
        day,
        hour,
        value: v,
        dayIndex: di,
        hourIndex: hi,
      })
    })
  })
  return data
}

const heatmapData = generateHeatmapData()

const radarData = [
  { dimension: '向日葵小班', 进食: 92, 午睡: 88, 如厕: 95, 饮水: 90, 情绪: 87, 体温: 98 },
  { dimension: '向日葵中班', 进食: 85, 午睡: 92, 如厕: 88, 饮水: 86, 情绪: 91, 体温: 96 },
  { dimension: '向日葵大班', 进食: 90, 午睡: 85, 如厕: 92, 饮水: 88, 情绪: 89, 体温: 97 },
  { dimension: '小嫩芽托班', 进食: 88, 午睡: 94, 如厕: 82, 饮水: 92, 情绪: 93, 体温: 99 },
  { dimension: '全园区平均', 进食: 89, 午睡: 90, 如厕: 89, 饮水: 89, 情绪: 90, 体温: 98 },
]

const barCompareData = [
  { name: '向日葵小班', 在园人数: 32, 出勤率: 94, 照护完成度: 91 },
  { name: '向日葵中班', 在园人数: 35, 出勤率: 91, 照护完成度: 88 },
  { name: '向日葵大班', 在园人数: 38, 出勤率: 89, 照护完成度: 92 },
  { name: '小嫩芽托班', 在园人数: 28, 出勤率: 96, 照护完成度: 93 },
  { name: '萌芽亲子班', 在园人数: 22, 出勤率: 87, 照护完成度: 85 },
]

const todayActivities = [
  { id: 1, time: '09:15', type: 'health', icon: Thermometer, text: '向日葵小班 小明 体温偏高 37.8°C', color: 'bg-red-100 text-red-600' },
  { id: 2, time: '09:00', type: 'attendance', icon: CalendarCheck, text: '今日入园 174人，请假 12人', color: 'bg-primary-100 text-primary-600' },
  { id: 3, time: '08:45', type: 'care', icon: ClipboardCheck, text: '李老师 完成小嫩芽托班 晨间照护打卡', color: 'bg-warm-100 text-warm-600' },
  { id: 4, time: '08:30', type: 'announce', icon: Bell, text: '发布「夏季防暑温馨提示」全园公告', color: 'bg-blue-100 text-blue-600' },
  { id: 5, time: '08:15', type: 'leave', icon: FileText, text: '新增 8条请假申请待审批', color: 'bg-purple-100 text-purple-600' },
  { id: 6, time: '08:00', type: 'message', icon: MessageSquare, text: '3位家长反馈「今日饮食建议」', color: 'bg-pink-100 text-pink-600' },
]

const kpiCards = [
  {
    key: 'enrolled',
    title: '在园人数',
    value: '174',
    suffix: '人',
    total: '186',
    icon: Users,
    color: 'from-primary-400 to-primary-600',
    bg: 'bg-primary-50',
    trend: '+3',
    trendUp: true,
    subtext: '较昨日',
  },
  {
    key: 'attendance',
    title: '出勤率',
    value: '93.5',
    suffix: '%',
    total: null,
    icon: CalendarCheck,
    color: 'from-blue-400 to-blue-600',
    bg: 'bg-blue-50',
    trend: '+2.1%',
    trendUp: true,
    subtext: '较上周',
  },
  {
    key: 'health',
    title: '健康异常数',
    value: '12',
    suffix: '例',
    total: null,
    icon: AlertTriangle,
    color: 'from-rose-400 to-rose-600',
    bg: 'bg-rose-50',
    trend: '-3',
    trendUp: false,
    subtext: '较昨日',
  },
  {
    key: 'care',
    title: '照护完成度',
    value: '91.2',
    suffix: '%',
    total: null,
    icon: ClipboardCheck,
    color: 'from-warm-400 to-warm-600',
    bg: 'bg-warm-50',
    trend: '+5.4%',
    trendUp: true,
    subtext: '较上周',
  },
]

function useClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return time
}

const HeatmapChart = () => {
  const days = ['周一', '周二', '周三', '周四', '周五']
  const hours = ['8时', '9时', '10时', '11时', '12时', '14时', '15时', '16时']
  const getColor = (v: number) => {
    if (v === 0) return '#f0fdf4'
    if (v === 1) return '#bbf7d0'
    if (v === 2) return '#86efac'
    if (v === 3) return '#4ade80'
    if (v === 4) return '#22c55e'
    return '#16a34a'
  }
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[500px]">
        <div className="grid grid-cols-9 gap-1 mb-2">
          <div className="text-xs text-gray-400 text-center py-2"></div>
          {hours.map(h => (
            <div key={h} className="text-xs text-gray-500 text-center py-2 font-medium">{h}</div>
          ))}
        </div>
        {days.map((day, di) => (
          <div key={day} className="grid grid-cols-9 gap-1 mb-1">
            <div className="text-xs text-gray-500 flex items-center justify-center font-medium pr-2">{day}</div>
            {hours.map((_, hi) => {
              const cell = heatmapData.find(d => d.dayIndex === di && d.hourIndex === hi)
              return (
                <motion.div
                  key={`${di}-${hi}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: (di * 8 + hi) * 0.01, type: 'spring' }}
                  whileHover={{ scale: 1.1 }}
                  className="aspect-square rounded-lg cursor-pointer transition-all relative group"
                  style={{ backgroundColor: getColor(cell?.value || 0) }}
                >
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {cell?.value || 0}
                  </div>
                </motion.div>
              )
            })}
          </div>
        ))}
        <div className="flex items-center justify-end gap-2 mt-4">
          <span className="text-xs text-gray-400">低</span>
          {[0, 1, 2, 3, 4, 5].map(v => (
            <div key={v} className="w-6 h-6 rounded" style={{ backgroundColor: getColor(v) }} />
          ))}
          <span className="text-xs text-gray-400">高</span>
        </div>
      </div>
    </div>
  )
}

function Dashboard() {
  const time = useClock()
  const dateStr = time.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-6 items-start justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Calendar className="w-4 h-4" />
            <span>{dateStr}</span>
            <span className="px-2 py-0.5 rounded-full bg-primary-100 text-primary-700 text-xs font-medium ml-2">
              {time.toLocaleTimeString('zh-CN', { hour12: false })}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-1">早上好，王园长 👋</h1>
          <p className="text-gray-500">
            今日运营指数 <span className="text-primary-600 font-semibold">92分 · 优秀</span>，继续加油！
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <button className="px-5 py-2.5 rounded-2xl bg-white border-2 border-gray-100 text-gray-600 hover:border-primary-200 hover:text-primary-600 transition-all flex items-center gap-2 text-sm font-medium">
            <FileText className="w-4 h-4" />
            下载日报
          </button>
          <button className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft hover:shadow-lg transition-all flex items-center gap-2 text-sm font-medium">
            <Activity className="w-4 h-4" />
            运营分析
          </button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpiCards.map((card, idx) => {
          const Icon = card.icon
          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card p-5 relative overflow-hidden card-hover"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 ${card.bg} rounded-full -translate-y-1/3 translate-x-1/3`} />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-soft`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                    card.trendUp ? 'bg-primary-50 text-primary-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {card.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {card.trend}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-1">{card.title}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-gray-800">{card.value}</span>
                  <span className="text-sm text-gray-500 font-medium">{card.suffix}</span>
                  {card.total && (
                    <span className="text-xs text-gray-400">/ {card.total}</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">{card.subtext}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">出勤率趋势</h3>
              <p className="text-sm text-gray-500">近30天全园区出勤率变化</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700">近30天</button>
              <button className="px-3 py-1.5 rounded-full text-xs font-medium text-gray-500 hover:bg-gray-50">近7天</button>
              <button className="px-3 py-1.5 rounded-full text-xs font-medium text-gray-500 hover:bg-gray-50">本月</button>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceData}>
                <defs>
                  <linearGradient id="attendanceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0fdf4" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    padding: '12px 16px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="出勤率"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">健康异常分布</h3>
              <p className="text-sm text-gray-500">今日异常类型统计</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-rose-50 text-rose-600">
              <AlertTriangle className="w-3.5 h-3.5" />
              12 例
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={healthPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {healthPieData.map((entry, index) => (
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
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">健康异常热力图</h3>
              <p className="text-sm text-gray-500">各时段异常发生频次（近一周）</p>
            </div>
          </div>
          <HeatmapChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">各班照护完成度</h3>
              <p className="text-sm text-gray-500">6维度综合评估雷达图</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#dcfce7" />
                <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <PolarRadiusAxis angle={30} domain={[60, 100]} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <Radar name="向日葵小班" dataKey="进食" stroke="#22c55e" fill="#22c55e" fillOpacity={0.5} />
                <Radar name="全园区平均" dataKey="全园区平均" dataKey="体温" stroke="#eab308" fill="#eab308" fillOpacity={0.3} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    padding: '12px 16px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">班级对比分析</h3>
              <p className="text-sm text-gray-500">出勤率 vs 照护完成度</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={barCompareData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0fdf4" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} unit="%" />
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
                <Bar dataKey="出勤率" fill="#22c55e" radius={[8, 8, 0, 0]} />
                <Bar dataKey="照护完成度" fill="#eab308" radius={[8, 8, 0, 0]} />
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">今日动态</h3>
              <p className="text-sm text-gray-500">实时运营动态</p>
            </div>
            <button className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
              查看全部
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-4">
            {todayActivities.map((act, idx) => {
              const Icon = act.icon
              return (
                <motion.div
                  key={act.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.05 }}
                  className="flex items-start gap-3 group cursor-pointer"
                >
                  <div className="flex flex-col items-center">
                    <div className={`w-9 h-9 rounded-xl ${act.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    {idx < todayActivities.length - 1 && (
                      <div className="w-px h-6 bg-gray-100 mt-1" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {act.time}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed group-hover:text-primary-700 transition-colors">
                      {act.text}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard

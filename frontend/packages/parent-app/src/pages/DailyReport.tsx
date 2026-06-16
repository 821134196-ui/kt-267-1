import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  UtensilsCrossed,
  Moon,
  Droplets,
  Smile,
  Thermometer,
  Sun,
  Sunset,
  Coffee,
  ChevronRight,
  MessageCircle,
  ThumbsUp,
  Download,
  Share2,
  User,
} from 'lucide-react'
import { useAppStore } from '../store'

interface TimelineItem {
  id: string
  time: string
  type: string
  icon: React.ComponentType<any>
  color: string
  bg: string
  border: string
  text: string
  title: string
  content?: string
  details?: Record<string, string>
  teacherNote?: string
  images?: string[]
}

const timelineData: TimelineItem[] = [
  {
    id: '1',
    time: '08:05',
    type: '晨检',
    icon: Sun,
    color: 'bg-orange-500',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-600',
    title: '晨检通过',
    details: {
      '体温': '36.5℃',
      '手部': '清洁',
      '口腔': '正常',
      '精神状态': '良好',
    },
  },
  {
    id: '2',
    time: '08:30',
    type: '早餐',
    icon: Coffee,
    color: 'bg-amber-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-600',
    title: '早餐时间',
    content: '牛奶、鸡蛋、全麦面包、小番茄',
    details: {
      '进食量': '95%',
      '用餐时长': '25分钟',
      '挑食情况': '无',
    },
    teacherNote: '今天早餐吃得特别香，牛奶全部喝完了，还主动加了一片面包呢~',
  },
  {
    id: '3',
    time: '09:30',
    type: '饮水',
    icon: Droplets,
    color: 'bg-sky-500',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-600',
    title: '第一次饮水',
    details: {
      '饮水量': '150ml',
      '水温': '40℃',
    },
  },
  {
    id: '4',
    time: '10:00',
    type: '如厕',
    icon: Droplets,
    color: 'bg-teal-500',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-600',
    title: '如厕记录',
    details: {
      '类型': '小便',
      '是否自主': '是',
    },
  },
  {
    id: '5',
    time: '11:30',
    type: '午餐',
    icon: UtensilsCrossed,
    color: 'bg-green-500',
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-600',
    title: '午餐时间',
    content: '红烧肉、清炒时蔬、紫菜蛋花汤、米饭',
    details: {
      '进食量': '80%',
      '用餐时长': '35分钟',
      '挑食情况': '蔬菜吃的较少',
    },
    teacherNote: '红烧肉很喜欢吃，蔬菜需要老师鼓励才多吃了几口，下次会注意引导~',
  },
  {
    id: '6',
    time: '12:30',
    type: '午检',
    icon: Thermometer,
    color: 'bg-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-600',
    title: '午检正常',
    details: {
      '体温': '36.6℃',
      '面色': '红润',
      '呼吸': '平稳',
    },
  },
  {
    id: '7',
    time: '12:45',
    type: '午睡',
    icon: Moon,
    color: 'bg-indigo-500',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    text: 'text-indigo-600',
    title: '午睡开始',
    details: {
      '入睡时长': '15分钟',
      '睡姿': '侧卧',
    },
    teacherNote: '今天入睡很快，抱着小恐龙玩偶，15分钟就睡着了，睡得很安稳~',
  },
  {
    id: '8',
    time: '14:45',
    type: '午睡',
    icon: Moon,
    color: 'bg-violet-500',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    text: 'text-violet-600',
    title: '午睡结束',
    details: {
      '睡眠时长': '2小时',
      '睡眠质量': '好',
      '起床状态': '心情好',
    },
  },
  {
    id: '9',
    time: '15:00',
    type: '饮水',
    icon: Droplets,
    color: 'bg-sky-500',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-600',
    title: '第二次饮水',
    details: {
      '饮水量': '180ml',
      '水温': '42℃',
    },
  },
  {
    id: '10',
    time: '15:30',
    type: '情绪',
    icon: Smile,
    color: 'bg-pink-500',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    text: 'text-pink-600',
    title: '情绪观察',
    details: {
      '整体情绪': '愉快',
      '社交情况': '主动参与',
      '活动参与度': '高',
    },
    teacherNote: '下午和小朋友一起搭积木，笑得特别开心，还主动帮助小弟弟捡玩具呢！',
    images: [
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=300&h=300&fit=crop',
    ],
  },
  {
    id: '11',
    time: '17:15',
    type: '离园',
    icon: Sunset,
    color: 'bg-gray-500',
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    text: 'text-gray-600',
    title: '等待接园',
    details: {
      '整理状态': '已整理书包',
      '换洗衣物': '已更换',
      '今日物品': '手工作品×1',
    },
  },
]

const summaryStats = [
  { label: '进食', value: '88%', icon: UtensilsCrossed, color: 'text-amber-500', bg: 'bg-amber-100' },
  { label: '饮水', value: '630ml', icon: Droplets, color: 'text-sky-500', bg: 'bg-sky-100' },
  { label: '午睡', value: '2h', icon: Moon, color: 'text-indigo-500', bg: 'bg-indigo-100' },
  { label: '情绪', value: '优', icon: Smile, color: 'text-pink-500', bg: 'bg-pink-100' },
]

function DailyReport() {
  const navigate = useNavigate()
  const child = useAppStore((s) => s.child)
  const today = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })

  return (
    <div className="pb-6">
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-4 pt-4 pb-6">
        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white/80 text-sm">{today}</p>
              <h2 className="text-xl font-bold mt-0.5">{child?.name} 的今日日报</h2>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                <Share2 size={18} />
              </button>
              <button className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                <Download size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {summaryStats.map((s) => (
              <div key={s.label} className="bg-white/15 rounded-xl p-2.5 text-center">
                <div className={`w-8 h-8 mx-auto rounded-lg ${s.bg} flex items-center justify-center mb-1.5`}>
                  <s.icon size={16} className={s.color} />
                </div>
                <p className="text-lg font-bold leading-none">{s.value}</p>
                <p className="text-[10px] text-white/70 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 -mt-3">
        <div className="relative">
          <div className="absolute left-[30px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-emerald-200 via-emerald-100 to-gray-100 rounded-full" />

          <div className="space-y-4">
            {timelineData.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex gap-3 relative"
              >
                <div className="relative z-10 flex-shrink-0">
                  <div className={`w-[60px] text-center mb-1`}>
                    <span className="text-xs font-mono font-semibold text-gray-400">{item.time}</span>
                  </div>
                  <div className={`w-[60px] flex justify-center`}>
                    <div className={`relative`}>
                      <div className={`w-10 h-10 rounded-2xl ${item.color} flex items-center justify-center text-white shadow-lg shadow-emerald-100`}>
                        <item.icon size={18} />
                      </div>
                      <span className={`absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full ${item.bg} ${item.text} text-[9px] font-bold border ${item.border} whitespace-nowrap`}>
                        {item.type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={`flex-1 rounded-2xl border ${item.border} ${item.bg} p-4`}>
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    {item.title}
                  </h4>

                  {item.content && (
                    <p className="text-sm text-gray-600 mb-3 bg-white/60 rounded-xl px-3 py-2">
                      {item.content}
                    </p>
                  )}

                  {item.details && (
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {Object.entries(item.details).map(([k, v]) => (
                        <div key={k} className="bg-white/60 rounded-xl px-3 py-2">
                          <p className="text-[10px] text-gray-500 mb-0.5">{k}</p>
                          <p className={`text-sm font-semibold ${item.text}`}>{v}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.images && (
                    <div className="mb-3 flex gap-2">
                      {item.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt=""
                          className="w-20 h-20 rounded-xl object-cover border-2 border-white shadow-sm"
                        />
                      ))}
                    </div>
                  )}

                  {item.teacherNote && (
                    <div className="bg-white rounded-2xl p-3 border border-emerald-100">
                      <div className="flex items-start gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white flex-shrink-0">
                          <MessageCircle size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-gray-900">李老师</span>
                            <span className="text-[10px] text-gray-400">刚刚</span>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">{item.teacherNote}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mt-2 pt-2 border-t border-gray-50">
                        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-rose-500 transition-colors">
                          <ThumbsUp size={14} /> <span>感谢</span>
                        </button>
                        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-emerald-600 transition-colors">
                          <MessageCircle size={14} /> <span>回复</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-4 border border-emerald-100"
        >
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-lg flex-shrink-0">
              <User size={22} />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-1">班主任综合评语</h4>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                小宝今天在园表现非常棒！早餐午餐都吃得很好，午睡也很安稳。下午和小伙伴们一起做游戏时特别开心，还主动帮助其他小朋友，是老师的小帮手呢~ 继续加油哦！
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">李</div>
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">王</div>
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">张</div>
                  </div>
                  <span className="text-xs text-gray-500">李老师、王老师、张老师</span>
                </div>
                <button className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-medium shadow-md hover:shadow-lg transition-shadow flex items-center gap-1">
                  <ThumbsUp size={12} /> 点赞老师
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-4 flex gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 h-12 rounded-2xl bg-white border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors flex items-center justify-center gap-1.5"
          >
            <ChevronRight size={18} className="rotate-180" /> 返回
          </button>
          <button className="flex-1 h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium shadow-lg shadow-emerald-200 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5">
            <MessageCircle size={18} /> 联系老师
          </button>
        </div>
      </div>
    </div>
  )
}

export default DailyReport

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  UtensilsCrossed,
  Moon,
  Droplets,
  Heart,
  Smile,
  Thermometer,
  ChevronRight,
  AlertCircle,
  Megaphone,
  CreditCard,
  Camera,
  Heart as HeartIcon,
  MessageSquare,
  Calendar,
  ClipboardList,
  FileText,
  Shield,
  BarChart3,
} from 'lucide-react'
import { useAppStore } from '../store'

const careItems = [
  { icon: UtensilsCrossed, label: '早餐', value: 95, total: 100, color: 'bg-orange-500', bg: 'bg-orange-50', text: 'text-orange-600', desc: '吃光了' },
  { icon: UtensilsCrossed, label: '午餐', value: 80, total: 100, color: 'bg-amber-500', bg: 'bg-amber-50', text: 'text-amber-600', desc: '吃了大半' },
  { icon: Moon, label: '午睡', value: 100, total: 100, color: 'bg-indigo-500', bg: 'bg-indigo-50', text: 'text-indigo-600', desc: '睡了2小时' },
  { icon: Droplets, label: '饮水', value: 75, total: 100, color: 'bg-sky-500', bg: 'bg-sky-50', text: 'text-sky-600', desc: '5杯水' },
  { icon: Smile, label: '情绪', value: 100, total: 100, color: 'bg-pink-500', bg: 'bg-pink-50', text: 'text-pink-600', desc: '很开心' },
  { icon: Thermometer, label: '体温', value: 100, total: 100, color: 'bg-red-400', bg: 'bg-red-50', text: 'text-red-500', desc: '36.5℃' },
]

const recentPhotos = [
  { id: 1, url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=400&fit=crop', likes: 12, desc: '户外活动时间' },
  { id: 2, url: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&h=400&fit=crop', likes: 8, desc: '手工课作品' },
  { id: 3, url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop', likes: 15, desc: '和小朋友们玩耍' },
]

const reminders = [
  { icon: AlertCircle, title: '健康提醒', content: '明天需要带换洗衣物', type: 'health', bg: 'bg-red-50', iconBg: 'bg-red-500' },
  { icon: Megaphone, title: '园所公告', content: '下周五举办亲子运动会', type: 'notice', bg: 'bg-blue-50', iconBg: 'bg-blue-500' },
  { icon: CreditCard, title: '缴费提醒', content: '本月托费待缴 ¥3,800', type: 'payment', bg: 'bg-amber-50', iconBg: 'bg-amber-500', link: '/payment' },
]

const quickActions = [
  { icon: Calendar, label: '请假', path: '/leave', color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50' },
  { icon: ClipboardList, label: '日报', path: '/daily-report', color: 'from-emerald-400 to-green-600', bg: 'bg-emerald-50' },
  { icon: FileText, label: '健康', path: '/health', color: 'from-rose-400 to-pink-600', bg: 'bg-rose-50' },
  { icon: Shield, label: '接送', path: '/pickup', color: 'from-purple-400 to-violet-600', bg: 'bg-purple-50' },
  { icon: BarChart3, label: '问卷', path: '/surveys', color: 'from-amber-400 to-orange-600', bg: 'bg-amber-50' },
  { icon: MessageSquare, label: '消息', path: '/messages', color: 'from-cyan-400 to-teal-600', bg: 'bg-cyan-50' },
]

const statusConfig = {
  'at-school': { label: '在园中', color: 'text-emerald-600', bg: 'bg-emerald-100', dot: 'bg-emerald-500', pulse: 'animate-ping' },
  'leave': { label: '请假中', color: 'text-amber-600', bg: 'bg-amber-100', dot: 'bg-amber-500', pulse: '' },
  'left': { label: '已离园', color: 'text-gray-500', bg: 'bg-gray-100', dot: 'bg-gray-400', pulse: '' },
}

function Home() {
  const navigate = useNavigate()
  const child = useAppStore((s) => s.child)
  const [photoIndex, setPhotoIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIndex((i) => (i + 1) % recentPhotos.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  if (!child) return null

  const status = statusConfig[child.status]

  return (
    <div className="px-4 py-4 pb-6 space-y-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative rounded-3xl p-5 text-white overflow-hidden bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 shadow-xl shadow-emerald-200"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative flex items-start gap-4">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-3xl bg-white flex items-center justify-center text-5xl shadow-lg"
          >
            {child.avatar}
          </motion.div>

          <div className="flex-1 pt-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold">{child.name}</h2>
              <div className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${status.bg} ${status.color} text-xs font-medium`}>
                <span className={`w-2 h-2 rounded-full ${status.dot} ${status.pulse}`} />
                {status.label}
              </div>
            </div>
            <p className="text-white/80 text-sm mb-2">{child.className}</p>
            <div className="flex items-center gap-1 text-white/70 text-xs">
              <span>入园：{child.joinTime}</span>
            </div>
          </div>
        </div>

        <div className="relative mt-5 pt-4 border-t border-white/20">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-2xl font-bold">8:05</p>
              <p className="text-white/70 text-xs">入园时间</p>
            </div>
            <div className="border-x border-white/20">
              <p className="text-2xl font-bold">36.5°</p>
              <p className="text-white/70 text-xs">晨检体温</p>
            </div>
            <div>
              <p className="text-2xl font-bold">17:30</p>
              <p className="text-white/70 text-xs">预计离园</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="grid grid-cols-6 gap-2">
          {quickActions.map((action, i) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 + i * 0.05 }}
              onClick={() => navigate(action.path)}
              className="flex flex-col items-center gap-1.5 p-2 rounded-2xl hover:bg-gray-100 active:bg-gray-200 transition-colors"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center text-white shadow-md`}>
                <action.icon size={22} />
              </div>
              <span className="text-[11px] text-gray-600 font-medium">{action.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-gradient-to-b from-emerald-400 to-green-500" />
            今日照护摘要
          </h3>
          <button
            onClick={() => navigate('/daily-report')}
            className="text-xs text-emerald-600 flex items-center gap-0.5 hover:text-emerald-700 font-medium"
          >
            查看详情 <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {careItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.25 + i * 0.04 }}
              className={`${item.bg} rounded-2xl p-3`}
            >
              <div className={`w-9 h-9 rounded-xl bg-white flex items-center justify-center mb-2 ${item.text}`}>
                <item.icon size={18} />
              </div>
              <p className={`text-xs font-semibold ${item.text} mb-1`}>{item.label}</p>
              <div className="w-full h-1.5 bg-white/80 rounded-full overflow-hidden mb-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.value}%` }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
                  className={`h-full ${item.color} rounded-full`}
                />
              </div>
              <p className="text-[10px] text-gray-500 truncate">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-gradient-to-b from-pink-400 to-rose-500" />
            今日精彩瞬间
          </h3>
          <button
            onClick={() => navigate('/album')}
            className="text-xs text-pink-600 flex items-center gap-0.5 hover:text-pink-700 font-medium"
          >
            全部相册 <ChevronRight size={14} />
          </button>
        </div>

        <div className="relative overflow-hidden rounded-2xl">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${photoIndex * 100}%)` }}
          >
            {recentPhotos.map((photo) => (
              <div key={photo.id} className="w-full flex-shrink-0 relative aspect-[4/3]">
                <img src={photo.url} alt={photo.desc} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 flex items-end justify-between">
                  <span className="text-white text-sm font-medium">{photo.desc}</span>
                  <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    <HeartIcon size={14} className="text-white fill-white" />
                    <span className="text-white text-xs font-medium">{photo.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {recentPhotos.map((_, i) => (
              <button
                key={i}
                onClick={() => setPhotoIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === photoIndex ? 'w-4 bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>

          <button className="absolute top-2 right-2 w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/40 transition-colors">
            <Camera size={18} />
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.45 }}
        className="space-y-3"
      >
        <h3 className="font-semibold text-gray-900 flex items-center gap-2 px-1">
          <span className="w-1 h-4 rounded-full bg-gradient-to-b from-amber-400 to-orange-500" />
          重要提醒
        </h3>

        {reminders.map((r, i) => (
          <motion.button
            key={r.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
            onClick={() => r.link && navigate(r.link)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl ${r.bg} active:scale-[0.99] transition-transform`}
          >
            <div className={`w-11 h-11 rounded-2xl ${r.iconBg} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
              <r.icon size={20} />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-gray-900 mb-0.5">{r.title}</p>
              <p className="text-xs text-gray-600">{r.content}</p>
            </div>
            <ChevronRight size={18} className="text-gray-400 flex-shrink-0" />
          </motion.button>
        ))}
      </motion.div>
    </div>
  )
}

export default Home

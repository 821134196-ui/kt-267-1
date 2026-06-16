import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  User,
  Megaphone,
  AlertTriangle,
  ChevronRight,
  Search,
  CheckCheck,
  Trash2,
  MoreHorizontal,
  MessageSquare,
  Calendar,
  CreditCard,
  Heart,
  Clock,
  FileText,
} from 'lucide-react'

type TabType = 'system' | 'teacher' | 'notice' | 'alert'

const tabs: { key: TabType; label: string; icon: React.ComponentType<any>; color: string; gradient: string }[] = [
  { key: 'system', label: '系统通知', icon: Bell, color: 'text-emerald-600', gradient: 'from-emerald-400 to-green-500' },
  { key: 'teacher', label: '教师私信', icon: User, color: 'text-sky-600', gradient: 'from-sky-400 to-blue-500' },
  { key: 'notice', label: '公告推送', icon: Megaphone, color: 'text-violet-600', gradient: 'from-violet-400 to-purple-500' },
  { key: 'alert', label: '异常警报', icon: AlertTriangle, color: 'text-rose-600', gradient: 'from-rose-400 to-red-500' },
]

interface Message {
  id: number
  title: string
  content: string
  time: string
  unread: boolean
  avatar?: string
  tag?: string
  iconBg: string
  action?: { label: string; path: string }
}

const messagesData: Record<TabType, Message[]> = {
  system: [
    { id: 1, title: '日报已发布', content: '小宝9月15日的在园日报已发布，快来查看吧~', time: '18:30', unread: true, iconBg: 'bg-emerald-500', tag: '日报', action: { label: '查看', path: '/daily-report' } },
    { id: 2, title: '相册更新', content: '今日上传了8张新照片，看看宝贝在园的精彩瞬间', time: '16:45', unread: true, iconBg: 'bg-pink-500', tag: '相册', action: { label: '查看', path: '/album' } },
    { id: 3, title: '健康档案更新', content: '9月体检数据已录入，查看生长发育曲线', time: '昨天', unread: false, iconBg: 'bg-rose-500', tag: '健康', action: { label: '查看', path: '/health' } },
    { id: 4, title: '请假审批通过', content: '您提交的请假申请(9/10-9/12)已审批通过', time: '2天前', unread: false, iconBg: 'bg-amber-500', tag: '请假' },
  ],
  teacher: [
    { id: 5, title: '李老师', content: '小宝妈妈您好，今天小宝在园表现特别棒，午餐吃了两大碗呢！', time: '17:20', unread: true, avatar: '李', iconBg: 'bg-sky-500' },
    { id: 6, title: '王老师', content: '明天记得带换洗衣物哦，下午有手工课可能会弄脏~', time: '12:15', unread: true, avatar: '王', iconBg: 'bg-violet-500' },
    { id: 7, title: '张老师', content: '好的收到，我们会注意的，谢谢您的提醒！', time: '昨天', unread: false, avatar: '张', iconBg: 'bg-amber-500' },
    { id: 8, title: '李老师', content: '小宝妈妈您好，关于小宝的过敏情况想和您再确认一下...', time: '3天前', unread: false, avatar: '李', iconBg: 'bg-sky-500' },
  ],
  notice: [
    { id: 9, title: '【重要】下周五亲子运动会', content: '各位家长您好！我园将于9月27日(周五)上午9:00举办秋季亲子运动会，请每位幼儿至少有一位家长陪同参加...', time: '09-14', unread: true, iconBg: 'bg-violet-500', tag: '活动通知' },
    { id: 10, title: '9月缴费通知', content: '本月托费共计¥3,800，请于9月20日前完成缴费，感谢配合~', time: '09-10', unread: true, iconBg: 'bg-orange-500', tag: '缴费', action: { label: '去缴费', path: '/payment' } },
    { id: 11, title: '中秋放假安排', content: '9月15日-9月17日放假调休，9月18日(周三)正常入园，请家长提前做好安排。', time: '09-08', unread: false, iconBg: 'bg-amber-500', tag: '放假通知' },
    { id: 12, title: '新学期家长会', content: '诚邀各位家长参加9月5日(周四)晚19:00的新学期家长会...', time: '09-02', unread: false, iconBg: 'bg-blue-500', tag: '家长会' },
  ],
  alert: [
    { id: 13, title: '⚠️ 体温异常提醒', content: '晨检发现小宝体温37.8℃，建议接回休息观察，请尽快联系保健老师。', time: '09-15 08:15', unread: true, iconBg: 'bg-rose-500', tag: '紧急' },
    { id: 14, title: '⚠️ 未按时入园', content: '今日上午9:30小宝仍未入园，如已请假请忽略此消息。', time: '09-12 09:30', unread: false, iconBg: 'bg-red-500', tag: '考勤' },
  ],
}

function Messages() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<TabType>('system')
  const [searchMode, setSearchMode] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [msgState, setMsgState] = useState(messagesData)

  const totalUnread = Object.values(msgState).flat().filter((m) => m.unread).length
  const currentMessages = msgState[activeTab]

  function markAllRead() {
    setMsgState((prev) => {
      const next = { ...prev }
      next[activeTab] = next[activeTab].map((m) => ({ ...m, unread: false }))
      return next
    })
  }

  function markAsRead(id: number) {
    setMsgState((prev) => {
      const next = { ...prev }
      next[activeTab] = next[activeTab].map((m) => (m.id === id ? { ...m, unread: false } : m))
      return next
    })
  }

  const filteredMessages = currentMessages.filter(
    (m) =>
      !searchText ||
      m.title.includes(searchText) ||
      m.content.includes(searchText),
  )

  const unreadByTab = (tab: TabType) => msgState[tab].filter((m) => m.unread).length

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2 bg-white border-b border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          {searchMode ? (
            <div className="flex-1 flex items-center gap-2">
              <div className="flex-1 relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索消息..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  autoFocus
                  className="w-full h-10 pl-10 pr-4 rounded-xl bg-gray-50 border-2 border-emerald-400 text-sm outline-none"
                />
              </div>
              <button
                onClick={() => {
                  setSearchMode(false)
                  setSearchText('')
                }}
                className="px-3 py-2 text-sm text-gray-600"
              >
                取消
              </button>
            </div>
          ) : (
            <>
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-lg font-bold text-gray-900">消息中心</h2>
                  {totalUnread > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
                      {totalUnread}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setSearchMode(true)}
                className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
              >
                <Search size={18} />
              </button>
              <button
                onClick={markAllRead}
                className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
                title="全部已读"
              >
                <CheckCheck size={18} />
              </button>
            </>
          )}
        </div>

        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {tabs.map((tab) => {
            const unread = unreadByTab(tab.key)
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 relative py-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1 ${
                  activeTab === tab.key
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon size={13} />
                <span>{tab.label.replace('通知', '').replace('推送', '').replace('警报', '')}</span>
                {unread > 0 && (
                  <span
                    className={`absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-bold text-white flex items-center justify-center bg-gradient-to-r ${tab.gradient}`}
                  >
                    {unread > 99 ? '99+' : unread}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
        <AnimatePresence mode="popLayout">
          {filteredMessages.map((msg, i) => (
            <motion.div
              key={msg.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              onClick={() => {
                markAsRead(msg.id)
                msg.action && navigate(msg.action.path)
              }}
              className={`relative bg-white rounded-2xl p-4 border transition-all active:scale-[0.99] cursor-pointer ${
                msg.unread ? 'border-emerald-200 shadow-soft bg-gradient-to-br from-white to-emerald-50/30' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              {msg.unread && (
                <span className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-200" />
              )}

              <div className="flex gap-3">
                <div className="relative flex-shrink-0">
                  {msg.avatar ? (
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tabs.find((t) => t.key === activeTab)?.gradient} flex items-center justify-center text-white font-bold text-lg shadow-md`}
                    >
                      {msg.avatar}
                    </div>
                  ) : (
                    <div
                      className={`w-12 h-12 rounded-2xl ${msg.iconBg} flex items-center justify-center text-white shadow-md`}
                    >
                      {activeTab === 'system' && <Bell size={20} />}
                      {activeTab === 'notice' && <Megaphone size={20} />}
                      {activeTab === 'alert' && <AlertTriangle size={20} />}
                    </div>
                  )}
                  {msg.tag && (
                    <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-md bg-white border border-gray-100 text-[9px] font-bold text-gray-600 shadow-sm">
                      {msg.tag}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0 pr-6">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-semibold text-gray-900 text-sm truncate">{msg.title}</h4>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-2">
                    {msg.content}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <Clock size={11} />
                      {msg.time}
                    </span>
                    {msg.action ? (
                      <span className={`text-[11px] font-semibold flex items-center gap-0.5 ${tabs.find((t) => t.key === activeTab)?.color}`}>
                        {msg.action.label}
                        <ChevronRight size={12} />
                      </span>
                    ) : activeTab === 'teacher' ? (
                      <span className="text-[11px] font-semibold text-sky-600 flex items-center gap-0.5">
                        回复
                        <MessageSquare size={12} />
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredMessages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <Bell size={36} className="text-gray-300" />
            </div>
            <p className="text-gray-500 text-sm mb-1">暂无消息</p>
            <p className="text-gray-400 text-xs">有新消息将第一时间通知您</p>
          </motion.div>
        )}

        <div className="pt-4 space-y-3">
          <h4 className="text-xs font-bold text-gray-400 px-1">常用功能</h4>
          <div className="grid grid-cols-4 gap-2">
            {[
              { icon: Calendar, label: '请假', path: '/leave', color: 'from-blue-400 to-blue-600' },
              { icon: FileText, label: '日报', path: '/daily-report', color: 'from-emerald-400 to-green-600' },
              { icon: CreditCard, label: '缴费', path: '/payment', color: 'from-amber-400 to-orange-600' },
              { icon: Heart, label: '健康', path: '/health', color: 'from-rose-400 to-pink-600' },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 transition-colors active:scale-95"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-sm`}>
                  <item.icon size={18} />
                </div>
                <span className="text-[11px] text-gray-600 font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Messages

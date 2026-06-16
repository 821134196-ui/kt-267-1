import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ClipboardList,
  ChevronRight,
  CheckCircle,
  Clock,
  Star,
  Send,
  ArrowLeft,
  Check,
  Award,
  Calendar,
  FileText,
  BarChart3,
} from 'lucide-react'

interface Survey {
  id: number
  title: string
  description: string
  progress?: number
  reward?: string
  deadline: string
  questionsCount: number
  estimatedTime: string
  status: 'ongoing' | 'completed' | 'expired'
  tag?: string
  tagColor?: string
}

const surveys: Survey[] = [
  { id: 1, title: '9月伙食满意度调查', description: '请您对本月的餐食搭配、口味、卫生等方面进行评价', progress: 35, reward: '50积分', deadline: '2024-09-30', questionsCount: 12, estimatedTime: '5分钟', status: 'ongoing', tag: '热门', tagColor: 'bg-rose-500' },
  { id: 2, title: '新学期教师教学反馈', description: '了解您对孩子班级教师教学工作的满意程度', progress: 68, reward: '30积分', deadline: '2024-09-25', questionsCount: 10, estimatedTime: '4分钟', status: 'ongoing' },
  { id: 3, title: '课后服务需求调研', description: '我们计划开设课后兴趣班，请填写您的意向和建议', reward: '80积分', deadline: '2024-10-05', questionsCount: 15, estimatedTime: '8分钟', status: 'ongoing', tag: '新', tagColor: 'bg-emerald-500' },
  { id: 4, title: '8月家长满意度问卷', description: '感谢您的参与！您的反馈对我们非常重要', deadline: '2024-08-31', questionsCount: 12, estimatedTime: '5分钟', status: 'completed' },
  { id: 5, title: '暑期活动安排调研', description: '调查结果已汇总，感谢所有家长的参与！', deadline: '2024-07-31', questionsCount: 8, estimatedTime: '3分钟', status: 'completed' },
  { id: 6, title: '春季运动会意见征集', description: '问卷已结束，活动办得很成功！', deadline: '2024-05-30', questionsCount: 6, estimatedTime: '3分钟', status: 'expired' },
]

interface Question {
  id: number
  type: 'single' | 'multiple' | 'rating' | 'text'
  title: string
  options?: string[]
  required?: boolean
}

const mockQuestions: Question[] = [
  { id: 1, type: 'rating', title: '总体来说，您对本月伙食的满意度是？', required: true },
  { id: 2, type: 'single', title: '您认为孩子最喜欢的餐食类型是？', options: ['主食类（米饭/面条等）', '荤菜类', '素菜类', '汤羹类', '点心水果'], required: true },
  { id: 3, type: 'multiple', title: '您认为以下哪些方面需要改进？（可多选）', options: ['菜品种类', '口味咸淡', '荤素搭配', '营养均衡', '外观摆盘', '用餐氛围'], required: false },
  { id: 4, type: 'single', title: '孩子回家后是否会说肚子饿？', options: ['经常会', '偶尔会', '很少', '从不'], required: true },
  { id: 5, type: 'text', title: '您对伙食方面的其他建议或意见：', required: false },
]

function Surveys() {
  const [activeTab, setActiveTab] = useState<'ongoing' | 'completed'>('ongoing')
  const [viewingSurvey, setViewingSurvey] = useState<Survey | null>(null)
  const [answers, setAnswers] = useState<Record<number, any>>({})
  const [submitting, setSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const filteredSurveys = surveys.filter(
    (s) => (activeTab === 'ongoing' ? s.status === 'ongoing' : s.status !== 'ongoing'),
  )

  function startSurvey(survey: Survey) {
    if (survey.status === 'ongoing') {
      setViewingSurvey(survey)
      setAnswers({})
    }
  }

  function handleSubmit() {
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        setViewingSurvey(null)
        setActiveTab('completed')
      }, 2500)
    }, 1500)
  }

  const canSubmit = mockQuestions.filter((q) => q.required).every((q) => answers[q.id] !== undefined)

  return (
    <div className="flex flex-col h-full">
      <AnimatePresence mode="wait">
        {viewingSurvey ? (
          <motion.div key="detail" initial={{ opacity: 1 }} className="flex flex-col h-full">
            <div className="px-4 pt-4 pb-3 bg-white border-b border-gray-100 flex items-center gap-3">
              <button
                onClick={() => setViewingSurvey(null)}
                className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors -ml-2"
              >
                <ArrowLeft size={18} className="text-gray-700" />
              </button>
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-gray-900 truncate">{viewingSurvey.title}</h2>
                <p className="text-[11px] text-gray-500">共{viewingSurvey.questionsCount}题 · 约{viewingSurvey.estimatedTime}</p>
              </div>
              <Award size={20} className="text-amber-500" />
            </div>

            <div className="px-4 py-3 bg-gradient-to-r from-amber-50 to-yellow-50 border-b border-amber-100">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-amber-800">
                  完成可获得 <strong className="text-amber-600">{viewingSurvey.reward}</strong>
                </span>
                <span className="text-[11px] text-amber-700 flex items-center gap-1">
                  <Clock size={11} /> 截止 {viewingSurvey.deadline}
                </span>
              </div>
              <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-amber-100">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((Object.keys(answers).length / mockQuestions.filter((q) => q.required).length) * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5 pb-32">
              <p className="text-sm text-gray-600 leading-relaxed bg-white rounded-2xl p-4 border border-gray-100">
                💡 <strong className="text-gray-800">问卷说明：</strong>
                {viewingSurvey.description}
              </p>

              {mockQuestions.map((q, qi) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: qi * 0.06 }}
                  className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
                >
                  <div className="flex items-start gap-2 mb-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                      {qi + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 leading-relaxed">
                        {q.title}
                        {q.required && <span className="text-rose-500 ml-1">*</span>}
                      </p>
                    </div>
                  </div>

                  {q.type === 'rating' && (
                    <div className="flex justify-between items-start gap-1 py-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setAnswers({ ...answers, [q.id]: star })}
                          className="flex flex-col items-center gap-1 flex-1 group"
                        >
                          <Star
                            size={32}
                            className={`transition-all ${
                              answers[q.id] >= star
                                ? 'text-amber-400 fill-amber-400 scale-110'
                                : 'text-gray-200 group-hover:text-amber-200 group-hover:scale-105'
                            }`}
                          />
                          <span className={`text-[9px] font-medium leading-tight text-center ${answers[q.id] === star ? 'text-amber-600' : 'text-gray-400'}`}>
                            {['非常不\n满意', '不满意', '一般', '满意', '非常\n满意'][star - 1]}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {q.type === 'single' && q.options && (
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => {
                        const selected = answers[q.id] === oi
                        return (
                          <button
                            key={oi}
                            onClick={() => setAnswers({ ...answers, [q.id]: oi })}
                            className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-all text-left ${
                              selected
                                ? 'bg-violet-50 border-violet-400 shadow-sm'
                                : 'bg-gray-50 border-transparent hover:bg-gray-100'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                selected ? 'border-violet-500 bg-violet-500' : 'border-gray-300'
                              }`}
                            >
                              {selected && <Check size={12} className="text-white" />}
                            </div>
                            <span className={`text-sm ${selected ? 'text-violet-800 font-semibold' : 'text-gray-700'}`}>
                              {opt}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {q.type === 'multiple' && q.options && (
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => {
                        const selected = (answers[q.id] || []).includes(oi)
                        const current = answers[q.id] || []
                        return (
                          <button
                            key={oi}
                            onClick={() => {
                              const next = selected ? current.filter((x: number) => x !== oi) : [...current, oi]
                              setAnswers({ ...answers, [q.id]: next })
                            }}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                              selected
                                ? 'bg-emerald-50 border-emerald-400 shadow-sm'
                                : 'bg-gray-50 border-transparent hover:bg-gray-100'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                selected ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300'
                              }`}
                            >
                              {selected && <Check size={12} className="text-white" />}
                            </div>
                            <span className={`text-sm ${selected ? 'text-emerald-800 font-semibold' : 'text-gray-700'}`}>
                              {opt}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {q.type === 'text' && (
                    <textarea
                      value={answers[q.id] || ''}
                      onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                      placeholder="请在此输入您的意见或建议..."
                      rows={4}
                      className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-violet-400 focus:bg-white text-sm outline-none transition-all resize-none"
                    />
                  )}
                </motion.div>
              ))}
            </div>

            <div
              className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 safe-bottom z-20"
              style={{ maxWidth: 375, margin: '0 auto' }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">
                  已回答 <strong className="text-violet-600">{Object.keys(answers).length}</strong>/{mockQuestions.filter((q) => q.required).length} 必答题
                </span>
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !canSubmit}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-200 disabled:opacity-50 disabled:shadow-none active:scale-[0.98] transition-all flex items-center gap-2"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      提交中
                    </>
                  ) : (
                    <>
                      <Send size={16} /> 提交问卷
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="list" initial={{ opacity: 1 }} className="flex flex-col h-full">
            <div className="px-4 pt-4 pb-2 bg-white border-b border-gray-100">
              <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setActiveTab('ongoing')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === 'ongoing' ? 'bg-white text-violet-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <ClipboardList size={15} /> 进行中
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-bold">
                    {surveys.filter((s) => s.status === 'ongoing').length}
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('completed')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === 'completed' ? 'bg-white text-violet-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <CheckCircle size={15} /> 已完成
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 pb-6">
              {filteredSurveys.map((survey, i) => (
                <motion.div
                  key={survey.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => startSurvey(survey)}
                  className={`relative bg-white rounded-3xl p-4 shadow-sm border transition-all active:scale-[0.99] cursor-pointer ${
                    survey.status === 'ongoing'
                      ? 'border-gray-100 hover:border-violet-200 hover:shadow-md'
                      : 'border-gray-100 opacity-90'
                  }`}
                >
                  {survey.tag && (
                    <span className={`absolute top-4 right-4 px-2 py-0.5 rounded-full text-white text-[10px] font-bold shadow-md ${survey.tagColor}`}>
                      {survey.tag}
                    </span>
                  )}

                  <div className="flex items-start gap-3 mb-3 pr-16">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0 ${
                        survey.status === 'ongoing'
                          ? 'bg-gradient-to-br from-violet-400 via-purple-500 to-indigo-600 text-white'
                          : survey.status === 'completed'
                          ? 'bg-gradient-to-br from-emerald-400 to-green-500 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {survey.status === 'completed' ? <CheckCircle size={22} /> : <FileText size={22} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 mb-1 line-clamp-1">{survey.title}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-2">{survey.description}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-[10px] font-medium flex items-center gap-1">
                          <FileText size={10} /> {survey.questionsCount}题
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-[10px] font-medium flex items-center gap-1">
                          <Clock size={10} /> {survey.estimatedTime}
                        </span>
                        {survey.reward && survey.status === 'ongoing' && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-bold flex items-center gap-1 border border-amber-100">
                            <Award size={10} /> {survey.reward}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {survey.progress !== undefined && survey.status === 'ongoing' && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-gray-500">全园参与进度</span>
                        <span className="font-bold text-violet-600">{survey.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
                          style={{ width: `${survey.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <Calendar size={11} /> 截止：{survey.deadline}
                    </span>
                    <span
                      className={`text-xs font-semibold flex items-center gap-0.5 ${
                        survey.status === 'ongoing'
                          ? 'text-violet-600'
                          : survey.status === 'completed'
                          ? 'text-emerald-600'
                          : 'text-gray-400'
                      }`}
                    >
                      {survey.status === 'ongoing' ? '去填写' : survey.status === 'completed' ? '已完成' : '已过期'}
                      <ChevronRight size={12} />
                    </span>
                  </div>
                </motion.div>
              ))}

              {filteredSurveys.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <BarChart3 size={36} className="text-gray-300" />
                  </div>
                  <p className="text-gray-500 text-sm">暂无问卷</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            style={{ maxWidth: 375, left: '50%', transform: 'translateX(-50%)' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl p-6 mx-8 text-center shadow-2xl"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center mb-4 shadow-lg shadow-amber-200">
                <Award size={36} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">提交成功！</h3>
              <p className="text-sm text-gray-500 mb-2">感谢您的宝贵反馈</p>
              <p className="text-xs text-amber-600 font-semibold flex items-center justify-center gap-1">
                <Star size={12} className="fill-amber-500 text-amber-500" />
                获得 50 积分奖励
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Surveys

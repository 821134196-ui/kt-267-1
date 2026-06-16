import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CreditCard,
  Calendar,
  ChevronRight,
  CheckCircle,
  FileText,
  Receipt,
  Download,
  AlertCircle,
  Check,
  Clock,
  Info,
  HelpCircle,
  Phone,
  MessageSquare,
  ArrowRight,
  Wallet,
  Banknote,
  Building2,
} from 'lucide-react'

interface PendingBill {
  id: number
  title: string
  period: string
  items: { name: string; amount: number }[]
  total: number
  dueDate: string
  daysLeft: number
  discount?: { label: string; amount: number }
}

interface HistoryBill {
  id: number
  title: string
  period: string
  amount: number
  payTime: string
  method: string
  status: 'paid' | 'refunded' | 'partial'
  orderNo: string
}

const pendingBills: PendingBill[] = [
  {
    id: 1,
    title: '2024年9月托费',
    period: '2024.09.01 - 2024.09.30',
    items: [
      { name: '保教费', amount: 2800 },
      { name: '伙食费', amount: 660 },
      { name: '材料费', amount: 340 },
    ],
    total: 3800,
    dueDate: '2024-09-20',
    daysLeft: 5,
    discount: { label: '早鸟优惠', amount: 100 },
  },
  {
    id: 2,
    title: '秋季兴趣班费用',
    period: '2024.09.15 - 2024.12.15',
    items: [
      { name: '绘画班（12次）', amount: 960 },
      { name: '舞蹈班（12次）', amount: 1080 },
    ],
    total: 2040,
    dueDate: '2024-09-15',
    daysLeft: 0,
  },
]

const historyBills: HistoryBill[] = [
  { id: 101, title: '2024年8月托费', period: '2024.08', amount: 3800, payTime: '2024-08-15 09:23', method: '微信支付', status: 'paid', orderNo: 'TC20240815000123' },
  { id: 102, title: '夏季校服费', period: '2024.07', amount: 480, payTime: '2024-07-20 16:45', method: '支付宝', status: 'paid', orderNo: 'TC20240720000089' },
  { id: 103, title: '2024年7月托费', period: '2024.07', amount: 3800, payTime: '2024-07-12 11:08', method: '银行转账', status: 'paid', orderNo: 'TC20240712000045' },
  { id: 104, title: '暑期夏令营', period: '2024.07', amount: 2600, payTime: '2024-06-28 14:30', method: '微信支付', status: 'refunded', orderNo: 'TC20240628000210' },
  { id: 105, title: '2024年春季学期托费', period: '2024.02-06', amount: 19000, payTime: '2024-02-15 09:15', method: '银行转账', status: 'paid', orderNo: 'TC20240215000001' },
]

const paymentMethods = [
  { id: 'wechat', label: '微信支付', icon: '💚', desc: '推荐使用，即时到账', color: 'from-green-400 to-emerald-500', border: 'border-green-200' },
  { id: 'alipay', label: '支付宝', icon: '💙', desc: '支持花呗分期', color: 'from-sky-400 to-blue-500', border: 'border-sky-200' },
  { id: 'bank', label: '银行转账', icon: '🏦', desc: '对公账户转账', color: 'from-amber-400 to-orange-500', border: 'border-amber-200' },
]

const statusConfig = {
  paid: { label: '已支付', color: 'text-emerald-600', bg: 'bg-emerald-50', dot: 'bg-emerald-500' },
  refunded: { label: '已退款', color: 'text-amber-600', bg: 'bg-amber-50', dot: 'bg-amber-500' },
  partial: { label: '部分支付', color: 'text-blue-600', bg: 'bg-blue-50', dot: 'bg-blue-500' },
}

function Payment() {
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending')
  const [selectedBill, setSelectedBill] = useState<PendingBill | null>(null)
  const [selectedMethod, setSelectedMethod] = useState('wechat')
  const [paying, setPaying] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  function handlePay() {
    if (!selectedBill) return
    setPaying(true)
    setTimeout(() => {
      setPaying(false)
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        setSelectedBill(null)
        setActiveTab('history')
      }, 2500)
    }, 2000)
  }

  const totalPending = pendingBills.reduce((s, b) => s + b.total - (b.discount?.amount || 0), 0)

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 bg-gradient-to-b from-emerald-500 to-teal-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold mb-1">费用中心</h2>
            <p className="text-white/80 text-xs">清晰透明，安心缴费</p>
          </div>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-white/25 transition-colors">
              <HelpCircle size={18} />
            </button>
            <button className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-white/25 transition-colors">
              <Receipt size={18} />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/15 backdrop-blur-md rounded-3xl p-4 border border-white/20"
        >
          <div className="flex items-center gap-2 mb-1 text-white/80 text-xs">
            <Wallet size={14} /> 待缴总金额
          </div>
          <div className="flex items-baseline gap-1 mb-3">
            <span className="text-sm">¥</span>
            <span className="text-4xl font-bold tracking-tight">{totalPending.toLocaleString()}</span>
            <span className="text-sm text-white/60">.00</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('pending')}
              className="flex-1 h-10 rounded-xl bg-white text-emerald-600 text-sm font-semibold shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
            >
              <CreditCard size={15} /> 立即缴费
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className="flex-1 h-10 rounded-xl bg-white/15 backdrop-blur-sm text-white text-sm font-semibold border border-white/30 hover:bg-white/25 transition-colors flex items-center justify-center gap-1.5"
            >
              <FileText size={15} /> 缴费记录
            </button>
          </div>
        </motion.div>
      </div>

      <div className="px-4 -mt-3">
        <div className="flex gap-1 bg-white rounded-2xl p-1 shadow-md border border-gray-100">
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'pending'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <AlertCircle size={14} /> 待缴费
            {pendingBills.length > 0 && (
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${activeTab === 'pending' ? 'bg-white/25' : 'bg-rose-100 text-rose-600'}`}>
                {pendingBills.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'history'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Clock size={14} /> 历史记录
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto mt-3">
        <AnimatePresence mode="wait">
          {activeTab === 'pending' ? (
            <motion.div
              key="pending"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="px-4 py-2 pb-6 space-y-3"
            >
              {pendingBills.map((bill, i) => (
                <motion.div
                  key={bill.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setSelectedBill(bill)}
                  className="relative bg-white rounded-3xl p-4 shadow-sm border border-gray-100 active:scale-[0.99] cursor-pointer hover:border-emerald-200 hover:shadow-md transition-all"
                >
                  {bill.daysLeft <= 1 && bill.daysLeft >= 0 && (
                    <span className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold shadow-sm flex items-center gap-1 animate-pulse">
                      <Clock size={9} /> {bill.daysLeft === 0 ? '今天截止' : `${bill.daysLeft}天后截止`}
                    </span>
                  )}

                  <div className="flex items-start justify-between mb-3 pr-20">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{bill.title}</h4>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <Calendar size={11} /> {bill.period}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-3 mb-3 space-y-1.5">
                    {bill.items.map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{item.name}</span>
                        <span className="font-medium text-gray-900">¥{item.amount.toLocaleString()}</span>
                      </div>
                    ))}
                    {bill.discount && (
                      <div className="flex items-center justify-between text-sm pt-1.5 border-t border-gray-200">
                        <span className="text-emerald-600 flex items-center gap-1">
                          <Check size={12} /> {bill.discount.label}
                        </span>
                        <span className="font-semibold text-emerald-600">-¥{bill.discount.amount}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                    <div>
                      <span className="text-[11px] text-gray-400">应付金额</span>
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-xs text-rose-500">¥</span>
                        <span className="text-xl font-bold text-rose-500">
                          {(bill.total - (bill.discount?.amount || 0)).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white text-sm font-semibold shadow-md shadow-rose-200 active:scale-95 transition-all flex items-center gap-1">
                      去缴费 <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}

              <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-3xl p-4 border border-sky-100">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white flex-shrink-0">
                    <Info size={18} />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-sky-900 text-sm mb-1">温馨提示</h5>
                    <ul className="text-xs text-sky-800/90 space-y-1 leading-relaxed">
                      <li>• 请在截止日期前完成缴费，避免影响孩子正常入园</li>
                      <li>• 如需发票请在缴费后1个月内申请开具</li>
                      <li>• 如有疑问请联系财务老师</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-gradient-to-b from-amber-400 to-orange-500" />
                  联系方式
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <button className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors">
                    <Phone size={16} /> <span className="text-xs font-semibold">电话咨询</span>
                  </button>
                  <button className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors">
                    <MessageSquare size={16} /> <span className="text-xs font-semibold">在线客服</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-4 py-2 pb-6 space-y-3"
            >
              {historyBills.map((bill, i) => {
                const sc = statusConfig[bill.status]
                return (
                  <motion.div
                    key={bill.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-bold text-gray-900 mb-0.5">{bill.title}</h4>
                        <p className="text-[11px] text-gray-400 flex items-center gap-1">
                          <Calendar size={10} /> {bill.period} · {bill.payTime}
                        </p>
                      </div>
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${sc.bg} ${sc.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                        {sc.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-3 p-3 bg-gray-50 rounded-2xl">
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">支付金额</p>
                        <p className="text-lg font-bold text-gray-900">¥{bill.amount.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-400 mb-0.5">支付方式</p>
                        <p className="text-sm font-medium text-gray-700">{bill.method}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <span className="text-[10px] text-gray-400 truncate flex-1 mr-3">
                        单号：{bill.orderNo}
                      </span>
                      <div className="flex gap-1.5">
                        <button className="px-3 py-1.5 rounded-lg bg-gray-50 text-gray-600 text-[11px] font-medium hover:bg-gray-100 transition-colors flex items-center gap-1">
                          <Receipt size={11} /> 票据
                        </button>
                        <button className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 text-[11px] font-medium hover:bg-emerald-100 transition-colors flex items-center gap-1">
                          <Download size={11} /> 凭证
                        </button>
                        <button className="w-7 h-7 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center hover:bg-gray-100 transition-colors">
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedBill && (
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
              className="w-full bg-white rounded-t-3xl p-5 max-h-[90vh] overflow-y-auto safe-bottom"
            >
              <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-4" />

              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">确认缴费</h3>
                  <p className="text-xs text-gray-500">{selectedBill.title} · {selectedBill.period}</p>
                </div>
                <button
                  onClick={() => setSelectedBill(null)}
                  className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-5 mb-5 text-center border border-emerald-100">
                <p className="text-xs text-emerald-700 mb-1">应付金额</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-lg text-emerald-600">¥</span>
                  <span className="text-4xl font-bold text-emerald-700 tracking-tight">
                    {(selectedBill.total - (selectedBill.discount?.amount || 0)).toLocaleString()}
                  </span>
                  <span className="text-sm text-emerald-500">.00</span>
                </div>
              </div>

              <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-gradient-to-b from-emerald-400 to-teal-500" />
                选择支付方式
              </h4>

              <div className="space-y-2 mb-5">
                {paymentMethods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMethod(m.id)}
                    className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                      selectedMethod === m.id
                        ? `${m.border} bg-gradient-to-r ${m.color} bg-opacity-5 shadow-md`
                        : 'border-gray-100 bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-2xl shadow-sm border border-gray-100">
                      {m.icon}
                    </div>
                    <div className="flex-1 text-left">
                      <p className={`font-bold text-sm ${selectedMethod === m.id ? 'text-white' : 'text-gray-900'}`}>
                        {m.label}
                      </p>
                      <p className={`text-xs ${selectedMethod === m.id ? 'text-white/80' : 'text-gray-500'}`}>
                        {m.desc}
                      </p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedMethod === m.id ? 'border-white bg-white' : 'border-gray-300'
                      }`}
                    >
                      {selectedMethod === m.id && (
                        <Check size={12} className={`text-transparent bg-gradient-to-r ${m.color} bg-clip-text`} style={{ color: m.id === 'wechat' ? '#22c55e' : m.id === 'alipay' ? '#0ea5e9' : '#f59e0b' }} />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {selectedMethod === 'bank' && (
                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-5">
                  <div className="flex items-start gap-2">
                    <Building2 size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-semibold text-amber-900 mb-1">对公账户信息</p>
                      <p className="text-amber-800/90 leading-relaxed">
                        户名：XX市阳光托育有限公司<br />
                        账号：6222 **** **** 8888<br />
                        开户行：中国工商银行XX支行<br />
                        <span className="text-[10px] text-amber-600 mt-1 block">※ 转账时请备注：孩子姓名+月份</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={handlePay}
                disabled={paying}
                className={`w-full py-4 rounded-2xl text-white font-bold shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60 ${
                  selectedMethod === 'wechat'
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 shadow-green-200'
                    : selectedMethod === 'alipay'
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 shadow-sky-200'
                    : 'bg-gradient-to-r from-amber-500 to-orange-600 shadow-amber-200'
                }`}
              >
                {paying ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    支付处理中...
                  </>
                ) : (
                  <>
                    <CreditCard size={18} />
                    确认支付 ¥{(selectedBill.total - (selectedBill.discount?.amount || 0)).toLocaleString()}
                  </>
                )}
              </button>

              <p className="text-center text-[10px] text-gray-400 mt-3 leading-relaxed">
                点击支付即代表同意《缴费服务协议》和《隐私政策》
              </p>
            </motion.div>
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
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center mb-4 shadow-xl shadow-emerald-200"
              >
                <CheckCircle size={44} className="text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1.5">支付成功！</h3>
              <p className="text-sm text-gray-500 mb-1">{selectedBill?.title}</p>
              <p className="text-xl font-bold text-emerald-600 mb-3">
                ¥{selectedBill ? (selectedBill.total - (selectedBill.discount?.amount || 0)).toLocaleString() : 0}
              </p>
              <div className="flex gap-2">
                <button className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-1">
                  <Receipt size={14} /> 查看票据
                </button>
                <button
                  onClick={() => {
                    setShowSuccess(false)
                    setSelectedBill(null)
                    setActiveTab('history')
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-medium shadow-md shadow-emerald-200"
                >
                  完成
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Payment

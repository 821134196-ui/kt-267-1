import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Lock, QrCode, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store'

function Login() {
  const navigate = useNavigate()
  const login = useAppStore((s) => s.login)
  const bindChild = useAppStore((s) => s.bindChild)

  const [step, setStep] = useState<'login' | 'bind'>('login')
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [countdown, setCountdown] = useState(0)
  const [loading, setLoading] = useState(false)

  function handleSendCode() {
    if (!phone || phone.length !== 11) return
    setCountdown(60)
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer)
          return 0
        }
        return c - 1
      })
    }, 1000)
  }

  async function handleLogin() {
    if (!phone || !code) return
    setLoading(true)
    await login(phone, code)
    setLoading(false)
    setStep('bind')
  }

  async function handleBind() {
    if (!inviteCode) return
    setLoading(true)
    await bindChild(inviteCode)
    setLoading(false)
    navigate('/home')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-white flex flex-col">
      <div className="flex-1 flex flex-col px-6 pt-12 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-xl shadow-emerald-200">
            <Sparkles size={36} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">阳光托育</h1>
          <p className="text-sm text-gray-500">用心守护每一份成长</p>
        </motion.div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
          className="flex-1"
        >
          {step === 'login' ? (
            <div className="space-y-5">
              <h2 className="text-xl font-semibold text-gray-900">手机号登录</h2>
              <p className="text-sm text-gray-500">未注册的手机号将自动创建账号</p>

              <div className="space-y-4">
                <div className="relative">
                  <Phone size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    placeholder="请输入手机号"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                    className="w-full h-14 pl-12 pr-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-emerald-400 focus:bg-white text-gray-900 placeholder-gray-400 outline-none transition-all text-base"
                  />
                </div>

                <div className="relative">
                  <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="验证码"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="w-full h-14 pl-12 pr-28 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-emerald-400 focus:bg-white text-gray-900 placeholder-gray-400 outline-none transition-all text-base"
                  />
                  <button
                    onClick={handleSendCode}
                    disabled={countdown > 0 || phone.length !== 11}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 h-9 px-3 rounded-xl text-sm font-medium transition-colors ${
                      countdown > 0 || phone.length !== 11
                        ? 'bg-gray-100 text-gray-400'
                        : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 active:bg-emerald-300'
                    }`}
                  >
                    {countdown > 0 ? `${countdown}s` : '获取验证码'}
                  </button>
                </div>
              </div>

              <button
                onClick={handleLogin}
                disabled={loading || !phone || !code}
                className="w-full h-14 mt-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold text-base shadow-lg shadow-emerald-200 disabled:opacity-50 disabled:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    登录
                    <ArrowRight size={20} />
                  </>
                )}
              </button>

              <div className="flex items-center gap-4 pt-2">
                <div className="flex-1 h-px bg-gray-100" />
                <span className="text-xs text-gray-400">其他方式</span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              <div className="flex justify-center gap-8">
                <button className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-gray-50 active:bg-gray-100 transition-colors">
                  <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white shadow-lg">
                    <QrCode size={24} />
                  </div>
                  <span className="text-xs text-gray-500">扫码登录</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-gray-50 active:bg-gray-100 transition-colors">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white shadow-lg">
                    <ShieldCheck size={24} />
                  </div>
                  <span className="text-xs text-gray-500">微信登录</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <h2 className="text-xl font-semibold text-gray-900">绑定孩子信息</h2>
              <p className="text-sm text-gray-500">请输入老师提供的邀请码绑定您的孩子</p>

              <div className="space-y-4">
                <div className="relative">
                  <QrCode size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="请输入6位邀请码"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value.toUpperCase().slice(0, 6))}
                    className="w-full h-14 pl-12 pr-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-emerald-400 focus:bg-white text-gray-900 placeholder-gray-400 outline-none transition-all text-base tracking-widest font-mono"
                  />
                </div>
              </div>

              <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                <div className="flex gap-3">
                  <ShieldCheck size={20} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-emerald-800">安全提示</p>
                    <p className="text-xs text-emerald-700/80 leading-relaxed">
                      邀请码由老师发送，绑定后您可以查看孩子的在园情况、接收通知、请假申请等。
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleBind}
                disabled={loading || !inviteCode}
                className="w-full h-14 mt-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold text-base shadow-lg shadow-emerald-200 disabled:opacity-50 disabled:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    完成绑定
                    <ArrowRight size={20} />
                  </>
                )}
              </button>

              <button
                onClick={() => setStep('login')}
                className="w-full text-sm text-gray-500 hover:text-gray-700 transition-colors py-2"
              >
                返回登录
              </button>
            </div>
          )}
        </motion.div>

        <div className="pt-6 text-center">
          <p className="text-[11px] text-gray-400 leading-relaxed">
            登录即代表同意《用户协议》和《隐私政策》
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login

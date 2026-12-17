import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCheck, FaApple, FaFacebookF } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'

const VALID_EMAIL = 'ciisemursal8@gmail.com'
const VALID_PASSWORD = '1234'

const Login = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (localStorage.getItem('isAuthenticated') === 'true') {
      navigate('/', { replace: true })
    }
  }, [navigate])

  useEffect(() => {
    if (!success) return
    const timer = setTimeout(() => {
      navigate('/', { replace: true })
    }, 1800)
    return () => clearTimeout(timer)
  }, [success, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Fadlan geli email-ka iyo password-ka')
      return
    }

    if (email.trim().toLowerCase() === VALID_EMAIL && password === VALID_PASSWORD) {
      localStorage.setItem('isAuthenticated', 'true')
      if (remember) localStorage.setItem('rememberMe', 'true')
      setSuccess(true)
    } else {
      setError('Email ama password-ka waa khalad')
    }
  }

  return (
    <div className="min-h-screen bg-[#c7d2fe] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-[#f5f7ff] rounded-3xl overflow-hidden flex min-h-[500px]'">
        <div className="hidden md:block w-[30%] 'bg-gradient-to-b' from-[#e8936a] via-[#f0b878] to-[#6b543f]" />

        {/* Midig: form */}
        <div className="flex-1 flex items-center justify-center p-4 md:p-8">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 md:p-8 shadow-sm">
            <h1 className="text-center text-2xl font-semibold text-[#1e1b4b]">
              Hi, Welcome Back!
            </h1>
            <p className="text-center text-sm text-gray-600 mt-1">
              Enter your credential to access your account
            </p>
            <div className="grid grid-cols-3 gap-3 mt-5">
              <button
                type="button"
                className="flex items-center justify-center gap-2 border border-gray-200 rounded-md py-2.5 text-sm text-[#2b3a67] hover:bg-gray-50"
              >
                <FcGoogle size={20} />
                <span className="hidden sm:inline">Google</span>
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 border border-gray-200 rounded-md py-2.5 text-sm text-[#2b3a67] hover:bg-gray-50"
              >
                <FaApple size={20} />
                <span className="hidden sm:inline">Apple</span>
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 border border-gray-200 rounded-md py-2.5 text-sm text-[#2b3a67] hover:bg-gray-50"
              >
                <FaFacebookF size={18} color="#1877f2" />
                <span className="hidden sm:inline">Facebook</span>
              </button>
            </div>

            <div className="flex items-center gap-4 my-5">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-sm text-[#1e1b4b]">Or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="email" className="block text-sm font-medium text-[#1e1b4b] mb-2">
                Email Address:
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ex:example@gmail.com"
                autoComplete="email"
                className="w-full border border-gray-200 rounded-md px-4 py-3 text-base outline-none focus:border-[#1e1b4b] focus:ring-1 focus:ring-[#1e1b4b]"
              />

              <label htmlFor="password" className="block text-sm font-medium text-[#1e1b4b] mt-4 mb-2">
                Password:
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full border border-gray-200 rounded-md px-4 py-3 text-base outline-none focus:border-[#1e1b4b] focus:ring-1 focus:ring-[#1e1b4b]"
              />

              <div className="flex items-center justify-between mt-4 text-sm">
                <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4"
                  />
                  Remember for 30 days
                </label>
                <button type="button" className="text-[#1e1b4b] hover:underline">
                  Forget Password?
                </button>
              </div>

              {error && (
                <div role="alert" className="mt-4 bg-red-50 text-red-700 text-sm rounded-md px-4 py-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={success}
                className="w-full mt-5 bg-[#1e1b4b] text-white text-base rounded-md py-3 hover:bg-[#2d2a6e] disabled:opacity-60 transition-colors"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
      {success && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            top: 24,
            right: 24,
            width: 'calc(100% - 48px)',
            maxWidth: 360,
            zIndex: 9999,
            animation: 'toastIn 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <style>{`
            @keyframes toastIn { from { transform: translateX(120%); opacity: 0 } to { transform: translateX(0); opacity: 1 } }
            @keyframes toastBar { from { width: 100% } to { width: 0 } }
          `}</style>

          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: 'linear-gradient(135deg, #16a34a, #22c55e)',
              color: '#fff',
              padding: '16px 20px',
              borderRadius: 14,
              boxShadow: '0 12px 32px rgba(22, 163, 74, 0.35)',
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                flexShrink: 0,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaCheck size={18} color="#fff" />
            </div>

            <div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>Successfully logged in</div>
              <div style={{ fontSize: 13, opacity: 0.9, marginTop: 2 }}>
                Waa laguu gudbinayaa Dashboard...
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                height: 4,
                background: 'rgba(255,255,255,0.7)',
                animation: 'toastBar 1.8s linear forwards',
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Login
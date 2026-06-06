import React, { useState, useRef, useCallback, useEffect } from 'react'
import Webcam from 'react-webcam'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { Camera, CameraOff, Hand, Scan, Zap } from 'lucide-react'

const DEMO_SIGNS = [
  { text: 'Hello 👋', confidence: 94 },
  { text: 'Thank You 🙏', confidence: 91 },
  { text: 'Help 🆘', confidence: 88 },
  { text: 'Water 💧', confidence: 96 },
  { text: 'Yes ✅', confidence: 99 },
  { text: 'No ❌', confidence: 97 },
  { text: 'Please 🙏', confidence: 89 },
  { text: 'Good 👍', confidence: 93 },
  { text: 'Stop ✋', confidence: 95 },
  { text: 'Come 👉', confidence: 87 },
]

const SignLanguageDemo: React.FC = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const webcamRef = useRef<Webcam>(null)

  const [cameraOn, setCameraOn] = useState(false)
  const [cameraError, setCameraError] = useState(false)
  const [detectedSign, setDetectedSign] = useState<typeof DEMO_SIGNS[0] | null>(null)
  const [scanActive, setScanActive] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const signHistoryRef = useRef<string[]>([])

  // Demo detection simulation
  useEffect(() => {
    if (!cameraOn) {
      setDetectedSign(null)
      setScanActive(false)
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }

    setScanActive(true)
    const startDetection = setTimeout(() => {
      // Pick a random sign every 3 seconds
      intervalRef.current = setInterval(() => {
        const remaining = DEMO_SIGNS.filter(s => !signHistoryRef.current.slice(-3).includes(s.text))
        const pool = remaining.length > 0 ? remaining : DEMO_SIGNS
        const sign = pool[Math.floor(Math.random() * pool.length)]
        signHistoryRef.current.push(sign.text)
        setDetectedSign(sign)
      }, 3000)
    }, 1500)

    return () => {
      clearTimeout(startDetection)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [cameraOn])

  const handleCameraToggle = useCallback(() => {
    setCameraError(false)
    setCameraOn(prev => !prev)
  }, [])

  return (
    <div className={`glass-card p-6 ${!isDark && 'glass-card-light'}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/30 to-violet-600/20 flex items-center justify-center">
            <Hand className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {t('translator.signTitle')}
              </h3>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">
                {t('translator.demoMode')}
              </span>
            </div>
            <p className={`text-sm mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {t('translator.signDesc')}
            </p>
          </div>
        </div>
      </div>

      {/* Camera View */}
      <div className={`relative rounded-2xl overflow-hidden mb-5 ${
        isDark ? 'bg-dark-950 border border-white/5' : 'bg-slate-100 border border-slate-200'
      }`} style={{ aspectRatio: '16/9', minHeight: 220 }}>
        {cameraOn && !cameraError ? (
          <>
            <Webcam
              ref={webcamRef}
              id="sign-webcam"
              audio={false}
              screenshotFormat="image/jpeg"
              videoConstraints={{ facingMode: 'user', width: 640, height: 360 }}
              onUserMediaError={() => setCameraError(true)}
              className="absolute inset-0 w-full h-full object-cover"
              mirrored
            />

            {/* Scan overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Corner markers */}
              {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
                <div key={i} className={`absolute ${pos} w-6 h-6`}>
                  <div className={`absolute w-full h-0.5 bg-violet-400 ${i < 2 ? 'top-0' : 'bottom-0'}`} />
                  <div className={`absolute h-full w-0.5 bg-violet-400 ${i % 2 === 0 ? 'left-0' : 'right-0'}`} />
                </div>
              ))}

              {/* Scan line */}
              {scanActive && (
                <div
                  className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-violet-400 to-transparent opacity-80"
                  style={{
                    animation: 'scanLine 2s ease-in-out infinite',
                    top: '50%',
                  }}
                />
              )}

              {/* Status badge */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-xs font-medium text-green-400">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                LIVE
              </div>
            </div>
          </>
        ) : cameraError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <CameraOff className={`w-12 h-12 ${isDark ? 'text-slate-600' : 'text-slate-400'}`} />
            <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Camera access denied or unavailable</p>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center">
              <Camera className="w-8 h-8 text-violet-400" />
            </div>
            <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{t('translator.webcamOff')}</p>
          </div>
        )}
      </div>

      {/* Detected Sign Display */}
      {detectedSign && (
        <div className={`rounded-xl p-4 mb-5 flex items-center justify-between border ${
          isDark ? 'bg-violet-500/10 border-violet-500/30' : 'bg-violet-50 border-violet-200'
        }`}>
          <div className="flex items-center gap-3">
            <Zap className="w-4 h-4 text-violet-400" />
            <div>
              <p className={`text-xs font-medium ${isDark ? 'text-violet-300' : 'text-violet-500'}`}>
                {t('translator.detectedSign')}
              </p>
              <p className={`text-2xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {detectedSign.text}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Confidence</p>
            <p className="text-lg font-bold text-violet-400">{detectedSign.confidence}%</p>
          </div>
        </div>
      )}

      {/* Camera Toggle */}
      <button
        id="sign-camera-toggle"
        onClick={handleCameraToggle}
        className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
          cameraOn
            ? isDark
              ? 'bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/30 text-slate-300 hover:text-red-400'
              : 'bg-slate-100 border border-slate-200 hover:bg-red-50 hover:border-red-200 text-slate-700 hover:text-red-500'
            : 'bg-gradient-to-r from-violet-500 to-violet-600 text-white hover:from-violet-400 hover:to-violet-500 shadow-lg shadow-violet-500/25'
        }`}
      >
        {cameraOn ? (
          <>
            <CameraOff className="w-4 h-4" />
            {t('translator.stopCamera')}
          </>
        ) : (
          <>
            <Camera className="w-4 h-4" />
            {t('translator.startCamera')}
          </>
        )}
      </button>

      {/* Scan line animation style */}
      <style>{`
        @keyframes scanLine {
          0%, 100% { top: 20%; opacity: 1; }
          50% { top: 80%; opacity: 0.6; }
        }
      `}</style>
    </div>
  )
}

export default SignLanguageDemo

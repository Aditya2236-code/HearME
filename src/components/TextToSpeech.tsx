import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { useTextToSpeech } from '../hooks/useTextToSpeech'
import { Volume2, VolumeX, Trash2, AlertCircle } from 'lucide-react'

interface TextToSpeechProps {
  lang: string
}

const LANG_MAP: Record<string, string> = {
  en: 'en-US',
  hi: 'hi-IN',
  mr: 'mr-IN',
}

const TextToSpeech: React.FC<TextToSpeechProps> = ({ lang }) => {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [text, setText] = useState('')
  const speechLang = LANG_MAP[lang] || 'en-US'
  const { isSpeaking, isSupported, speak, stop } = useTextToSpeech()

  const handleSpeak = () => {
    if (isSpeaking) {
      stop()
    } else if (text.trim()) {
      speak(text, speechLang)
    }
  }

  return (
    <div className={`glass-card p-6 ${!isDark && 'glass-card-light'}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {t('translator.ttsTitle')}
          </h3>
          <p className={`text-sm mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {t('translator.ttsDesc')}
          </p>
        </div>
        {text && (
          <button
            id="tts-clear-btn"
            onClick={() => { setText(''); stop() }}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
              isDark ? 'hover:bg-white/10 text-slate-400 hover:text-red-400' : 'hover:bg-slate-100 text-slate-500 hover:text-red-500'
            }`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Not supported warning */}
      {!isSupported && (
        <div className="flex items-center gap-2 text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 rounded-xl p-3 mb-4 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>Text-to-speech is not supported in this browser.</span>
        </div>
      )}

      {/* Text Area */}
      <textarea
        id="tts-textarea"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder={t('translator.placeholder')}
        rows={5}
        className={`w-full rounded-xl p-4 text-lg font-sans resize-none outline-none transition-all duration-200 mb-6 ${
          isDark
            ? 'bg-dark-950/50 border border-white/5 text-white placeholder-slate-600 focus:border-primary-500/50 focus:bg-dark-950'
            : 'bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-primary-400 focus:bg-white'
        }`}
      />

      {/* Speak Button */}
      <div className="flex flex-col items-center gap-4">
        <button
          id="tts-speak-btn"
          onClick={handleSpeak}
          disabled={!isSupported || !text.trim()}
          className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed ${
            isSpeaking
              ? 'bg-gradient-to-br from-accent-500 to-accent-600 animate-glow-pulse'
              : 'bg-gradient-to-br from-accent-500 to-accent-600 hover:scale-110'
          }`}
          style={isSpeaking ? { boxShadow: '0 0 0 0 rgba(20,184,166,0.7)', animation: 'pulseRing 1.5s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite' } : {}}
        >
          {isSpeaking ? (
            <VolumeX className="w-8 h-8 text-white" />
          ) : (
            <Volume2 className="w-8 h-8 text-white" />
          )}
        </button>

        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium ${
            isSpeaking
              ? 'text-accent-400'
              : isDark ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {isSpeaking ? t('translator.stop') : t('translator.speak')}
          </span>
          {isSpeaking && (
            <div className="flex items-center gap-0.5 h-5">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className="wave-bar bg-accent-400"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Character count */}
      {text && (
        <p className={`text-xs text-center mt-3 ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
          {text.length} characters
        </p>
      )}
    </div>
  )
}

export default TextToSpeech

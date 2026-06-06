import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { useSpeechToText } from '../hooks/useSpeechToText'
import { Mic, MicOff, Copy, Trash2, AlertCircle, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

interface SpeechToTextProps {
  lang: string
}

const LANG_MAP: Record<string, string> = {
  en: 'en-US',
  hi: 'hi-IN',
  mr: 'mr-IN',
}

const SpeechToText: React.FC<SpeechToTextProps> = ({ lang }) => {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const speechLang = LANG_MAP[lang] || 'en-US'

  const { transcript, interimTranscript, isListening, isSupported, startListening, stopListening, clearTranscript, error } = useSpeechToText({ lang: speechLang })

  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const text = (transcript + interimTranscript).trim()
    if (!text) return
    await navigator.clipboard.writeText(text)
    setCopied(true)
    toast.success(t('common.copied'))
    setTimeout(() => setCopied(false), 2000)
  }

  const displayText = transcript + interimTranscript
  const hasText = displayText.trim().length > 0

  return (
    <div className={`glass-card p-6 ${!isDark && 'glass-card-light'}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {t('translator.sttTitle')}
          </h3>
          <p className={`text-sm mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {t('translator.sttDesc')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasText && (
            <>
              <button
                id="stt-copy-btn"
                onClick={handleCopy}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                  isDark ? 'hover:bg-white/10 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500'
                }`}
                title={t('translator.copyText')}
              >
                {copied ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
              <button
                id="stt-clear-btn"
                onClick={clearTranscript}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                  isDark ? 'hover:bg-white/10 text-slate-400 hover:text-red-400' : 'hover:bg-slate-100 text-slate-500 hover:text-red-500'
                }`}
                title={t('translator.clearText')}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Not supported warning */}
      {!isSupported && (
        <div className="flex items-center gap-2 text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 rounded-xl p-3 mb-4 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>Speech recognition is only supported in Chrome/Edge browsers.</span>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl p-3 mb-4 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Transcript Display */}
      <div
        id="stt-transcript"
        className={`relative min-h-40 rounded-xl p-4 mb-6 font-sans text-xl leading-relaxed overflow-y-auto max-h-60 ${
          isDark
            ? 'bg-dark-950/50 border border-white/5'
            : 'bg-slate-50 border border-slate-200'
        }`}
      >
        {hasText ? (
          <p className={isDark ? 'text-white' : 'text-slate-900'}>
            <span>{transcript}</span>
            {interimTranscript && (
              <span className={isDark ? 'text-slate-400 italic' : 'text-slate-400 italic'}>
                {interimTranscript}
              </span>
            )}
          </p>
        ) : (
          <p className={`text-lg ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
            {t('translator.transcript')}
          </p>
        )}
      </div>

      {/* Mic Button */}
      <div className="flex flex-col items-center gap-4">
        <button
          id="stt-mic-btn"
          onClick={isListening ? stopListening : startListening}
          disabled={!isSupported}
          className={`mic-btn ${isListening ? 'recording' : ''} disabled:opacity-40 disabled:cursor-not-allowed`}
          aria-label={isListening ? t('translator.stopListening') : t('translator.startListening')}
        >
          {isListening ? (
            <MicOff className="w-8 h-8 text-white" />
          ) : (
            <Mic className="w-8 h-8 text-white" />
          )}
        </button>

        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium ${
            isListening
              ? 'text-red-400'
              : isDark ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {isListening ? t('translator.listening') : t('translator.startListening')}
          </span>
          {isListening && (
            <div className="flex items-center gap-0.5 h-5">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className="wave-bar bg-red-400"
                  style={{ animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SpeechToText

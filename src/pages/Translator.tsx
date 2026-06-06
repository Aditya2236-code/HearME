import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import SpeechToText from '../components/SpeechToText'
import TextToSpeech from '../components/TextToSpeech'
import SignLanguageDemo from '../components/SignLanguageDemo'
import { Globe } from 'lucide-react'
import i18n from '../i18n'

const LANG_OPTIONS = [
  { code: 'en', label: 'English', flag: '🇬🇧', speechCode: 'en-US' },
  { code: 'hi', label: 'हिंदी', flag: '🇮🇳', speechCode: 'hi-IN' },
  { code: 'mr', label: 'मराठी', flag: '🇮🇳', speechCode: 'mr-IN' },
]

const Translator: React.FC = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [selectedLang, setSelectedLang] = useState(i18n.language || 'en')

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
            Real-Time Translator
          </div>
          <h1 className={`font-display text-4xl sm:text-5xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {t('translator.title')}
          </h1>
          <p className={`text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {t('translator.subtitle')}
          </p>
        </div>

        {/* Language Selector */}
        <div className={`flex justify-center mb-10`}>
          <div className={`inline-flex rounded-2xl p-1 gap-1 ${
            isDark ? 'bg-dark-800/60 border border-white/10' : 'bg-slate-100 border border-slate-200'
          }`}>
            {LANG_OPTIONS.map(lang => (
              <button
                key={lang.code}
                id={`translator-lang-${lang.code}`}
                onClick={() => {
                  setSelectedLang(lang.code)
                  i18n.changeLanguage(lang.code)
                }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  selectedLang === lang.code
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-500/25'
                    : isDark
                      ? 'text-slate-400 hover:text-white hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <SpeechToText lang={selectedLang} />
          <TextToSpeech lang={selectedLang} />
        </div>

        {/* Sign Language Demo — full width */}
        <SignLanguageDemo />

        {/* Tips */}
        <div className={`mt-8 rounded-2xl p-6 border ${
          isDark ? 'bg-primary-500/5 border-primary-500/20' : 'bg-primary-50 border-primary-100'
        }`}>
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className={`font-semibold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Tips for Best Results</h4>
              <ul className={`text-sm space-y-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <li>• Speech recognition works best in Google Chrome or Microsoft Edge</li>
                <li>• Speak clearly and at a moderate pace for best accuracy</li>
                <li>• Allow microphone access when prompted by your browser</li>
                <li>• Switch language before starting recording for correct recognition</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Translator

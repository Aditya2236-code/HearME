import React from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { Ear, Heart, Code2, Globe, Zap, Shield, Mic, Volume2, Hand } from 'lucide-react'

const TECH_STACK = [
  { name: 'React 18', icon: '⚛️', desc: 'UI Framework' },
  { name: 'TypeScript', icon: '📘', desc: 'Type Safety' },
  { name: 'Tailwind CSS', icon: '🎨', desc: 'Styling' },
  { name: 'Web Speech API', icon: '🎙️', desc: 'Speech Recognition' },
  { name: 'Speech Synthesis', icon: '🔊', desc: 'Text-to-Speech' },
  { name: 'Geolocation API', icon: '📍', desc: 'Location Services' },
  { name: 'i18next', icon: '🌐', desc: 'Internationalization' },
  { name: 'Vite', icon: '⚡', desc: 'Build Tool' },
]

const FEATURES_LIST = [
  { icon: <Mic className="w-5 h-5" />, label: 'Speech-to-Text', color: 'text-primary-400', bg: 'bg-primary-500/10' },
  { icon: <Volume2 className="w-5 h-5" />, label: 'Text-to-Speech', color: 'text-accent-400', bg: 'bg-accent-500/10' },
  { icon: <Hand className="w-5 h-5" />, label: 'Sign Language Demo', color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { icon: <Globe className="w-5 h-5" />, label: 'Multilingual (EN/HI/MR)', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { icon: <Shield className="w-5 h-5" />, label: 'Emergency Assistance', color: 'text-red-400', bg: 'bg-red-500/10' },
  { icon: <Zap className="w-5 h-5" />, label: 'Real-Time Processing', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
]

const About: React.FC = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary-500/30 animate-float">
            <Ear className="w-10 h-10 text-white" />
          </div>
          <h1 className={`font-display text-4xl sm:text-5xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {t('about.title')}
          </h1>
          <p className={`text-xl gradient-text font-semibold`}>{t('about.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Mission */}
          <div className={`glass-card p-8 ${!isDark && 'glass-card-light'}`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-400 fill-primary-400" />
              </div>
              <h2 className={`font-display text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {t('about.mission.title')}
              </h2>
            </div>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {t('about.mission.desc')}
            </p>
            <p className={`text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              According to WHO, over 1.5 billion people worldwide experience some degree of hearing loss. HearMe aims to give them a powerful, free tool to communicate without barriers.
            </p>
          </div>

          {/* Features */}
          <div className={`glass-card p-8 ${!isDark && 'glass-card-light'}`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-accent-400" />
              </div>
              <h2 className={`font-display text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Key Features
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURES_LIST.map((f, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${f.bg}`}>
                  <span className={f.color}>{f.icon}</span>
                  <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className={`glass-card p-8 mb-6 ${!isDark && 'glass-card-light'}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
              <Code2 className="w-5 h-5 text-violet-400" />
            </div>
            <h2 className={`font-display text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {t('about.tech.title')}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TECH_STACK.map((tech, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl text-center transition-all duration-300 hover:-translate-y-1 border ${
                  isDark
                    ? 'bg-white/3 border-white/5 hover:border-primary-500/30'
                    : 'bg-slate-50 border-slate-200 hover:border-primary-300'
                }`}
              >
                <div className="text-3xl mb-2">{tech.icon}</div>
                <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{tech.name}</div>
                <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{tech.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Accessibility Commitment */}
        <div className={`glass-card p-8 ${!isDark && 'glass-card-light'}`}>
          <h2 className={`font-display text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            ♿ Accessibility First
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: '🌙', title: 'Dark & Light Mode', desc: 'Switch themes to suit your environment and visual needs.' },
              { icon: '🔤', title: 'Large Text', desc: 'Transcripts display in large, high-contrast text for readability.' },
              { icon: '📱', title: 'Mobile Responsive', desc: 'Works perfectly on phones, tablets, and desktops.' },
            ].map((item, i) => (
              <div key={i} className={`p-5 rounded-xl ${
                isDark ? 'bg-white/3 border border-white/5' : 'bg-slate-50 border border-slate-200'
              }`}>
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className={`font-semibold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p className={`text-center mt-8 text-sm ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
          Built with ❤️ for a hackathon — promoting inclusive design and accessibility for all.
        </p>
      </div>
    </main>
  )
}

export default About

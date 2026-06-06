import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { Ear, Github, Heart, AlertTriangle } from 'lucide-react'

const Footer: React.FC = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  return (
    <footer className={`border-t py-12 px-4 sm:px-6 lg:px-8 ${
      isDark ? 'border-white/5' : 'border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Ear className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold gradient-text">HearMe</span>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
              Breaking communication barriers for deaf and mute individuals through technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-semibold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Navigation</h4>
            <div className="space-y-2">
              {[
                { to: '/', label: t('nav.home') },
                { to: '/translator', label: t('nav.translator') },
                { to: '/emergency', label: t('nav.emergency') },
                { to: '/about', label: t('nav.about') },
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block text-sm transition-colors ${
                    isDark ? 'text-slate-500 hover:text-white' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Emergency Quick */}
          <div>
            <h4 className={`font-semibold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Emergency</h4>
            <div className="space-y-2 text-sm">
              <p className={isDark ? 'text-slate-500' : 'text-slate-500'}>🚔 Police: 100</p>
              <p className={isDark ? 'text-slate-500' : 'text-slate-500'}>🚑 Ambulance: 108</p>
              <p className={isDark ? 'text-slate-500' : 'text-slate-500'}>🚒 Fire: 101</p>
              <p className={isDark ? 'text-slate-500' : 'text-slate-500'}>👩 Women: 1091</p>
            </div>
            <Link
              to="/emergency"
              className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium hover:bg-red-500/20 transition-colors"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Emergency Page
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className={`pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
          isDark ? 'border-white/5' : 'border-slate-200'
        }`}>
          <p className={`text-sm flex items-center gap-1 ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
            Built with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for hackathon — accessibility for all
          </p>
          <div className={`text-sm ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
            Powered by Web Speech API
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

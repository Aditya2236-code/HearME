import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { Ear, Sun, Moon, Menu, X, Globe } from 'lucide-react'
import i18n from '../i18n'

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
  { code: 'mr', label: 'मराठी', flag: '🇮🇳' },
]

const Navbar: React.FC = () => {
  const { t } = useTranslation()
  const { isDark, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const currentLang = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0]

  const navLinks = [
    { to: '/', label: t('nav.home'), id: 'nav-home' },
    { to: '/translator', label: t('nav.translator'), id: 'nav-translator' },
    { to: '/emergency', label: t('nav.emergency'), id: 'nav-emergency' },
    { to: '/about', label: t('nav.about'), id: 'nav-about' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isDark
        ? 'bg-dark-900/80 border-b border-white/10'
        : 'bg-white/80 border-b border-slate-200'
    } backdrop-blur-xl`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" id="nav-logo">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Ear className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold gradient-text">HearMe</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                id={link.id}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? 'text-primary-400 bg-primary-500/10'
                        : 'text-primary-600 bg-primary-50'
                      : isDark
                        ? 'text-slate-400 hover:text-white hover:bg-white/5'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Controls */}
          <div className="hidden md:flex items-center gap-2">
            {/* Language Switcher */}
            <div className="relative">
              <button
                id="lang-switcher-btn"
                onClick={() => setLangOpen(!langOpen)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 border ${
                  isDark
                    ? 'border-white/10 hover:border-white/30 hover:bg-white/5 text-slate-300'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{currentLang.flag} {currentLang.label}</span>
              </button>
              {langOpen && (
                <div className={`absolute right-0 top-full mt-2 w-40 rounded-xl shadow-xl overflow-hidden z-50 border ${
                  isDark ? 'bg-dark-800 border-white/10' : 'bg-white border-slate-200'
                }`}>
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.code}
                      id={`lang-${lang.code}`}
                      onClick={() => {
                        i18n.changeLanguage(lang.code)
                        setLangOpen(false)
                      }}
                      className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm transition-colors duration-150 ${
                        i18n.language === lang.code
                          ? isDark ? 'bg-primary-500/20 text-primary-300' : 'bg-primary-50 text-primary-600'
                          : isDark ? 'text-slate-300 hover:bg-white/5' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 border ${
                isDark
                  ? 'border-white/10 hover:border-white/30 hover:bg-white/5 text-slate-300 hover:text-white'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-100 text-slate-600'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Emergency CTA */}
            <Link
              to="/emergency"
              id="nav-emergency-btn"
              className="px-4 py-1.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 transition-all duration-200 shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:scale-105"
            >
              🆘 SOS
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ${
              isDark ? 'hover:bg-white/10 text-white' : 'hover:bg-slate-100 text-slate-900'
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={`md:hidden border-t px-4 py-4 space-y-1 ${
          isDark ? 'bg-dark-900/95 border-white/10' : 'bg-white/95 border-slate-200'
        } backdrop-blur-xl`}>
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? isDark ? 'text-primary-400 bg-primary-500/10' : 'text-primary-600 bg-primary-50'
                    : isDark ? 'text-slate-300 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:bg-slate-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-2 flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm border transition-all ${
                isDark ? 'border-white/10 text-slate-300 hover:bg-white/5' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {isDark ? t('common.lightMode') : t('common.darkMode')}
            </button>
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                onClick={() => { i18n.changeLanguage(lang.code); setMenuOpen(false) }}
                className={`px-3 py-2 rounded-lg text-sm transition-all border ${
                  i18n.language === lang.code
                    ? 'border-primary-500 text-primary-400 bg-primary-500/10'
                    : isDark ? 'border-white/10 text-slate-400 hover:bg-white/5' : 'border-slate-200 text-slate-600'
                }`}
              >
                {lang.flag}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

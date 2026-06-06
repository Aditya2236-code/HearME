import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { ArrowRight, AlertTriangle, Mic, Volume2, Hand, Zap } from 'lucide-react'

const WaveBar: React.FC<{ delay: string }> = ({ delay }) => (
  <span
    className="wave-bar"
    style={{ animationDelay: delay }}
  />
)

const FloatingBadge: React.FC<{ icon: React.ReactNode; label: string; className?: string; style?: React.CSSProperties }> = ({ icon, label, className, style }) => (
  <div className={`absolute glass-card px-3 py-2 flex items-center gap-2 text-xs font-semibold animate-float ${className}`} style={style}>
    {icon}
    <span>{label}</span>
  </div>
)

const HeroSection: React.FC = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    const children = heroRef.current?.querySelectorAll('.animate-on-scroll')
    children?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: '3', label: t('hero.stats.languages'), icon: '🌐' },
    { value: '⚡', label: t('hero.stats.realtime'), icon: '' },
    { value: '100%', label: t('hero.stats.free'), icon: '🆓' },
    { value: '99%', label: t('hero.stats.accurate'), icon: '🎯' },
  ]

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 ${isDark ? 'bg-primary-500' : 'bg-primary-300'}`} />
        <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15 ${isDark ? 'bg-accent-500' : 'bg-accent-300'}`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-5 ${isDark ? 'bg-primary-400' : 'bg-primary-200'}`} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-sm font-medium mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
              {t('hero.badge')}
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-none mb-4">
              <span className={isDark ? 'text-white' : 'text-slate-900'}>
                {t('hero.title')}
              </span>
              <br />
              <span className="gradient-text">{t('hero.titleAccent')}</span>
            </h1>

            {/* Subtitle */}
            <p className={`text-lg sm:text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/translator"
                id="hero-cta-primary"
                className="btn-primary text-base px-8 py-4"
              >
                <Mic className="w-5 h-5" />
                {t('hero.cta')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/emergency"
                id="hero-cta-emergency"
                className="btn-ghost text-base px-8 py-4"
              >
                <AlertTriangle className="w-5 h-5 text-red-400" />
                {t('hero.ctaSecondary')}
              </Link>
            </div>

            {/* Wave Animation (decorative) */}
            <div className="mt-10 flex items-center gap-1 justify-center lg:justify-start">
              {[...Array(12)].map((_, i) => (
                <WaveBar key={i} delay={`${i * 0.1}s`} />
              ))}
              <span className={`ml-3 text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Live Audio Processing</span>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-4 gap-4 max-w-md mx-auto lg:mx-0">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="font-display text-2xl font-bold gradient-text">{stat.icon || stat.value}</div>
                  <div className={`text-xs mt-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual */}
          <div className="flex-1 relative flex items-center justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              {/* Main circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-600/30 to-accent-600/20 border border-primary-500/20 flex items-center justify-center animate-glow-pulse">
                <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-gradient-to-br from-primary-600/40 to-accent-500/30 border border-primary-400/30 flex items-center justify-center backdrop-blur-sm">
                  <div className="text-6xl sm:text-7xl animate-float" style={{ animationDuration: '4s' }}>👂</div>
                </div>
              </div>

              {/* Floating badges */}
              <FloatingBadge
                icon={<Mic className="w-3.5 h-3.5 text-primary-400" />}
                label="Speech-to-Text"
                className={`-top-6 -left-8 ${isDark ? 'text-white' : 'text-slate-700'}`}
                style={{ animationDelay: '0s' } as React.CSSProperties}
              />
              <FloatingBadge
                icon={<Volume2 className="w-3.5 h-3.5 text-accent-400" />}
                label="Text-to-Speech"
                className={`-top-6 -right-8 ${isDark ? 'text-white' : 'text-slate-700'}`}
                style={{ animationDelay: '1s' } as React.CSSProperties}
              />
              <FloatingBadge
                icon={<Hand className="w-3.5 h-3.5 text-violet-400" />}
                label="Sign Language"
                className={`-bottom-4 -left-12 ${isDark ? 'text-white' : 'text-slate-700'}`}
                style={{ animationDelay: '2s' } as React.CSSProperties}
              />
              <FloatingBadge
                icon={<Zap className="w-3.5 h-3.5 text-yellow-400" />}
                label="Emergency SOS"
                className={`-bottom-4 -right-10 ${isDark ? 'text-white' : 'text-slate-700'}`}
                style={{ animationDelay: '1.5s' } as React.CSSProperties}
              />

              {/* Orbit rings */}
              <div className="absolute inset-0 rounded-full border border-primary-500/10 animate-spin-slow" />
              <div className="absolute inset-[-20px] rounded-full border border-accent-500/5 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '12s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

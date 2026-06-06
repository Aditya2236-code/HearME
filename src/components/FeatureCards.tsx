import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { Mic, Volume2, Hand, AlertTriangle, ArrowRight } from 'lucide-react'

interface FeatureCard {
  icon: React.ReactNode
  title: string
  desc: string
  color: string
  bg: string
  link: string
  delay: string
}

const FeatureCards: React.FC = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.feature-card-animate')
            cards.forEach((card, i) => {
              setTimeout(() => {
                card.classList.add('opacity-100', 'translate-y-0')
                card.classList.remove('opacity-0', 'translate-y-8')
              }, i * 150)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const features: FeatureCard[] = [
    {
      icon: <Mic className="w-7 h-7" />,
      title: t('features.stt.title'),
      desc: t('features.stt.desc'),
      color: 'text-primary-400',
      bg: 'from-primary-500/20 to-primary-600/10',
      link: '/translator',
      delay: '0ms',
    },
    {
      icon: <Volume2 className="w-7 h-7" />,
      title: t('features.tts.title'),
      desc: t('features.tts.desc'),
      color: 'text-accent-400',
      bg: 'from-accent-500/20 to-accent-600/10',
      link: '/translator',
      delay: '150ms',
    },
    {
      icon: <Hand className="w-7 h-7" />,
      title: t('features.sign.title'),
      desc: t('features.sign.desc'),
      color: 'text-violet-400',
      bg: 'from-violet-500/20 to-violet-600/10',
      link: '/translator',
      delay: '300ms',
    },
    {
      icon: <AlertTriangle className="w-7 h-7" />,
      title: t('features.emergency.title'),
      desc: t('features.emergency.desc'),
      color: 'text-red-400',
      bg: 'from-red-500/20 to-red-600/10',
      link: '/emergency',
      delay: '450ms',
    },
  ]

  return (
    <section id="features" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`font-display text-4xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {t('features.title')}
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {t('features.subtitle')}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <Link
              key={i}
              to={feature.link}
              id={`feature-card-${i}`}
              className={`feature-card feature-card-animate opacity-0 translate-y-8 transition-all duration-700 ease-out group ${
                isDark ? '' : 'glass-card-light'
              }`}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 ${feature.color}`}>
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className={`font-display text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {feature.title}
              </h3>
              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {feature.desc}
              </p>

              {/* Arrow */}
              <div className={`flex items-center gap-1 text-sm font-semibold ${feature.color} group-hover:gap-2 transition-all duration-300`}>
                Try it
                <ArrowRight className="w-4 h-4" />
              </div>

              {/* Shimmer effect on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.03) 50%, transparent 60%)',
                }}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureCards

import React from 'react'
import HeroSection from '../components/HeroSection'
import FeatureCards from '../components/FeatureCards'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { Link } from 'react-router-dom'
import { Mic, ArrowRight, Shield } from 'lucide-react'

const Home: React.FC = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  return (
    <main>
      <HeroSection />
      <FeatureCards />

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`font-display text-4xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            How HearMe Works
          </h2>
          <p className={`text-lg mb-16 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Simple, fast, and built for real-world communication
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: '🎙️',
                title: 'Speak or Type',
                desc: 'Use your voice or type your message. HearMe captures every word instantly.',
              },
              {
                step: '02',
                icon: '⚡',
                title: 'Instant Convert',
                desc: 'AI-powered processing converts speech to text and text to speech in real time.',
              },
              {
                step: '03',
                icon: '💬',
                title: 'Communicate',
                desc: 'Share your message clearly. Anyone can read or hear what you mean.',
              },
            ].map((item, i) => (
              <div key={i} className={`glass-card p-8 text-center ${!isDark && 'glass-card-light'}`}>
                <div className={`text-xs font-bold tracking-widest mb-4 ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>{item.step}</div>
                <div className="text-5xl mb-4 animate-float" style={{ animationDelay: `${i * 0.5}s` }}>{item.icon}</div>
                <h3 className={`font-display text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden p-10 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600" />
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}
            />
            <div className="relative z-10">
              <div className="text-5xl mb-4 animate-float">👂</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                Start communicating today
              </h2>
              <p className="text-primary-200 mb-8 max-w-lg mx-auto">
                Open Translator and start speaking. No sign-up needed — completely free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/translator"
                  id="cta-banner-translator"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-primary-700 bg-white hover:bg-primary-50 transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  <Mic className="w-5 h-5" />
                  Open Translator
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/emergency"
                  id="cta-banner-emergency"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-red-500/80 hover:bg-red-500 transition-all duration-300 hover:scale-105"
                >
                  <Shield className="w-5 h-5" />
                  Emergency Help
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home

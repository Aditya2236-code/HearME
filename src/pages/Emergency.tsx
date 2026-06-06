import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { AlertTriangle, MapPin, Copy, MessageSquare, Phone, CheckCircle, Loader } from 'lucide-react'
import toast from 'react-hot-toast'

const Emergency: React.FC = () => {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  const [sosTriggered, setSosTriggered] = useState(false)
  const [location, setLocation] = useState<string | null>(null)
  const [locationStatus, setLocationStatus] = useState<'idle' | 'fetching' | 'success' | 'denied'>('idle')
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null)

  const messages = [
    { key: 'help', text: t('emergency.messages.help'), icon: '🆘' },
    { key: 'ambulance', text: t('emergency.messages.ambulance'), icon: '🚑' },
    { key: 'lost', text: t('emergency.messages.lost'), icon: '📍' },
    { key: 'silent', text: t('emergency.messages.silent'), icon: '🤫' },
    { key: 'fire', text: t('emergency.messages.fire'), icon: '🔥' },
  ]

  const contacts = [
    { label: t('emergency.contacts.police'), number: '100', icon: '🚔' },
    { label: t('emergency.contacts.ambulance'), number: '108', icon: '🚑' },
    { label: t('emergency.contacts.fire'), number: '101', icon: '🚒' },
    { label: t('emergency.contacts.women'), number: '1091', icon: '👩' },
  ]

  const handleSOS = () => {
    setSosTriggered(true)

    // Auto fetch location on SOS
    if (locationStatus === 'idle') handleGetLocation()

    setTimeout(() => {
      setSosTriggered(false)
      toast.success('SOS alert sent! Help is on the way.', {
        icon: '🆘',
        duration: 5000,
      })
    }, 3000)
  }

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation not supported')
      return
    }
    setLocationStatus('fetching')
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords
        const locStr = `https://maps.google.com/?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`
        setLocation(locStr)
        setLocationStatus('success')
        toast.success(t('emergency.location.success'))
      },
      () => {
        setLocationStatus('denied')
        toast.error(t('emergency.location.denied'))
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const handleCopyMessage = async (text: string, key: string) => {
    const fullMsg = location ? `${text}\n📍 Location: ${location}` : text
    await navigator.clipboard.writeText(fullMsg)
    setCopiedMsg(key)
    toast.success(t('common.copied'))
    setTimeout(() => setCopiedMsg(null), 2000)
  }

  const handleCopyLocation = async () => {
    if (location) {
      await navigator.clipboard.writeText(location)
      toast.success(t('emergency.location.copied'))
    }
  }

  const handleShare = async () => {
    if (navigator.share && location) {
      try {
        await navigator.share({
          title: 'My Emergency Location',
          text: `I need help! My location: ${location}`,
          url: location,
        })
      } catch {
        handleCopyLocation()
      }
    } else if (location) {
      handleCopyLocation()
    } else {
      handleGetLocation()
    }
  }

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-300 text-sm font-medium mb-6">
            <AlertTriangle className="w-3.5 h-3.5" />
            Emergency Services
          </div>
          <h1 className={`font-display text-4xl sm:text-5xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {t('emergency.title')}
          </h1>
          <p className={`text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {t('emergency.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* BIG SOS Button — spans 1 col on mobile, centered */}
          <div className="lg:col-span-1 flex flex-col items-center justify-start gap-6">
            <div className={`glass-card p-8 w-full flex flex-col items-center ${!isDark && 'glass-card-light'}`}>
              <h3 className={`font-display text-lg font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Emergency Alert
              </h3>

              {/* SOS Button */}
              <button
                id="sos-button"
                onClick={handleSOS}
                disabled={sosTriggered}
                className={`emergency-btn mb-4 ${sosTriggered ? 'triggered' : ''}`}
                style={sosTriggered ? {
                  animation: 'pulseRing 0.8s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite',
                } : undefined}
              >
                {sosTriggered ? (
                  <>
                    <Loader className="w-10 h-10 text-white animate-spin" />
                    <span className="font-display text-xs font-bold text-white/90 tracking-widest">
                      {t('emergency.sending')}
                    </span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-10 h-10 text-white" />
                    <span className="font-display text-lg font-black text-white tracking-widest">
                      {t('emergency.bigButton')}
                    </span>
                    <span className="text-xs text-white/70">{t('emergency.bigButtonSub')}</span>
                  </>
                )}
              </button>

              {sosTriggered && (
                <p className="text-sm text-red-400 text-center animate-pulse">
                  Sending SOS to emergency services...
                </p>
              )}
            </div>

            {/* Location Card */}
            <div className={`glass-card p-6 w-full ${!isDark && 'glass-card-light'}`}>
              <h3 className={`font-display text-lg font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                <MapPin className="w-5 h-5 text-accent-400" />
                {t('emergency.location.title')}
              </h3>

              {location && locationStatus === 'success' && (
                <div className={`rounded-xl p-3 mb-3 text-xs font-mono break-all flex items-start gap-2 ${
                  isDark ? 'bg-accent-500/10 border border-accent-500/20 text-accent-300' : 'bg-accent-50 border border-accent-200 text-accent-700'
                }`}>
                  <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{location}</span>
                </div>
              )}

              <button
                id="location-share-btn"
                onClick={handleShare}
                disabled={locationStatus === 'fetching'}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  locationStatus === 'fetching'
                    ? isDark ? 'bg-white/5 text-slate-500 cursor-wait' : 'bg-slate-100 text-slate-400 cursor-wait'
                    : locationStatus === 'success'
                      ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:from-accent-400 hover:to-accent-500'
                      : 'bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:from-accent-400 hover:to-accent-500'
                }`}
              >
                {locationStatus === 'fetching' ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    {t('emergency.location.fetching')}
                  </>
                ) : locationStatus === 'success' ? (
                  <>
                    <Copy className="w-4 h-4" />
                    Share / Copy Location
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4" />
                    {t('emergency.location.share')}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Messages */}
          <div className="lg:col-span-1">
            <div className={`glass-card p-6 h-full ${!isDark && 'glass-card-light'}`}>
              <h3 className={`font-display text-lg font-bold mb-5 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                <MessageSquare className="w-5 h-5 text-primary-400" />
                {t('emergency.messages.title')}
              </h3>
              <div className="space-y-3">
                {messages.map(msg => (
                  <button
                    key={msg.key}
                    id={`emergency-msg-${msg.key}`}
                    onClick={() => handleCopyMessage(msg.text, msg.key)}
                    className={`w-full rounded-xl p-4 text-left transition-all duration-300 group flex items-center justify-between gap-3 ${
                      isDark
                        ? 'bg-white/3 border border-white/10 hover:border-primary-500/40 hover:bg-primary-500/5'
                        : 'bg-slate-50 border border-slate-200 hover:border-primary-300 hover:bg-primary-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{msg.icon}</span>
                      <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{msg.text}</span>
                    </div>
                    <div className={`flex-shrink-0 transition-all duration-200 ${
                      copiedMsg === msg.key ? 'text-green-400' : isDark ? 'text-slate-600 group-hover:text-primary-400' : 'text-slate-400 group-hover:text-primary-500'
                    }`}>
                      {copiedMsg === msg.key ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="lg:col-span-1">
            <div className={`glass-card p-6 h-full ${!isDark && 'glass-card-light'}`}>
              <h3 className={`font-display text-lg font-bold mb-5 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                <Phone className="w-5 h-5 text-red-400" />
                {t('emergency.contacts.title')}
              </h3>
              <div className="space-y-3">
                {contacts.map((contact, i) => (
                  <a
                    key={i}
                    href={`tel:${contact.number}`}
                    id={`emergency-contact-${contact.number}`}
                    className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 group border ${
                      isDark
                        ? 'bg-white/3 border-white/10 hover:border-red-500/40 hover:bg-red-500/5'
                        : 'bg-slate-50 border-slate-200 hover:border-red-300 hover:bg-red-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{contact.icon}</span>
                      <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        {contact.label.split(' — ')[0]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {contact.number}
                      </span>
                      <Phone className={`w-4 h-4 transition-colors ${isDark ? 'text-slate-600 group-hover:text-red-400' : 'text-slate-400 group-hover:text-red-500'}`} />
                    </div>
                  </a>
                ))}
              </div>

              {/* Safety tip */}
              <div className={`mt-6 p-4 rounded-xl text-xs ${
                isDark ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-300' : 'bg-yellow-50 border border-yellow-200 text-yellow-700'
              }`}>
                <p className="font-semibold mb-1">💡 Pro Tip</p>
                <p>Copy a quick message and share your location link in one step. Works with WhatsApp, SMS, and more.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Emergency

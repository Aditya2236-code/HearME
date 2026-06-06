import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        translator: 'Translator',
        emergency: 'Emergency',
        about: 'About',
      },
      hero: {
        badge: '🎙️ Real-Time Communication',
        title: 'Speak. Sign.',
        titleAccent: 'Be Heard.',
        subtitle: 'HearMe bridges the communication gap for deaf and mute individuals with real-time speech-to-text, text-to-speech, and sign language detection — powered by AI.',
        cta: 'Start Translating',
        ctaSecondary: 'Emergency Help',
        stats: {
          languages: 'Languages',
          realtime: 'Real-Time',
          free: 'Free',
          accurate: 'Accurate',
        }
      },
      features: {
        title: 'Everything you need to communicate',
        subtitle: 'Powerful tools designed with accessibility at the core',
        stt: {
          title: 'Speech to Text',
          desc: 'Convert spoken words into large, readable text instantly. Supports continuous listening with real-time display.',
        },
        tts: {
          title: 'Text to Speech',
          desc: 'Type your message and let HearMe speak for you. Choose from multiple voices and languages.',
        },
        sign: {
          title: 'Sign Language',
          desc: 'Use your webcam for sign language detection. Demo mode showcases real-time gesture recognition.',
        },
        emergency: {
          title: 'Emergency Assist',
          desc: 'One-tap emergency alert with location sharing and predefined SOS messages for critical situations.',
        },
      },
      translator: {
        title: 'Translator',
        subtitle: 'Real-time speech & text translation',
        sttTitle: 'Speech to Text',
        sttDesc: 'Press mic and speak — see your words appear instantly',
        ttsTitle: 'Text to Speech',
        ttsDesc: 'Type below and press Speak',
        signTitle: 'Sign Language Detector',
        signDesc: 'Webcam-based gesture recognition (Demo Mode)',
        startListening: 'Start Listening',
        stopListening: 'Stop Listening',
        listening: 'Listening...',
        clearText: 'Clear',
        copyText: 'Copy',
        speak: 'Speak',
        stop: 'Stop Speaking',
        placeholder: 'Type your message here...',
        language: 'Language',
        selectLanguage: 'Select language',
        transcript: 'Transcript will appear here...',
        demoMode: 'Demo Mode',
        webcamOff: 'Camera Off',
        startCamera: 'Start Camera',
        stopCamera: 'Stop Camera',
        detectedSign: 'Detected Sign',
      },
      emergency: {
        title: 'Emergency Assistance',
        subtitle: 'Get help fast — one tap connects you to safety',
        bigButton: 'EMERGENCY',
        bigButtonSub: 'Tap for Help',
        sending: 'SENDING SOS...',
        messages: {
          title: 'Quick Messages',
          help: 'I need immediate help!',
          ambulance: 'Please call an ambulance!',
          lost: "I'm lost. Please help me.",
          silent: 'I cannot speak. Please assist me.',
          fire: 'Fire! Please call 101!',
        },
        location: {
          title: 'Share Location',
          share: 'Share My Location',
          copied: 'Location copied!',
          fetching: 'Getting location...',
          success: 'Location ready to share',
          denied: 'Location access denied',
        },
        contacts: {
          title: 'Emergency Numbers',
          police: 'Police — 100',
          ambulance: 'Ambulance — 108',
          fire: 'Fire — 101',
          women: "Women's Helpline — 1091",
        },
      },
      about: {
        title: 'About HearMe',
        subtitle: 'Building bridges through technology',
        mission: {
          title: 'Our Mission',
          desc: 'HearMe was built to break communication barriers for the deaf and mute community. We believe technology should empower everyone — regardless of ability.',
        },
        tech: {
          title: 'Technology Stack',
        },
        team: {
          title: 'Built For',
          desc: 'Hackathon project focused on accessibility and inclusive design.',
        },
      },
      common: {
        darkMode: 'Dark Mode',
        lightMode: 'Light Mode',
        copied: 'Copied!',
        error: 'Something went wrong',
      }
    }
  },
  hi: {
    translation: {
      nav: {
        home: 'होम',
        translator: 'अनुवादक',
        emergency: 'आपातकाल',
        about: 'हमारे बारे में',
      },
      hero: {
        badge: '🎙️ रियल-टाइम संचार',
        title: 'बोलें। सांकेतिक करें।',
        titleAccent: 'सुने जाएं।',
        subtitle: 'HearMe बधिर और मूक व्यक्तियों के लिए संचार का橋 बनाता है — स्पीच-टू-टेक्स्ट, टेक्स्ट-टू-स्पीच और साइन लैंग्वेज डिटेक्शन के साथ।',
        cta: 'अनुवाद शुरू करें',
        ctaSecondary: 'आपातकालीन सहायता',
        stats: {
          languages: 'भाषाएं',
          realtime: 'रियल-टाइम',
          free: 'निःशुल्क',
          accurate: 'सटीक',
        }
      },
      features: {
        title: 'संचार के लिए सब कुछ',
        subtitle: 'सहायक डिज़ाइन के साथ शक्तिशाली उपकरण',
        stt: {
          title: 'स्पीच टू टेक्स्ट',
          desc: 'बोले गए शब्दों को तुरंत बड़े, पठनीय टेक्स्ट में बदलें।',
        },
        tts: {
          title: 'टेक्स्ट टू स्पीच',
          desc: 'अपना संदेश टाइप करें और HearMe आपके लिए बोले।',
        },
        sign: {
          title: 'सांकेतिक भाषा',
          desc: 'वेबकैम के माध्यम से सांकेतिक भाषा की पहचान करें।',
        },
        emergency: {
          title: 'आपातकालीन सहायता',
          desc: 'एक टैप में आपातकालीन अलर्ट और स्थान साझाकरण।',
        },
      },
      translator: {
        title: 'अनुवादक',
        subtitle: 'रियल-टाइम स्पीच और टेक्स्ट अनुवाद',
        sttTitle: 'स्पीच टू टेक्स्ट',
        sttDesc: 'माइक दबाएं और बोलें',
        ttsTitle: 'टेक्स्ट टू स्पीच',
        ttsDesc: 'नीचे टाइप करें और बोलें दबाएं',
        signTitle: 'सांकेतिक भाषा डिटेक्टर',
        signDesc: 'वेबकैम-आधारित इशारा पहचान (डेमो मोड)',
        startListening: 'सुनना शुरू करें',
        stopListening: 'सुनना बंद करें',
        listening: 'सुन रहा हूं...',
        clearText: 'साफ़ करें',
        copyText: 'कॉपी',
        speak: 'बोलें',
        stop: 'बंद करें',
        placeholder: 'यहाँ अपना संदेश टाइप करें...',
        language: 'भाषा',
        selectLanguage: 'भाषा चुनें',
        transcript: 'ट्रांसक्रिप्ट यहाँ दिखेगा...',
        demoMode: 'डेमो मोड',
        webcamOff: 'कैमरा बंद',
        startCamera: 'कैमरा चालू करें',
        stopCamera: 'कैमरा बंद करें',
        detectedSign: 'पहचाना गया',
      },
      emergency: {
        title: 'आपातकालीन सहायता',
        subtitle: 'जल्दी मदद पाएं',
        bigButton: 'आपातकाल',
        bigButtonSub: 'मदद के लिए दबाएं',
        sending: 'SOS भेज रहे हैं...',
        messages: {
          title: 'त्वरित संदेश',
          help: 'मुझे तुरंत मदद चाहिए!',
          ambulance: 'कृपया एम्बुलेंस बुलाएं!',
          lost: 'मैं खो गया हूं। कृपया मेरी मदद करें।',
          silent: 'मैं बोल नहीं सकता। कृपया मेरी मदद करें।',
          fire: 'आग! कृपया 101 पर कॉल करें!',
        },
        location: {
          title: 'स्थान साझा करें',
          share: 'मेरा स्थान साझा करें',
          copied: 'स्थान कॉपी किया!',
          fetching: 'स्थान प्राप्त हो रहा है...',
          success: 'स्थान साझा करने के लिए तैयार',
          denied: 'स्थान पहुंच अस्वीकृत',
        },
        contacts: {
          title: 'आपातकालीन नंबर',
          police: 'पुलिस — 100',
          ambulance: 'एम्बुलेंस — 108',
          fire: 'अग्निशमन — 101',
          women: 'महिला हेल्पलाइन — 1091',
        },
      },
      about: {
        title: 'HearMe के बारे में',
        subtitle: 'प्रौद्योगिकी के माध्यम से पुल बनाना',
        mission: {
          title: 'हमारा मिशन',
          desc: 'HearMe बधिर और मूक समुदाय के लिए संचार बाधाओं को तोड़ने के लिए बनाया गया था।',
        },
        tech: { title: 'तकनीकी स्टैक' },
        team: {
          title: 'किसके लिए बना',
          desc: 'हैकाथॉन प्रोजेक्ट।',
        },
      },
      common: {
        darkMode: 'डार्क मोड',
        lightMode: 'लाइट मोड',
        copied: 'कॉपी किया!',
        error: 'कुछ गलत हुआ',
      }
    }
  },
  mr: {
    translation: {
      nav: {
        home: 'मुखपृष्ठ',
        translator: 'भाषांतरक',
        emergency: 'आणीबाणी',
        about: 'आमच्याबद्दल',
      },
      hero: {
        badge: '🎙️ रिअल-टाइम संवाद',
        title: 'बोला. खुणा करा.',
        titleAccent: 'ऐकले जा.',
        subtitle: 'HearMe बधिर आणि मूक व्यक्तींसाठी संवादाचा橋 तयार करतो — स्पीच-टू-टेक्स्ट, टेक्स्ट-टू-स्पीच आणि सांकेतिक भाषा ओळखीसह।',
        cta: 'भाषांतर सुरू करा',
        ctaSecondary: 'आणीबाणी मदत',
        stats: {
          languages: 'भाषा',
          realtime: 'रिअल-टाइम',
          free: 'मोफत',
          accurate: 'अचूक',
        }
      },
      features: {
        title: 'संवादासाठी सर्व काही',
        subtitle: 'प्रवेशयोग्यतेसह शक्तिशाली साधने',
        stt: {
          title: 'स्पीच टू टेक्स्ट',
          desc: 'बोललेले शब्द त्वरित मोठ्या, वाचनीय मजकुरात रूपांतरित करा।',
        },
        tts: {
          title: 'टेक्स्ट टू स्पीच',
          desc: 'तुमचा संदेश टाइप करा आणि HearMe तुमच्यासाठी बोलेल।',
        },
        sign: {
          title: 'सांकेतिक भाषा',
          desc: 'वेबकॅमद्वारे सांकेतिक भाषा ओळख।',
        },
        emergency: {
          title: 'आणीबाणी मदत',
          desc: 'एका टॅपमध्ये आणीबाणी अलर्ट आणि स्थान सामायिकरण।',
        },
      },
      translator: {
        title: 'भाषांतरक',
        subtitle: 'रिअल-टाइम स्पीच आणि मजकूर भाषांतर',
        sttTitle: 'स्पीच टू टेक्स्ट',
        sttDesc: 'माइक दाबा आणि बोला',
        ttsTitle: 'टेक्स्ट टू स्पीच',
        ttsDesc: 'खाली टाइप करा आणि बोला दाबा',
        signTitle: 'सांकेतिक भाषा डिटेक्टर',
        signDesc: 'वेबकॅम-आधारित हावभाव ओळख (डेमो मोड)',
        startListening: 'ऐकणे सुरू करा',
        stopListening: 'ऐकणे थांबवा',
        listening: 'ऐकत आहे...',
        clearText: 'साफ करा',
        copyText: 'कॉपी',
        speak: 'बोला',
        stop: 'थांबवा',
        placeholder: 'येथे तुमचा संदेश टाइप करा...',
        language: 'भाषा',
        selectLanguage: 'भाषा निवडा',
        transcript: 'ट्रान्सक्रिप्ट येथे दिसेल...',
        demoMode: 'डेमो मोड',
        webcamOff: 'कॅमेरा बंद',
        startCamera: 'कॅमेरा सुरू करा',
        stopCamera: 'कॅमेरा बंद करा',
        detectedSign: 'ओळखली खूण',
      },
      emergency: {
        title: 'आणीबाणी सहाय्य',
        subtitle: 'लवकर मदत मिळवा',
        bigButton: 'आणीबाणी',
        bigButtonSub: 'मदतीसाठी दाबा',
        sending: 'SOS पाठवत आहे...',
        messages: {
          title: 'त्वरित संदेश',
          help: 'मला त्वरित मदत हवी आहे!',
          ambulance: 'कृपया रुग्णवाहिका बोलवा!',
          lost: 'मी हरवलो आहे. कृपया मला मदत करा.',
          silent: 'मी बोलू शकत नाही. कृपया मला मदत करा.',
          fire: 'आग! कृपया 101 वर कॉल करा!',
        },
        location: {
          title: 'स्थान सामायिक करा',
          share: 'माझे स्थान सामायिक करा',
          copied: 'स्थान कॉपी केले!',
          fetching: 'स्थान मिळवत आहे...',
          success: 'स्थान सामायिक करण्यासाठी तयार',
          denied: 'स्थान प्रवेश नाकारला',
        },
        contacts: {
          title: 'आणीबाणी क्रमांक',
          police: 'पोलीस — 100',
          ambulance: 'रुग्णवाहिका — 108',
          fire: 'अग्निशमन — 101',
          women: 'महिला हेल्पलाइन — 1091',
        },
      },
      about: {
        title: 'HearMe बद्दल',
        subtitle: 'तंत्रज्ञानाद्वारे橋 बांधणे',
        mission: {
          title: 'आमचे ध्येय',
          desc: 'HearMe बधिर आणि मूक समुदायासाठी संवाद अडथळे तोडण्यासाठी बांधले गेले।',
        },
        tech: { title: 'तंत्रज्ञान स्टॅक' },
        team: {
          title: 'कोणासाठी बनवले',
          desc: 'हॅकाथॉन प्रोजेक्ट।',
        },
      },
      common: {
        darkMode: 'डार्क मोड',
        lightMode: 'लाइट मोड',
        copied: 'कॉपी केले!',
        error: 'काहीतरी चुकले',
      }
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n

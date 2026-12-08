import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  AudioLines,
  MessageCircle,
  Mic,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  Wind,
  X,
} from 'lucide-react';
import {
  fetchTherapyTtsBlob,
  registerVoicePreload,
  speakCalmFallback,
} from '../../utils/therapyVoice';

type AssistantViewMode = 'orb' | 'chat' | 'voice';
type VoiceState = 'idle' | 'speaking' | 'listening' | 'denied' | 'unsupported';

type ServiceTitle =
  | 'Individual Psychotherapy'
  | 'Family Therapy'
  | 'Couples Therapy'
  | 'Challenging Life Transitions'
  | 'Mindfulness-Based Therapy';

type ServiceFilter = 'ALL' | 'INDIVIDUALS' | 'COUPLES' | 'FAMILIES';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  recommendedService?: ServiceTitle | null;
  serviceFilter?: ServiceFilter;
  suggestCalmSpace?: boolean;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal?: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error?: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

interface MoodCheckInProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectForBooking: (service: string) => void;
  onExploreService: (filter: string) => void;
  onOpenCalmSpace: () => void;
}

const VALID_SERVICES: ServiceTitle[] = [
  'Individual Psychotherapy',
  'Family Therapy',
  'Couples Therapy',
  'Challenging Life Transitions',
  'Mindfulness-Based Therapy',
];

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function buildLocalGuideReply(
  input: string,
  history: ChatMessage[] = [],
): {
  reply: string;
  recommendedService: ServiceTitle | null;
  serviceFilter: ServiceFilter;
  suggestCalmSpace: boolean;
} {
  const q = input.toLowerCase();
  const assistantTurnCount = history.filter((m) => m.role === 'assistant').length;

  if (/\b(suicide|kill myself|end my life|want to die|hurt myself|self-harm|self harm)\b/.test(q)) {
    return {
      reply:
        'I care deeply about your safety right now—you do not have to carry this pain alone. Please reach out immediately to Malaysian emergency services at 999, Talian HEAL at 15555, or Befrienders KL at 03-7627 2929 for urgent human support.',
      recommendedService: null,
      serviceFilter: 'ALL',
      suggestCalmSpace: false,
    };
  }

  if (/\b(pass away|passed away|passes away|died|death|funeral|mourning|bereavement|lost my|lost someone)\b/.test(q)) {
    return {
      reply:
        'I am truly sorry for your loss. Grief can come in heavy, quiet waves, and it is completely natural to feel disoriented right now—if you feel comfortable sharing, who are you mourning today?',
      recommendedService: 'Challenging Life Transitions',
      serviceFilter: 'INDIVIDUALS',
      suggestCalmSpace: true,
    };
  }

  if (
    /\b(code|coding|python|javascript|typescript|html|css|sql|math|calculate|equation|weather|recipe|cook|stock|crypto|bitcoin|homework|translate|capital of|president|movie|football|score|write an email|essay)\b/.test(
      q,
    )
  ) {
    return {
      reply:
        'My only role here is psychotherapy support and answering questions about Olive & Vine Psychological Solutions. Whenever you are ready, feel free to share what has been on your mind or ask about our services.',
      recommendedService: null,
      serviceFilter: 'ALL',
      suggestCalmSpace: false,
    };
  }

  if (/\b(pillar|pillars|approach|methodology|cbt|cognitive|solution-focused|how do you work|philosophy)\b/.test(q)) {
    return {
      reply:
        'Our work rests on Five Pillars—Mindful, Safe, Collaborative, Evidence-Based, and Empathetic—blending nervous-system grounding, cognitive reframing, and practical goal setting around your pace.',
      recommendedService: 'Mindfulness-Based Therapy',
      serviceFilter: 'ALL',
      suggestCalmSpace: false,
    };
  }

  if (/\b(about|history|founder|established|2009|2015|2020|experience|vision|mission|who are you|company|olive)\b/.test(q)) {
    return {
      reply:
        'Founded in 2009 by Lalitha Manoharan, Olive & Vine offers in-clinic and private online psychotherapy across Malaysia—working to make emotional check-ins feel natural and stigma-free.',
      recommendedService: 'Individual Psychotherapy',
      serviceFilter: 'ALL',
      suggestCalmSpace: false,
    };
  }

  if (/\b(plan|plans|pricing|price|cost|fee|fees|rate|rates|package|packages)\b/.test(q)) {
    return {
      reply:
        'Our Services page features three tailored Care Plans for clients in Malaysia: Individual Therapy (1-on-1 Healing & Growth), Family Therapy (15+ Yrs Peace & Resilience), and Couples Therapy (2-in-1 Calmness & Comfort). Because plans are personalized, exact fees are shared directly via WhatsApp (011-1932 3307) or consultation.',
      recommendedService: 'Individual Psychotherapy',
      serviceFilter: 'ALL',
      suggestCalmSpace: false,
    };
  }

  if (/\b(calm space|breathing|piano|music|sound|audio|article|articles|blog|news|faq)\b/.test(q)) {
    return {
      reply:
        'Our site includes The Calm Space (4s inhale – 4s hold – 6s exhale breathing sanctuary for 1, 3, or 5 minutes with optional looping calming piano music), a searchable FAQ on the Services page, and 6 clinical insight articles.',
      recommendedService: null,
      serviceFilter: 'ALL',
      suggestCalmSpace: true,
    };
  }

  if (/\b(couple|partner|marriage|spouse|relationship|wife|husband|communicate|fight)\b/.test(q)) {
    return {
      reply:
        'Strained communication takes a heavy toll on both partners. What feels hardest between the two of you right now? Collaborative 2-in-1 Couples Therapy can also offer a balanced space to rebuild shared understanding.',
      recommendedService: 'Couples Therapy',
      serviceFilter: 'COUPLES',
      suggestCalmSpace: false,
    };
  }

  if (/\b(family|parent|child|kid|daughter|son|teen|home|household)\b/.test(q)) {
    return {
      reply:
        'Navigating tension at home is never easy. When those moments come up, what weighs on you the most? Our Family Therapy draws on 15+ years of expertise so every voice in your home feels heard.',
      recommendedService: 'Family Therapy',
      serviceFilter: 'FAMILIES',
      suggestCalmSpace: false,
    };
  }

  if (/\b(change|transition|divorce|job|career|move|moving|loss|grief|new chapter)\b/.test(q)) {
    return {
      reply:
        'Major life shifts can leave you feeling unmoored even when you try to stay strong. How have these changes been sitting with you day to day? Challenging Life Transitions care pairs empathy with solution-focused tools.',
      recommendedService: 'Challenging Life Transitions',
      serviceFilter: 'INDIVIDUALS',
      suggestCalmSpace: true,
    };
  }

  if (/\b(anxious|anxiety|stress|overwhelm|overwhelmed|panic|sleep|calm|breath|mindful|tired|burnout|sad|down|stressed)\b/.test(q)) {
    return {
      reply:
        'Carrying so much tension day to day is exhausting. Would you like to talk through what triggered that heaviness, or pause together in The Calm Space for a slow breath?',
      recommendedService: 'Mindfulness-Based Therapy',
      serviceFilter: 'INDIVIDUALS',
      suggestCalmSpace: true,
    };
  }

  if (/\b(hi|hello|hey|good morning|good afternoon|good evening|how are you)\b/.test(q)) {
    return {
      reply:
        'Hello! I am Olive & Vine’s quiet sanctuary companion for therapy questions and support across Malaysia—take a breath and let me know what is weighing on your mind.',
      recommendedService: null,
      serviceFilter: 'ALL',
      suggestCalmSpace: false,
    };
  }

  if (/\b(book|hour|hours|time|when|online|telehealth|whatsapp|appointment|contact|phone|number|address|location|where|malaysia|overseas|abroad)\b/.test(q)) {
    return {
      reply:
        'Olive & Vine serves clients in Malaysia only, open Monday–Friday (09:00 am – 05:00 pm MYT) and closed on weekends (Saturday & Sunday), for in-person and encrypted telehealth sessions. Reach us anytime on WhatsApp/Phone at 011-1932 3307 or via our confidential booking form.',
      recommendedService: 'Individual Psychotherapy',
      serviceFilter: 'ALL',
      suggestCalmSpace: false,
    };
  }

  const fallbackReplies = [
    'Thank you for sharing that with me. What feels heaviest or most present in your thoughts right now? Take your time—we can unpack it gently together.',
    'I hear how much you are carrying at the moment. When thoughts feel overwhelming like this, what emotion shows up strongest for you right now?',
    'It takes real honesty to name feelings out loud. Would you like to explore one small piece of this week, or step into guided breathing first?',
  ];

  return {
    reply: fallbackReplies[assistantTurnCount % fallbackReplies.length],
    recommendedService: 'Individual Psychotherapy',
    serviceFilter: 'INDIVIDUALS',
    suggestCalmSpace: true,
  };
}

/**
 * Luminous Pearl-Lavender-Gold Iridescent Sphere (brand-aligned AI orb centerpiece).
 */
const IridescentOrb: React.FC<{
  size?: 'lg' | 'sm';
  listening?: boolean;
  speaking?: boolean;
  thinking?: boolean;
}> = ({ size = 'lg', listening = false, speaking = false, thinking = false }) => {
  const dim = size === 'lg' ? 'w-36 h-36 sm:w-44 sm:h-44' : 'w-7 h-7';
  const activeScale =
    speaking || listening
      ? [1, 1.09, 0.97, 1.07, 1]
      : thinking
        ? [1, 1.07, 1]
        : [1, 1.035, 1];
  const duration = speaking ? 1.5 : listening ? 2.4 : thinking ? 1.4 : 5.2;

  return (
    <div className={`relative inline-flex items-center justify-center ${dim} select-none`} aria-hidden="true">
      {size === 'lg' && (
        <>
          <motion.div
            animate={{
              scale: speaking || listening ? [1, 1.26, 1] : [1, 1.1, 1],
              opacity: speaking ? [0.45, 0.78, 0.45] : [0.35, 0.65, 0.35],
            }}
            transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full blur-xl"
            style={{
              background:
                'radial-gradient(circle, rgba(200,182,218,0.65) 0%, rgba(183,212,232,0.45) 55%, rgba(230,197,122,0.32) 100%)',
            }}
          />
          {(listening || speaking) && (
            <motion.div
              animate={{ scale: [1, 1.38], opacity: [0.55, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              className="absolute inset-1 rounded-full border border-[#6A3B6E]/45"
            />
          )}
        </>
      )}

      <motion.div
        animate={{ scale: activeScale }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full h-full rounded-full overflow-hidden shadow-[0_18px_45px_rgba(106,59,110,0.22),inset_0_-10px_22px_rgba(106,59,110,0.22),inset_0_8px_18px_rgba(255,255,255,0.92)]"
        style={{
          background:
            'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.96) 0%, rgba(230,217,243,0.92) 26%, rgba(183,212,232,0.86) 54%, rgba(200,182,218,0.92) 76%, rgba(230,197,122,0.72) 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(ellipse 68% 42% at 68% 68%, rgba(207,230,221,0.75) 0%, transparent 68%), radial-gradient(ellipse 50% 34% at 32% 20%, rgba(255,255,255,0.95) 0%, transparent 65%)',
          }}
        />
      </motion.div>
    </div>
  );
};

/**
 * Floating Luminous Glass-Orb Google AI Assistant Opening Pop-Up (Text + Spoken Voice).
 */
export const MoodCheckIn: React.FC<MoodCheckInProps> = ({
  isOpen,
  onClose,
  onSelectForBooking,
  onExploreService,
  onOpenCalmSpace,
}) => {
  const [viewMode, setViewMode] = useState<AssistantViewMode>('orb');
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const stayInVoiceRef = useRef(false);
  const greetedOpenRef = useRef(false);

  const GREETING_SPEECH =
    'Welcome to Olive and Vine Psychotherapy. How are you feeling today? Take your time and share what is on your mind.';

  const speakTimerRef = useRef<number | null>(null);
  const ttsAbortRef = useRef<AbortController | null>(null);
  const ttsAudioRef = useRef<HTMLAudioElement | null>(null);
  const ttsBlobUrlRef = useRef<string | null>(null);
  const pendingPlayRef = useRef<(() => void) | null>(null);
  const speakSeqRef = useRef(0);
  const [awaitingGestureForVoice, setAwaitingGestureForVoice] = useState(false);

  useEffect(() => registerVoicePreload(), []);

  const stopSpeech = () => {
    speakSeqRef.current += 1;
    pendingPlayRef.current = null;
    setAwaitingGestureForVoice(false);
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    if (ttsAbortRef.current) {
      ttsAbortRef.current.abort();
      ttsAbortRef.current = null;
    }
    if (ttsAudioRef.current) {
      ttsAudioRef.current.pause();
      ttsAudioRef.current.src = '';
      ttsAudioRef.current = null;
    }
    if (ttsBlobUrlRef.current) {
      URL.revokeObjectURL(ttsBlobUrlRef.current);
      ttsBlobUrlRef.current = null;
    }
    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      (window.speechSynthesis.speaking || window.speechSynthesis.pending)
    ) {
      window.speechSynthesis.cancel();
    }
  };

  const stopMic = () => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
  };

  const speakWithCalmFallback = (text: string, seq: number, onDone?: () => void) => {
    speakCalmFallback({
      text,
      rate: 0.94,
      pitch: 1.02,
      volume: 0.9,
      timerRef: speakTimerRef,
      isCurrent: () => seq === speakSeqRef.current,
      onStart: () => setVoiceState('speaking'),
      onEnd: () => {
        setVoiceState((prev) => (prev === 'speaking' ? 'idle' : prev));
        onDone?.();
      },
    });
  };

  const speakText = (text: string, onDone?: () => void, forceEnable = false) => {
    if ((!voiceEnabled && !forceEnable) || !text.trim()) {
      onDone?.();
      return;
    }

    stopSpeech();
    const seq = speakSeqRef.current;
    const controller = new AbortController();
    ttsAbortRef.current = controller;

    // Create audio element synchronously during gesture/call so async TTS preserves activation when triggered by click
    const audio = new Audio();
    audio.volume = 0.88;
    ttsAudioRef.current = audio;

    void (async () => {
      try {
        const wavBlob = await fetchTherapyTtsBlob(text, { signal: controller.signal });
        if (seq !== speakSeqRef.current) return;
        if (!wavBlob) {
          speakWithCalmFallback(text, seq, onDone);
          return;
        }

        const blobUrl = URL.createObjectURL(wavBlob);
        ttsBlobUrlRef.current = blobUrl;
        audio.src = blobUrl;

        const cleanupAudio = () => {
          if (ttsAudioRef.current === audio) {
            ttsAudioRef.current = null;
          }
          if (ttsBlobUrlRef.current === blobUrl) {
            URL.revokeObjectURL(blobUrl);
            ttsBlobUrlRef.current = null;
          }
        };

        audio.onplay = () => {
          if (seq === speakSeqRef.current) {
            setAwaitingGestureForVoice(false);
            pendingPlayRef.current = null;
            setVoiceState('speaking');
          }
        };
        audio.onended = () => {
          cleanupAudio();
          if (seq === speakSeqRef.current) {
            setVoiceState((prev) => (prev === 'speaking' ? 'idle' : prev));
            onDone?.();
          }
        };
        audio.onerror = () => {
          cleanupAudio();
          if (seq === speakSeqRef.current) {
            speakWithCalmFallback(text, seq, onDone);
          }
        };

        try {
          await audio.play();
        } catch (playErr) {
          if (seq !== speakSeqRef.current) return;
          // Autoplay blocked before first page gesture: keep warm Gemini WAV ready for immediate unlock on first tap/key
          if (playErr instanceof DOMException && playErr.name === 'NotAllowedError') {
            setAwaitingGestureForVoice(true);
            pendingPlayRef.current = () => {
              if (seq !== speakSeqRef.current) return;
              setAwaitingGestureForVoice(false);
              pendingPlayRef.current = null;
              void audio.play().catch(() => {
                cleanupAudio();
                if (seq === speakSeqRef.current) {
                  speakWithCalmFallback(text, seq, onDone);
                }
              });
            };
            return;
          }
          cleanupAudio();
          speakWithCalmFallback(text, seq, onDone);
        }
      } catch (err) {
        if (seq !== speakSeqRef.current) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        speakWithCalmFallback(text, seq, onDone);
      }
    })();
  };

  const speakGreetingRef = useRef<() => void>(() => {});
  speakGreetingRef.current = () => {
    speakText(GREETING_SPEECH);
  };

  useEffect(() => {
    if (!isOpen) {
      greetedOpenRef.current = false;
      stopMic();
      stopSpeech();
      setVoiceState('idle');
      return;
    }
    if (!greetedOpenRef.current) {
      greetedOpenRef.current = true;
      speakGreetingRef.current();
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      pendingPlayRef.current?.();
    };
    const onPointerUnlock = () => {
      pendingPlayRef.current?.();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerUnlock);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerUnlock);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (viewMode === 'chat' && chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, viewMode]);

  const sendPrompt = async (rawText: string, fromVoice = false) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: nowTimeLabel(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputValue('');
    if (!fromVoice) {
      setViewMode('chat');
    }
    setIsLoading(true);

    let replyText = '';
    let recommendedService: ServiceTitle | null = null;
    let serviceFilter: ServiceFilter = 'ALL';
    let suggestCalmSpace = false;

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          reply?: string;
          recommendedService?: string | null;
          serviceFilter?: ServiceFilter;
          suggestCalmSpace?: boolean;
        };
        if (data.reply) {
          replyText = data.reply;
          recommendedService = VALID_SERVICES.includes(data.recommendedService as ServiceTitle)
            ? (data.recommendedService as ServiceTitle)
            : null;
          serviceFilter = data.serviceFilter || 'ALL';
          suggestCalmSpace = Boolean(data.suggestCalmSpace);
        }
      }
    } catch {
      // Fall back smoothly when no live API key is configured
    }

    if (!replyText) {
      const fallback = buildLocalGuideReply(trimmed, nextHistory);
      replyText = fallback.reply;
      recommendedService = fallback.recommendedService;
      serviceFilter = fallback.serviceFilter;
      suggestCalmSpace = fallback.suggestCalmSpace;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: replyText,
        timestamp: nowTimeLabel(),
        recommendedService,
        serviceFilter,
        suggestCalmSpace,
      },
    ]);
    setIsLoading(false);

    speakText(replyText, () => {
      if (stayInVoiceRef.current) {
        beginSpeechCapture();
      }
    });
  };

  const beginSpeechCapture = () => {
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechCtor) {
      setVoiceState('unsupported');
      return;
    }

    stopMic();
    setVoiceState('listening');

    try {
      const rec = new SpeechCtor();
      rec.lang = 'en-MY';
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      let latestFinal = '';
      rec.onresult = (e) => {
        for (let i = 0; i < e.results.length; i += 1) {
          const item = e.results[i];
          const text = item[0]?.transcript || '';
          if (item.isFinal) {
            latestFinal += `${text} `;
          }
        }
        if (latestFinal.trim()) {
          rec.stop();
          void sendPrompt(latestFinal.trim(), true);
        }
      };

      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          setVoiceState('denied');
        } else if (e.error === 'no-speech' || e.error === 'aborted') {
          setVoiceState('idle');
        } else {
          setVoiceState('unsupported');
        }
      };

      rec.onend = () => {
        recognitionRef.current = null;
        setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
      };

      recognitionRef.current = rec;
      rec.start();
    } catch {
      setVoiceState('unsupported');
    }
  };

  const startVoiceMode = () => {
    stayInVoiceRef.current = true;
    setVoiceEnabled(true);
    setViewMode('voice');
    speakText(
      "Hi there, I'm here to listen. Tell me how you are feeling today.",
      () => {
        if (stayInVoiceRef.current) {
          beginSpeechCapture();
        }
      },
      true
    );
  };

  const exitVoiceToChat = () => {
    stayInVoiceRef.current = false;
    stopMic();
    stopSpeech();
    setVoiceState('idle');
    setViewMode(viewMode === 'voice' && messages.length > 0 ? 'chat' : 'orb');
    window.setTimeout(() => inputRef.current?.focus(), 120);
  };

  const handleReset = () => {
    stayInVoiceRef.current = false;
    stopMic();
    stopSpeech();
    setMessages([]);
    setInputValue('');
    setVoiceState('idle');
    setViewMode('orb');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-assistant-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2E1F3D]/40 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[420px] rounded-[34px] border border-[#D4AF5A]/65 shadow-[0_30px_80px_rgba(106,59,110,0.30)] overflow-hidden flex flex-col justify-between h-[min(590px,88dvh)] max-h-[90dvh]"
            style={{
              background:
                'linear-gradient(155deg, #ECE5F8 0%, #F7F4FB 46%, #EFF4F0 78%, #FAF6EC 100%)',
            }}
          >
            {/* Top Navigation Strip */}
            <div className="relative z-10 shrink-0 flex items-center justify-between px-5 pt-5 pb-2">
              {viewMode === 'orb' ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCalmSpace();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-[#D4AF5A]/50 text-[#556B3F] text-[11px] font-bold tracking-wide shadow-xs transition-colors cursor-pointer"
                >
                  <Wind className="w-3.5 h-3.5 text-[#6A3B6E]" />
                  <span>Calm Space</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={exitVoiceToChat}
                  aria-label="Back to assistant greeting"
                  className="w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-[#D9D2C5] text-[#2D2C28] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}

              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6A3B6E]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF5A]" aria-hidden="true" />
                <span>{viewMode === 'voice' ? 'Voice Therapy' : 'Psychotherapy AI'}</span>
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const next = !voiceEnabled;
                    setVoiceEnabled(next);
                    if (!next) {
                      stopSpeech();
                    } else if (viewMode === 'orb') {
                      speakText(GREETING_SPEECH, undefined, true);
                    }
                  }}
                  aria-label={voiceEnabled ? 'Mute AI spoken voice' : 'Enable AI spoken voice'}
                  title={voiceEnabled ? 'AI Voice On' : 'AI Voice Muted'}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center shadow-xs transition-colors cursor-pointer ${
                    voiceEnabled
                      ? 'bg-[#EFEAF6] border-[#C8B6DA] text-[#6A3B6E]'
                      : 'bg-white/85 border-[#D9D2C5] text-[#7A756B]'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>

                {messages.length > 0 && viewMode === 'chat' && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="New conversation"
                    title="Start fresh"
                    className="w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-[#D9D2C5] text-[#5F5A52] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close AI Assistant"
                  className="w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-[#D9D2C5] text-[#5F5A52] hover:text-[#2D2C28] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* MODE 1: MINIMAL FLOATING ORB GREETING */}
            {viewMode === 'orb' && (
              <div className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col items-center justify-center px-7 py-4 text-center">
                <button
                  type="button"
                  onClick={() => {
                    if (pendingPlayRef.current) {
                      pendingPlayRef.current();
                    } else {
                      setVoiceEnabled(true);
                      speakText(GREETING_SPEECH, undefined, true);
                    }
                  }}
                  aria-label="Play AI welcome voice"
                  className="cursor-pointer focus:outline-none rounded-full shrink-0"
                >
                  <IridescentOrb size="lg" speaking={voiceState === 'speaking'} />
                </button>

                <h2
                  id="ai-assistant-title"
                  className="font-editorial text-[26px] sm:text-[30px] font-semibold text-[#2D2C28] leading-[1.15] tracking-tight mt-5 mb-2"
                >
                  How are you feeling today?
                </h2>
                <p className="text-xs text-[#6B655D]">
                  {voiceState === 'speaking'
                    ? 'Speaking aloud — type or tap the mic anytime.'
                    : awaitingGestureForVoice
                      ? 'Tap the orb above to hear my welcome voice aloud.'
                      : 'Type below or tap the mic for your psychotherapy check-in.'}
                </p>
              </div>
            )}

            {/* MODE 2: INTERACTIVE AI CHAT */}
            {viewMode === 'chat' && (
              <div
                ref={chatScrollRef}
                data-lenis-prevent
                className="relative z-10 flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain chat-scrollbar px-5 py-3 space-y-4"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`flex items-end gap-2 max-w-[88%] ${
                        msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      {msg.role === 'assistant' && (
                        <div className="shrink-0 mb-1">
                          <IridescentOrb size="sm" speaking={voiceState === 'speaking'} />
                        </div>
                      )}
                      <div
                        className={`px-4 py-3 text-[13px] leading-relaxed shadow-xs ${
                          msg.role === 'user'
                            ? 'bg-white text-[#2D2C28] rounded-[20px] rounded-br-sm border border-[#E6D9F3]'
                            : 'bg-white/90 text-[#2D2C28] rounded-[20px] rounded-bl-sm border border-[#D4AF5A]/45'
                        }`}
                      >
                        {msg.text}

                        {msg.role === 'assistant' && (
                          <div className="mt-2.5 pt-2 border-t border-[#EFEAF6] flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setVoiceEnabled(true);
                                speakText(msg.text, undefined, true);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-[#EFEAF6] border border-[#E4DFD4] text-[#6A3B6E] text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>Listen</span>
                            </button>
                            {msg.recommendedService && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onSelectForBooking(msg.recommendedService as string);
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#556B3F] hover:bg-[#425430] text-white text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                              >
                                <span>Book {msg.recommendedService}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </button>
                            )}
                            {msg.serviceFilter && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onExploreService(msg.serviceFilter as string);
                                }}
                                className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FAF6EC] hover:bg-[#F2EFE4] border border-[#D4AF5A]/60 text-[#2D2C28] text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                              >
                                Explore Care
                              </button>
                            )}
                            {msg.suggestCalmSpace && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onOpenCalmSpace();
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFEAF6] hover:bg-[#E4DAEE] text-[#6A3B6E] text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                              >
                                <Wind className="w-3 h-3" />
                                <span>Calm Space</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="text-[10px] text-[#7A756B] mt-1 px-2">{msg.timestamp}</span>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-2.5 px-1">
                    <IridescentOrb size="sm" thinking />
                    <span className="text-xs italic text-[#6A3B6E]">Listening thoughtfully...</span>
                  </div>
                )}
              </div>
            )}

            {/* MODE 3: VOICE LISTENING & SPEAKING ORB VIEW */}
            {viewMode === 'voice' && (
              <div className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col items-center justify-center px-7 py-5 text-center">
                <IridescentOrb
                  size="lg"
                  listening={voiceState === 'listening'}
                  speaking={voiceState === 'speaking'}
                  thinking={isLoading}
                />

                <p className="font-editorial text-2xl font-semibold text-[#2D2C28] leading-snug mt-6 mb-2">
                  {voiceState === 'denied'
                    ? 'Microphone access is blocked in your browser.'
                    : voiceState === 'unsupported'
                      ? 'Voice capture is unavailable in this browser—please use chat.'
                      : isLoading
                        ? 'Reflecting thoughtfully...'
                        : voiceState === 'speaking'
                          ? 'Speaking aloud...'
                          : voiceState === 'listening'
                            ? 'I’m listening. Speak freely.'
                            : 'How can I support you today? Speak freely.'}
                </p>

                <span className="text-xs font-bold tracking-[0.16em] text-[#6A3B6E] uppercase">
                  {voiceState === 'speaking'
                    ? 'speaking...'
                    : voiceState === 'listening'
                      ? 'listening...'
                      : isLoading
                        ? 'thinking...'
                        : 'tap mic to speak'}
                </span>

                <div className="mt-7 flex items-center justify-center gap-5">
                  <button
                    type="button"
                    onClick={exitVoiceToChat}
                    aria-label="Switch to text chat"
                    className="w-11 h-11 rounded-full bg-white/85 hover:bg-white border border-[#D9D2C5] text-[#2D2C28] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={beginSpeechCapture}
                    aria-label="Tap to speak again"
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C8B6DA] via-[#B7D4E8] to-[#E6C57A] text-[#2D2C28] flex items-center justify-center shadow-[0_10px_28px_rgba(106,59,110,0.28)] border border-white/80 cursor-pointer"
                  >
                    <AudioLines className="w-6 h-6" />
                  </button>

                  <button
                    type="button"
                    onClick={exitVoiceToChat}
                    aria-label="Stop listening"
                    className="w-11 h-11 rounded-full bg-white/85 hover:bg-white border border-[#D9D2C5] text-[#5F5A52] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* BOTTOM FLOATING "ASK ME ANYTHING..." INPUT PILL BAR */}
            {viewMode !== 'voice' && (
              <div className="relative z-10 shrink-0 px-5 pb-5 pt-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendPrompt(inputValue, false);
                  }}
                  className="bg-white/90 backdrop-blur-md rounded-[26px] border border-[#D4AF5A]/55 shadow-[0_10px_28px_rgba(106,59,110,0.10)] p-2 pl-4 flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="What's on your mind?"
                    className="flex-1 bg-transparent text-sm text-[#2D2C28] placeholder:text-[#8E8A80] focus:outline-none min-w-0"
                  />

                  <button
                    type="button"
                    onClick={startVoiceMode}
                    aria-label="Voice check-in"
                    title="Speak with Psychotherapy AI"
                    className="w-9 h-9 rounded-full text-[#5F5A52] hover:text-[#6A3B6E] hover:bg-[#EFEAF6] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <Mic className="w-4 h-4" />
                  </button>

                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isLoading}
                    aria-label="Send message"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm transition-all cursor-pointer shrink-0 disabled:opacity-45"
                    style={{
                      background:
                        'linear-gradient(135deg, #6A3B6E 0%, #556B3F 58%, #C8A24A 100%)',
                    }}
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

                <p className="text-[10px] text-center text-[#7A756B] mt-2">
                  Psychotherapy AI only — supportive care, not clinical diagnosis.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

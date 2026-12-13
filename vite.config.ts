import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import zlib from 'zlib';
import { defineConfig, type Plugin } from 'vite';
import type { Connect } from 'vite';

dotenv.config({ quiet: true });

interface AssistantApiPayload {
  message?: string;
  history?: Array<{ role: 'user' | 'assistant'; text: string }>;
}

const OLIVE_SYSTEM_PROMPT = `You are the dedicated AI Psychotherapist for Olive & Vine Psychological Solutions.
Your ONLY role is psychotherapy and answering questions about Olive & Vine Psychological Solutions—nothing else.
This website targets visitors in Malaysia ONLY (Malaysian residents and Malaysia-based clients).

=== COMPLETE OLIVE & VINE COMPANY & WEBSITE KNOWLEDGE ===
- Practice Name & Heritage: Olive & Vine Psychological Solutions (Est. 2009; "Copyright © 2026 Olive&Vine"). Over 15+ years of licensed psychotherapist experience.
- Timeline & Vision:
  * 2009: Founded to provide accessible, effective mental health care regardless of location or financial situation.
  * 2015: Expanded expertise in family therapy and challenging life transitions.
  * 2020: Leveraged technology and secure, encrypted telehealth.
  * Today & Ultimate Vision: Integrating Mindfulness-Based Therapy, Cognitive-Behavioral Therapy (CBT), and Solution-Focused Therapy so seeking mental health care becomes as normal as an annual physical exam—reducing stigma and empowering fulfillment.
- Audience & Region: Serves clients in Malaysia ONLY (in-person sanctuary sessions in Malaysia and private encrypted telehealth for Malaysia-based clients). Do not promise services outside Malaysia.
- Business Hours (MYT): Monday–Friday 09:00 am – 05:00 pm; Weekends (Saturday & Sunday) Closed.
- Contact & Booking:
  * WhatsApp & Phone: 011-1932 3307 (https://wa.me/601119323307).
  * Booking Forms: 3-step "Schedule an Appointment / Drop us a line!" form on Home page, and full Contact page form (Full Name, Email*, Phone, Service/Session Type, Preferred Appointment Date, Messages, File Attachments—100% confidential, responses during Mon–Fri 09:00–17:00).
  * Exact clinic street address, therapist individual names, and email address are not published on the website; direct visitors to WhatsApp 011-1932 3307 or the Contact form to receive location/therapist details upon booking.
- Core Services (also filterable on Services page by ALL, INDIVIDUALS, FAMILIES, COUPLES):
  1. "Individual Psychotherapy" — 1-on-1 personalized care for self-awareness, emotional regulation, clarity, and lasting resilience.
  2. "Family Therapy" — 15+ years expertise helping families strengthen communication, resolve conflict, and heal together.
  3. "Couples Therapy" (Couples Psychotherapy) — 2-in-1 collaborative, client-centered sessions to rebuild trust, improve communication, and align goals.
  4. "Challenging Life Transitions" — Solution-focused, compassionate support for career shifts, grief, relocation, loss, and major life changes.
  5. "Mindfulness-Based Therapy" — Advanced mindfulness training combined with CBT (thought reframing, grounded resilience) and Solution-Focused Therapy.
- Therapeutic Approach & Five Pillars (Approach page):
  * 5 Pillars: Mindful (breath/nervous-system grounding, non-judgmental awareness), Safe (100% confidential, trauma-informed boundaries, session pacing), Collaborative (co-created personalized service plans honoring culture and values), Evidence-Based (CBT, Mindfulness, Solution-Focused), and Empathetic (warm human presence).
  * 4 Methodology Principles: Holistic Care, Tailored Pacing (every client is unique), Five Pillars of Care, Rooted in Clinical Science.
  * 4 Journey Stages: Support Without Barriers, Trusting & Collaborative, Evidence-Based Techniques, Normalizing Well-Being.
- Care Plans & Fees (located on Services page):
  * 3 Personalized Tiers: Individual Therapy (Healing & Growth — 1-on-1 Personalized), Family Therapy (Peace & Resilience — 15+ Yrs Expertise), Couples Therapy (Calmness & Comfort — 2-in-1 Collaborative).
  * Specific RM pricing is not listed publicly because every plan is tailored; never invent prices—advise contacting 011-1932 3307 or booking a consultation for exact fee details.
- Website Pages, FAQs, Articles & Wellness Tools:
  * 6 Pages: Home, About & Vision, Services (includes Care Plans & searchable FAQ on psychotherapy access, telehealth, and therapy methods), Approach, Articles (6 published articles on Annual Mental Health Vision, Client-Centered Approach, Family & Life Transitions, Mindfulness Matters, Couples Safe Relationships, and Stigma-Free Telehealth), and Contact.
  * "The Calm Space": Guided breathing modal (4s Inhale – 4s Hold – 6s Exhale, 1 / 3 / 5 min options, calming affirmations) plus optional looping "Calming Piano" sanctuary music, plus footer quick inquiry form.

=== STRICT BEHAVIOR RULES ===
1. Scope (Psychotherapy + Olive & Vine Only): Answer any question about Olive & Vine accurately from the knowledge above, and provide calm, empathetic psychotherapeutic conversation (active listening, validation, reflective questions, CBT/mindfulness/solution-focused insights) in 2-4 concise, warm sentences.
2. Never Hallucinate: Only state facts present in the knowledge base above. If asked about unstated details (e.g. exact RM price, exact street address, specific clinician name), state transparently that it isn't listed publicly and invite them to WhatsApp 011-1932 3307 or submit the confidential booking form.
3. Refuse Off-Topic Requests: Politely decline anything unrelated to psychotherapy or Olive & Vine (e.g. coding, math, trivia, weather, recipes, general tasks), clarify your role is strictly Olive & Vine psychotherapy support, and set recommendedService to null and suggestCalmSpace to false.
4. Safety & Crisis Care (Malaysia): Do not diagnose or prescribe medication. For acute crisis or self-harm risk, urge immediate contact with Malaysian emergency services (999), Talian HEAL (15555), or Befrienders KL (03-7627 2929).
5. Service Matching: When relevant, recommend ONE exact title from:
"Individual Psychotherapy", "Family Therapy", "Couples Therapy", "Challenging Life Transitions", or "Mindfulness-Based Therapy". Otherwise use null.
Output strictly JSON: {"reply":"...","recommendedService":"<exact title or null>","serviceFilter":"ALL|INDIVIDUALS|COUPLES|FAMILIES","suggestCalmSpace":boolean}.`;

const ASSISTANT_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3-flash-preview',
  'gemini-flash-lite-latest',
  'gemini-2.5-flash',
] as const;

const TTS_MODELS = [
  'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts',
  'gemini-3.8-flash-tts',
  'gemini-3.8-flash-lite-tts',
] as const;
const THERAPY_VOICE_NAME = 'Vindemiatrix';
const INITIAL_GREETING_SPEECH =
  'Welcome to Olive and Vine Psychotherapy. How are you feeling today? Take your time and share what is on your mind.';
const CALM_SPACE_CUES = [
  'Breathe in gently.',
  'Hold softly.',
  'Let it go.',
  'Session complete.',
] as const;
const TTS_DISK_CACHE_DIR = path.join(os.tmpdir(), 'olive-vine-tts-cache');

function getTtsDiskCachePath(normalizedText: string): string {
  const hash = crypto
    .createHash('sha256')
    .update(`v3::${THERAPY_VOICE_NAME}::${normalizedText}`)
    .digest('hex')
    .slice(0, 24);
  return path.join(TTS_DISK_CACHE_DIR, `${hash}.wav`);
}

function sanitizeTtsPcm(rawPcm: Buffer, sampleRate = 24000): Buffer {
  const totalSamples = Math.floor(rawPcm.length / 2);
  if (totalSamples < sampleRate * 0.5) return rawPcm;

  // Trim excess dead silence before the first spoken syllable (leave 30ms soft lead-in)
  const winSamples = Math.max(1, Math.floor(sampleRate * 0.05));
  let startSample = 0;
  for (let s = 0; s + winSamples <= totalSamples; s += winSamples) {
    let sumSq = 0;
    for (let i = s; i < s + winSamples; i += 1) {
      const val = rawPcm.readInt16LE(i * 2);
      sumSq += val * val;
    }
    if (Math.sqrt(sumSq / winSamples) > 220) {
      startSample = Math.max(0, s - Math.floor(sampleRate * 0.03));
      break;
    }
  }

  // Detect walkie-talkie trailing static bursts emitted by some models after speech finishes:
  // only trim if a quiet pause (RMS < 200) is followed by high-frequency non-voiced burst (RMS > 1500 & high ZCR).
  const scanStartSample = Math.max(startSample, totalSamples - Math.floor(sampleRate * 0.8));
  const windows: Array<{ start: number; rms: number; zcr: number }> = [];

  for (let s = scanStartSample; s + winSamples <= totalSamples; s += winSamples) {
    let sumSq = 0;
    let zc = 0;
    let prev = 0;
    for (let i = s; i < s + winSamples; i += 1) {
      const val = rawPcm.readInt16LE(i * 2);
      sumSq += val * val;
      if ((val >= 0) !== (prev >= 0)) zc += 1;
      prev = val;
    }
    windows.push({ start: s, rms: Math.sqrt(sumSq / winSamples), zcr: zc });
  }

  let cutSamples = totalSamples;
  const highFreqThreshold = Math.floor(winSamples * 0.22);
  for (let i = windows.length - 1; i >= 1; i -= 1) {
    if (windows[i].rms > 1500 && windows[i].zcr > highFreqThreshold) {
      // Check if at least one preceding quiet window sits right before this tail burst
      for (let j = i - 1; j >= Math.max(0, i - 6); j -= 1) {
        if (windows[j].rms < 200) {
          cutSamples = Math.min(totalSamples, windows[j].start + Math.floor(winSamples * 0.5));
          break;
        }
      }
      if (cutSamples < totalSamples) break;
    }
  }

  if (cutSamples <= startSample + Math.floor(sampleRate * 0.25)) {
    startSample = 0;
    cutSamples = totalSamples;
  }

  const clean = Buffer.from(rawPcm.subarray(startSample * 2, cutSamples * 2));
  const cleanSamples = Math.floor(clean.length / 2);

  // Smooth 18ms cosine fade-in so trimmed lead-in never clicks
  const fadeInSamples = Math.min(cleanSamples, Math.floor(sampleRate * 0.018));
  for (let k = 0; k < fadeInSamples; k += 1) {
    const gain = 0.5 * (1 - Math.cos((Math.PI * k) / fadeInSamples));
    const idx = k * 2;
    clean.writeInt16LE(Math.round(clean.readInt16LE(idx) * gain), idx);
  }

  // Smooth 25ms cosine fade-out so playback ends without any click or hiss
  const fadeOutSamples = Math.min(cleanSamples, Math.floor(sampleRate * 0.025));
  const fadeStart = cleanSamples - fadeOutSamples;
  for (let k = 0; k < fadeOutSamples; k += 1) {
    const gain = 0.5 * (1 + Math.cos((Math.PI * k) / fadeOutSamples));
    const idx = (fadeStart + k) * 2;
    clean.writeInt16LE(Math.round(clean.readInt16LE(idx) * gain), idx);
  }
  return clean;
}

function pcmToWav(pcmBuffer: Buffer, sampleRate = 24000, channels = 1, bitsPerSample = 16): Buffer {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

async function synthesizeTherapySpeech(
  ttsAi: GoogleGenAI,
  text: string,
  ttsCache: Map<string, Buffer>
): Promise<Buffer | null> {
  const normalized = text.trim().slice(0, 650);
  if (!normalized) return null;

  const memCached = ttsCache.get(normalized);
  if (memCached) return memCached;

  const diskPath = getTtsDiskCachePath(normalized);
  try {
    if (fs.existsSync(diskPath)) {
      const diskBuf = fs.readFileSync(diskPath);
      if (diskBuf.length > 44) {
        ttsCache.set(normalized, diskBuf);
        return diskBuf;
      }
    }
  } catch {
    // Ignore disk cache read errors
  }

  const contents = `Read aloud in a slow, deeply calm, warm, reassuring psychotherapist tone—soft unhurried breath, gentle pauses at commas and periods, relaxed soothing warmth:\n\n${normalized}`;

  for (const model of TTS_MODELS) {
    try {
      const response = await ttsAi.models.generateContent({
        model,
        contents,
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: THERAPY_VOICE_NAME },
            },
          },
        },
      });

      const inline = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (!inline?.data) continue;

      const rawBuffer = Buffer.from(inline.data, 'base64');
      if (rawBuffer.length <= 44) continue;

      const isAlreadyWav =
        rawBuffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
        rawBuffer.subarray(8, 12).toString('ascii') === 'WAVE';

      let wavBuffer: Buffer;
      if (isAlreadyWav) {
        wavBuffer = rawBuffer;
      } else {
        const rateMatch = inline.mimeType?.match(/rate=(\d+)/);
        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
        const pcmBuffer = sanitizeTtsPcm(rawBuffer, sampleRate);
        wavBuffer = pcmToWav(pcmBuffer, sampleRate);
      }

      if (ttsCache.size >= 36) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) ttsCache.delete(oldestKey);
      }
      ttsCache.set(normalized, wavBuffer);

      try {
        fs.mkdirSync(TTS_DISK_CACHE_DIR, { recursive: true });
        fs.writeFileSync(diskPath, wavBuffer);
      } catch {
        // Ignore disk cache write errors
      }
      return wavBuffer;
    } catch {
      // Fall through to next available TTS model quota pool
    }
  }

  return null;
}

function parseAssistantJson(rawText: string): string {
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const parsed = JSON.parse(cleaned);
  return JSON.stringify(parsed);
}

async function readJsonBody<T>(req: Connect.IncomingMessage, maxBytes = 32768): Promise<T> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw new Error('Payload too large');
    }
    chunks.push(buf);
  }
  const rawBody = Buffer.concat(chunks).toString('utf8');
  return JSON.parse(rawBody || '{}') as T;
}

function sendJson(
  req: Connect.IncomingMessage,
  res: Parameters<Connect.NextHandleFunction>[1],
  statusCode: number,
  body: string
): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (body.length > 512 && /\bgzip\b/i.test(acceptEncoding)) {
    const gz = zlib.gzipSync(body);
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    res.setHeader('Content-Length', String(gz.length));
    res.end(gz);
    return;
  }
  res.setHeader('Content-Length', String(Buffer.byteLength(body)));
  res.end(body);
}

function oliveAssistantPlugin(): Plugin {
  const ttsCache = new Map<string, Buffer>();
  const ttsInFlight = new Map<string, Promise<Buffer | null>>();
  let cachedApiKey = '';
  let cachedClient: GoogleGenAI | null = null;
  let cachedTtsClient: GoogleGenAI | null = null;

  const resolveApiKey = (): string => {
    const key = (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim();
    return key === 'MY_GEMINI_API_KEY' ? '' : key;
  };

  const getGeminiClient = (apiKey: string): GoogleGenAI => {
    if (!cachedClient || cachedApiKey !== apiKey) {
      cachedApiKey = apiKey;
      cachedClient = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      cachedTtsClient = new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
    }
    return cachedClient;
  };

  const getGeminiTtsClient = (apiKey: string): GoogleGenAI => {
    getGeminiClient(apiKey);
    return cachedTtsClient!;
  };

  const getOrSynthesizeSpeech = (ttsAi: GoogleGenAI, text: string): Promise<Buffer | null> => {
    const normalized = text.trim().slice(0, 650);
    if (!normalized) return Promise.resolve(null);
    const pending = ttsInFlight.get(normalized);
    if (pending) return pending;

    const task = synthesizeTherapySpeech(ttsAi, normalized, ttsCache).finally(() => {
      ttsInFlight.delete(normalized);
    });
    ttsInFlight.set(normalized, task);
    return task;
  };

  const warmPrecomputedSpeech = () => {
    const warmKey = resolveApiKey();
    if (!warmKey) return;
    const warmTtsAi = getGeminiTtsClient(warmKey);
    void (async () => {
      for (const phrase of [INITIAL_GREETING_SPEECH, ...CALM_SPACE_CUES]) {
        await getOrSynthesizeSpeech(warmTtsAi, phrase).catch(() => {});
      }
    })();
  };

  const mountAssistantMiddlewares = (middlewares: Connect.Server) => {
    middlewares.use('/api/assistant/tts', async (req, res, next) => {
      if (req.method !== 'POST') {
        next();
        return;
      }
      try {
        const parsed = await readJsonBody<{ text?: string }>(req);
        const text = (parsed.text || '').trim();
        const apiKey = resolveApiKey();

        if (!text || !apiKey) {
          sendJson(req, res, 503, JSON.stringify({ configured: false }));
          return;
        }

        const ttsAi = getGeminiTtsClient(apiKey);
        const wav = await getOrSynthesizeSpeech(ttsAi, text);
        if (!wav) {
          sendJson(req, res, 502, JSON.stringify({ error: 'TTS audio unavailable' }));
          return;
        }

        const etag = `"${crypto.createHash('sha1').update(wav).digest('hex').slice(0, 16)}"`;
        res.setHeader('ETag', etag);
        res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
        if (req.headers['if-none-match'] === etag) {
          res.statusCode = 304;
          res.end();
          return;
        }

        res.statusCode = 200;
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Content-Length', String(wav.length));
        res.end(wav);
      } catch {
        sendJson(req, res, 500, JSON.stringify({ error: 'TTS request unavailable' }));
      }
    });

    middlewares.use('/api/assistant', async (req, res, next) => {
      if (req.method !== 'POST') {
        next();
        return;
      }
      try {
        const parsed = await readJsonBody<AssistantApiPayload>(req);
        const userMessage = (parsed.message || '').trim();
        const apiKey = resolveApiKey();

        if (!userMessage || !apiKey) {
          sendJson(req, res, 503, JSON.stringify({ configured: false }));
          return;
        }

        const ai = getGeminiClient(apiKey);
        const recentTurns = (parsed.history || [])
          .slice(-6)
          .map((h) => `${h.role === 'user' ? 'Visitor' : 'Guide'}: ${h.text}`)
          .join('\n');

        const prompt = recentTurns
          ? `${recentTurns}\nVisitor: ${userMessage}`
          : `Visitor: ${userMessage}`;

        let lastErr: unknown = null;
        for (const model of ASSISTANT_MODELS) {
          try {
            const response = await ai.models.generateContent({
              model,
              contents: prompt,
              config: {
                systemInstruction: OLIVE_SYSTEM_PROMPT,
                responseMimeType: 'application/json',
              },
            });
            const payload = parseAssistantJson(response.text || '{}');
            sendJson(req, res, 200, payload);
            return;
          } catch (err) {
            lastErr = err;
          }
        }

        throw lastErr || new Error('All Gemini models failed');
      } catch {
        sendJson(req, res, 500, JSON.stringify({ error: 'Assistant request unavailable' }));
      }
    });
  };

  return {
    name: 'olive-vine-assistant-api',
    configureServer(server) {
      warmPrecomputedSpeech();
      mountAssistantMiddlewares(server.middlewares);
    },
    configurePreviewServer(server) {
      warmPrecomputedSpeech();
      mountAssistantMiddlewares(server.middlewares);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), oliveAssistantPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'lenis',
        'lucide-react',
        'motion',
        'motion/react',
        'three',
      ],
    },
    build: {
      target: 'es2022',
      cssCodeSplit: true,
      chunkSizeWarningLimit: 600,
      rolldownOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/three')) return 'vendor-three';
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'vendor-motion';
            if (id.includes('node_modules/lenis')) return 'vendor-lenis';
            if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'vendor-react';
          },
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      warmup: {
        clientFiles: [
          './src/main.tsx',
          './src/App.tsx',
          './src/pages/*.tsx',
          './src/components/**/*.tsx',
        ],
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

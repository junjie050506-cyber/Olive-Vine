import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CalmSpaceCard } from '../components/modals/BreathingModal';
import { CALM_SPACE_VOICE_CUES, preloadTherapySpeechCues } from '../utils/therapyVoice';

interface CalmSpacePageProps {
  isActiveView?: boolean;
  onNavigateHome: () => void;
  onNavigateContact: () => void;
}

const SERIF_FONT = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CalmSpacePage: React.FC<CalmSpacePageProps> = ({
  isActiveView = true,
  onNavigateContact,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [sessionStarted, setSessionStarted] = useState(false);

  // Quietly warm the Vindemiatrix voice cues so clicking "breathe in" speaks immediately
  useEffect(() => {
    if (isActiveView && !sessionStarted) {
      preloadTherapySpeechCues(CALM_SPACE_VOICE_CUES);
    }
  }, [isActiveView, sessionStarted]);

  return (
    <section
      id="calm-space-stage"
      className="relative z-10 w-full min-h-[100dvh] overflow-hidden bg-[#F6F5FA]/88 grid"
    >
      {/* Persistent Ambient Peach & Lavender Atmospheric Washes (seamless across transition) */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: sessionStarted ? 1.14 : 1,
                x: sessionStarted ? -18 : 0,
                opacity: sessionStarted ? 0.62 : 0.82,
              }
        }
        transition={{ duration: 0.9, ease: APPLE_EASE }}
        className="pointer-events-none absolute -left-20 sm:-left-12 top-[48%] w-[clamp(220px,28vw,380px)] h-[clamp(220px,28vw,380px)] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(244,208,186,0.52) 0%, rgba(244,208,186,0.18) 48%, rgba(244,208,186,0) 74%)',
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: sessionStarted ? 1.12 : 1,
                x: sessionStarted ? 18 : 0,
                opacity: sessionStarted ? 0.68 : 0.85,
              }
        }
        transition={{ duration: 0.9, ease: APPLE_EASE }}
        className="pointer-events-none absolute -right-20 sm:-right-8 top-[24%] w-[clamp(250px,32vw,440px)] h-[clamp(250px,32vw,440px)] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(203,193,242,0.56) 0%, rgba(203,193,242,0.2) 50%, rgba(203,193,242,0) 76%)',
        }}
      />

      <AnimatePresence initial={false}>
        {!sessionStarted ? (
          <motion.div
            key="calm-space-intro"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.52, delay: 0.08, ease: APPLE_EASE },
            }}
            exit={{
              opacity: 0,
              pointerEvents: 'none',
              transition: { duration: 0.48, ease: APPLE_EASE },
            }}
            className="col-start-1 row-start-1 relative w-full min-h-[100dvh] flex flex-col items-center justify-center pt-[84px] sm:pt-[92px] pb-10 sm:pb-14 px-6 sm:px-10 text-center"
          >
            {/* Optically Centered Sanctuary Lockup */}
            <div className="relative z-10 flex flex-col items-center mt-4 sm:mt-6">
              {/* Interactive Luminous "breathe in" Orb — blooms open into the breathing flower */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.07, filter: 'blur(6px)' }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        filter: 'blur(0px)',
                        transition: { duration: 0.6, delay: 0.06, ease: APPLE_EASE },
                      }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 1.24,
                        filter: 'blur(10px)',
                        transition: { duration: 0.5, ease: APPLE_EASE },
                      }
                }
                className="mb-3 sm:mb-4 flex items-center justify-center"
              >
                <button
                  type="button"
                  onClick={() => setSessionStarted(true)}
                  aria-label="Begin guided breathing in The Calm Space"
                  className="group relative w-[clamp(188px,28vh,248px)] h-[clamp(188px,28vh,248px)] rounded-full flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D72B8]/60"
                >
                  {/* Outer Concentric Halo Ring + Orbital Violet Accent Dot */}
                  <motion.span
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [1, 1.028, 1], opacity: [0.68, 0.92, 0.68] }
                    }
                    transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#D8D3EA]/75 transition-transform duration-500 group-hover:scale-[1.03]"
                  >
                    <span className="absolute left-1/2 -bottom-[3.5px] -translate-x-1/2 w-[6px] h-[6px] rounded-full bg-[#8A7FC6] shadow-[0_0_9px_rgba(138,127,198,0.85)]" />
                  </motion.span>

                  {/* Inner Concentric Ring */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[5.5%] rounded-full border border-[#E1DCF1]/80 transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  {/* Soft Outer Aura Behind Orb */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[10%] rounded-full blur-2xl opacity-75 transition-opacity duration-500 group-hover:opacity-95"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(196,184,238,0.58) 0%, rgba(226,219,248,0.28) 58%, transparent 78%)',
                    }}
                  />

                  {/* Frosted Pearl-Lavender 3D Sphere */}
                  <motion.span
                    animate={
                      prefersReducedMotion ? undefined : { scale: [1, 1.035, 1] }
                    }
                    transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative w-[77%] h-[77%] rounded-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.045] group-active:scale-[0.96]"
                    style={{
                      background:
                        'radial-gradient(circle at 36% 28%, rgba(255,255,255,0.99) 0%, rgba(246,243,253,0.96) 38%, rgba(215,205,244,0.92) 74%, rgba(194,182,237,0.94) 100%)',
                      boxShadow:
                        '0 18px 40px rgba(141, 128, 198, 0.22), inset 0 2px 16px rgba(255, 255, 255, 0.96), inset -12px -16px 28px rgba(167, 152, 224, 0.28)',
                    }}
                  >
                    <span
                      className="select-none text-[clamp(0.875rem,1.05vw,1.025rem)] tracking-[0.16em] text-[#4B4660] transition-colors duration-300 group-hover:text-[#2D2842]"
                      style={{ fontFamily: SERIF_FONT, fontWeight: 400 }}
                    >
                      breathe in
                    </span>
                  </motion.span>
                </button>
              </motion.div>

              {/* Editorial Display Headline & Subtitle — softly drift away on entry */}
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.56, delay: 0.1, ease: APPLE_EASE },
                      }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: 22,
                        filter: 'blur(4px)',
                        transition: { duration: 0.34, ease: APPLE_EASE },
                      }
                }
                className="flex flex-col items-center"
              >
                <h1
                  className="text-[clamp(2.625rem,5.8vw,4.5rem)] leading-[0.98] tracking-[-0.025em] text-[#2D2940] max-w-[640px]"
                  style={{ fontFamily: SERIF_FONT, fontWeight: 400 }}
                >
                  Quiet the noise.
                  <br />
                  <span style={{ fontStyle: 'italic' }}>Hear yourself.</span>
                </h1>

                <p className="mt-4 sm:mt-5 max-w-[330px] sm:max-w-[385px] text-[clamp(0.8125rem,0.95vw,0.925rem)] leading-[1.68] text-[#6B677B] font-normal">
                  Mindfulness and compassionate psychotherapy for the overthinkers, the over-givers,
                  and the quietly searching. Come as you are.
                </p>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="calm-space-active"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.93, filter: 'blur(8px)' }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                    transition: { duration: 0.68, delay: 0.14, ease: APPLE_EASE },
                  }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.94,
                    filter: 'blur(8px)',
                    pointerEvents: 'none',
                    transition: { duration: 0.38, ease: APPLE_EASE },
                  }
            }
            className="col-start-1 row-start-1 w-full"
          >
            <CalmSpaceCard
              isOpen={isActiveView && sessionStarted}
              onClose={() => setSessionStarted(false)}
              onScheduleAfterBreath={onNavigateContact}
              mode="page"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

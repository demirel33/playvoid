import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, COUNTRY_ROULETTE, DEPTH_META, MOOD_META } from '../theme';
import { MoodType } from '../types';

interface BaseIntroProps {
  eyebrow: string;
  hookTop: string;
  hookAccent: string;
  subHook?: string;
  fontDisplay: string;
  fontBody: string;
}

/* ── 1. DEPTH LADDER INTRO (Days 1, 3, 7) ── */
export const DepthLadderIntro: React.FC<
  BaseIntroProps & { targetDepth: 1 | 2 | 3 | 4 | 5; showStatsBanner?: boolean }
> = ({
  eyebrow,
  hookTop,
  hookAccent,
  targetDepth,
  showStatsBanner,
  fontDisplay,
  fontBody,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hookSpring = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const ladderOpacity = interpolate(frame, [42, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Escalate from Depth 1 -> targetDepth between frames 58 and 155
  const activeStep = Math.min(
    targetDepth,
    Math.max(
      1,
      Math.floor(
        interpolate(frame, [55, 148], [1, targetDepth + 0.99], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      )
    )
  ) as 1 | 2 | 3 | 4 | 5;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        width: '100%',
        padding: '0 76px',
      }}
    >
      <div
        style={{
          fontFamily: fontBody,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 4,
          textTransform: 'uppercase',
          color: COLORS.accent2,
          marginBottom: 24,
          opacity: hookSpring,
        }}
      >
        {eyebrow}
      </div>

      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 1.04,
          letterSpacing: -2.5,
          color: COLORS.text,
          transform: `translateY(${interpolate(hookSpring, [0, 1], [40, 0])}px)`,
          opacity: hookSpring,
          marginBottom: 14,
        }}
      >
        {hookTop}
      </div>

      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 74,
          fontWeight: 800,
          lineHeight: 1.04,
          letterSpacing: -2.5,
          background: `linear-gradient(135deg, ${COLORS.accent2} 0%, ${COLORS.accent3} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          transform: `scale(${interpolate(hookSpring, [0, 1], [0.92, 1])})`,
          opacity: hookSpring,
          marginBottom: 56,
        }}
      >
        {hookAccent}
      </div>

      {showStatsBanner ? (
        <div
          style={{
            display: 'flex',
            gap: 24,
            opacity: ladderOpacity,
            marginBottom: 42,
          }}
        >
          {[
            { num: '30s', label: 'PREVIEWS' },
            { num: '∞', label: 'SONGS' },
            { num: '0', label: 'ALGORITHMS' },
          ].map((stat, idx) => (
            <div
              key={idx}
              style={{
                width: 240,
                padding: '28px 18px',
                borderRadius: 28,
                background: 'rgba(20, 20, 36, 0.85)',
                border: `1.5px solid ${idx === 2 ? COLORS.accent3 : COLORS.border}`,
                boxShadow: idx === 2 ? '0 0 40px rgba(6,214,160,0.22)' : 'none',
              }}
            >
              <div
                style={{
                  fontFamily: fontDisplay,
                  fontSize: 58,
                  fontWeight: 800,
                  color: idx === 2 ? COLORS.accent3 : COLORS.text,
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  fontFamily: fontBody,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: COLORS.text2,
                  marginTop: 6,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* Depth Ladder */}
      <div
        style={{
          width: 840,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          opacity: ladderOpacity,
        }}
      >
        {([1, 2, 3, 4, 5] as const).map((level) => {
          const meta = DEPTH_META[level];
          const isActive = level === activeStep;
          const isPassed = level < activeStep;
          const isLockedTarget = isActive && level === targetDepth && frame > 145;

          return (
            <div
              key={level}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '22px 32px',
                borderRadius: 24,
                background: isActive
                  ? meta.bg
                  : isPassed
                  ? 'rgba(255,255,255,0.03)'
                  : 'rgba(20,20,34,0.55)',
                border: `2px solid ${
                  isActive ? meta.color : 'rgba(255,255,255,0.07)'
                }`,
                transform: `scale(${isActive ? 1.04 : 0.98})`,
                boxShadow: isLockedTarget
                  ? `0 0 48px ${meta.color}55`
                  : isActive
                  ? `0 0 28px ${meta.color}33`
                  : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    flexShrink: 0,
                    background: isActive
                      ? meta.color
                      : isPassed
                      ? COLORS.accent
                      : 'rgba(255,255,255,0.16)',
                    boxShadow: isActive ? `0 0 18px ${meta.color}` : 'none',
                  }}
                />
                <span
                  style={{
                    fontFamily: fontDisplay,
                    fontSize: 27,
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    color: isActive ? COLORS.text : COLORS.text2,
                  }}
                >
                  DEPTH {level} · {meta.name.toUpperCase()}
                </span>
              </div>
              <span
                style={{
                  fontFamily: fontBody,
                  fontSize: 22,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  color: isActive ? meta.color : COLORS.text3,
                }}
              >
                {isLockedTarget ? 'LOCKED ✓' : meta.badge}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ── 2. MYSTERY ORB INTRO (Day 2) ── */
export const MysteryOrbIntro: React.FC<BaseIntroProps> = ({
  eyebrow,
  hookTop,
  hookAccent,
  fontDisplay,
  fontBody,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const floatY = Math.sin(frame / 10) * 16;
  const tapPress = frame >= 120 ? spring({ frame: frame - 120, fps, config: { damping: 10 } }) : 0;
  const orbScale = 1 + Math.sin(frame / 8) * 0.04 + tapPress * 0.35;
  const ringScale = interpolate(frame % 45, [0, 44], [1, 1.85]);
  const ringOpacity = interpolate(frame % 45, [0, 44], [0.55, 0]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 80px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 260,
          height: 260,
          marginBottom: 54,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${floatY}px) scale(${orbScale})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: `4px solid ${COLORS.accent2}`,
            transform: `scale(${ringScale})`,
            opacity: ringOpacity,
          }}
        />
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 30% 30%, #a78bfa 0%, #7c6cfc 52%, #191636 100%)',
            boxShadow:
              '0 0 90px rgba(124,108,252,0.7), inset 0 0 42px rgba(6,214,160,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 104,
          }}
        >
          🎧
        </div>
      </div>

      <div
        style={{
          fontFamily: fontBody,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 4,
          textTransform: 'uppercase',
          color: COLORS.accent3,
          marginBottom: 20,
          opacity: enter,
        }}
      >
        {eyebrow}
      </div>

      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 68,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: -2,
          color: COLORS.text,
          marginBottom: 14,
          opacity: enter,
        }}
      >
        {hookTop}
      </div>
      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 70,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: -2,
          background: `linear-gradient(135deg, ${COLORS.accent2} 0%, ${COLORS.accent3} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: 56,
        }}
      >
        {hookAccent}
      </div>

      {/* Simulated Tap-to-Reveal CTA Button */}
      <div
        style={{
          padding: '26px 64px',
          borderRadius: 999,
          background: `linear-gradient(135deg, ${COLORS.accent} 0%, #5b4de0 100%)`,
          boxShadow: '0 0 54px rgba(124,108,252,0.65)',
          fontFamily: fontDisplay,
          fontSize: 34,
          fontWeight: 800,
          color: '#fff',
          transform: `scale(${frame >= 115 && frame <= 130 ? 0.92 : 1})`,
        }}
      >
        {frame >= 118 ? '✨ Revealing Track...' : '▶ Reveal & Play'}
      </div>
    </div>
  );
};

/* ── 3. GLOBAL PASSPORT ROULETTE INTRO (Day 4) ── */
export const GlobalPassportIntro: React.FC<
  BaseIntroProps & { targetCountryLabel: string }
> = ({ eyebrow, hookTop, hookAccent, targetCountryLabel, fontDisplay, fontBody }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const isLocked = frame >= 128;

  // Decelerating roulette index
  const spinProgress = interpolate(frame, [28, 128], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = 1 - Math.pow(1 - spinProgress, 3);
  const idx = Math.floor(eased * 22) % COUNTRY_ROULETTE.length;
  const activeCountry = isLocked ? targetCountryLabel : COUNTRY_ROULETTE[idx];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 76px',
      }}
    >
      <div
        style={{
          fontFamily: fontBody,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 4,
          textTransform: 'uppercase',
          color: COLORS.accent3,
          marginBottom: 22,
          opacity: enter,
        }}
      >
        {eyebrow}
      </div>

      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 70,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: -2,
          color: COLORS.text,
          marginBottom: 14,
          opacity: enter,
        }}
      >
        {hookTop}
      </div>
      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: -2,
          background: `linear-gradient(135deg, ${COLORS.accent2} 0%, ${COLORS.accent3} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: 64,
        }}
      >
        {hookAccent}
      </div>

      {/* Country Slot Machine Pill */}
      <div
        style={{
          width: 720,
          padding: '44px 40px',
          borderRadius: 36,
          background: isLocked ? 'rgba(6,214,160,0.16)' : 'rgba(20,20,34,0.88)',
          border: `3px solid ${isLocked ? COLORS.accent3 : COLORS.accent}`,
          boxShadow: isLocked
            ? '0 0 70px rgba(6,214,160,0.45)'
            : '0 0 50px rgba(124,108,252,0.35)',
          transform: `scale(${isLocked ? 1.06 : 1})`,
        }}
      >
        <div
          style={{
            fontFamily: fontBody,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 3,
            color: isLocked ? COLORS.accent3 : COLORS.text2,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          {isLocked ? '🌍 DESTINATION LOCKED' : '🎲 SPINNING GLOBAL CATALOG...'}
        </div>
        <div
          style={{
            fontFamily: fontDisplay,
            fontSize: 72,
            fontWeight: 800,
            color: COLORS.text,
          }}
        >
          {activeCountry}
        </div>
      </div>
    </div>
  );
};

/* ── 4. MOOD VIBE INTRO (Days 5 & 6) ── */
export const MoodVibeIntro: React.FC<BaseIntroProps & { mood: MoodType }> = ({
  eyebrow,
  hookTop,
  hookAccent,
  mood,
  fontDisplay,
  fontBody,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const moodTheme = MOOD_META[mood] || MOOD_META.chill;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 80px',
      }}
    >
      <div
        style={{
          padding: '16px 34px',
          borderRadius: 999,
          background: 'rgba(255,255,255,0.06)',
          border: `2px solid ${moodTheme.pillColor}`,
          boxShadow: `0 0 42px ${moodTheme.primaryGlow}`,
          fontFamily: fontBody,
          fontSize: 28,
          fontWeight: 700,
          color: moodTheme.pillColor,
          marginBottom: 42,
          opacity: enter,
        }}
      >
        {moodTheme.label} · {eyebrow}
      </div>

      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: -2.2,
          color: COLORS.text,
          marginBottom: 16,
          transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px)`,
          opacity: enter,
        }}
      >
        {hookTop}
      </div>
      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 74,
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: -2.2,
          background: `linear-gradient(135deg, ${moodTheme.pillColor} 0%, ${COLORS.accent3} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          opacity: enter,
        }}
      >
        {hookAccent}
      </div>
    </div>
  );
};

import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { COLORS, MOOD_META } from '../theme';
import { MoodType } from '../types';

interface VoidBackgroundProps {
  mood: MoodType;
  artworkUrl?: string;
  showArtBackdrop?: boolean;
  eyebrow?: string;
  fontDisplay: string;
  fontBody: string;
}

export const resolveAssetSrc = (src?: string): string => {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }
  return staticFile(src.replace(/^\/+/, ''));
};

export const VoidBackground: React.FC<VoidBackgroundProps> = ({
  mood,
  artworkUrl,
  showArtBackdrop = false,
  fontDisplay,
  fontBody,
}) => {
  const frame = useCurrentFrame();
  const moodTheme = MOOD_META[mood] || MOOD_META.mix;

  const driftX = Math.sin(frame / 45) * 42;
  const driftY = Math.cos(frame / 55) * 36;
  const artOpacity = showArtBackdrop
    ? interpolate(frame, [0, 20], [0, 0.24], { extrapolateRight: 'clamp' })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: 'hidden' }}>
      {/* Fast GPU/CPU-friendly blurred album aura (rendered small & upscaled for 6x render speed) */}
      {showArtBackdrop && artworkUrl ? (
        <AbsoluteFill style={{ opacity: artOpacity }}>
          <Img
            src={resolveAssetSrc(artworkUrl)}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 180,
              height: 320,
              marginLeft: -90,
              marginTop: -160,
              objectFit: 'cover',
              filter: 'blur(12px) saturate(1.4)',
              transform: 'scale(6.6)',
            }}
          />
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,16,0.72) 0%, rgba(8,8,16,0.52) 45%, rgba(8,8,16,0.92) 100%)',
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* Subtle architectural void grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          opacity: 0.75,
        }}
      />

      {/* Ambient drifting glow blobs */}
      <div
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${moodTheme.primaryGlow} 0%, transparent 68%)`,
          top: -180 + driftY,
          left: -160 + driftX,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${moodTheme.secondaryGlow} 0%, transparent 68%)`,
          bottom: -160 - driftY,
          right: -180 - driftX,
        }}
      />

      {/* Persistent Brand Header inside top safe margin */}
      <div
        style={{
          position: 'absolute',
          top: 108,
          left: 64,
          right: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: '#0e0e1a',
              border: `3.5px solid ${COLORS.accent}`,
              boxShadow: '0 0 22px rgba(124,108,252,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" style={{ marginLeft: 3 }}>
              <polygon points="5,3 21,12 5,21" fill={COLORS.accent3} />
            </svg>
          </div>
          <span
            style={{
              fontFamily: fontDisplay,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: -1,
              color: COLORS.text,
            }}
          >
            Play<span style={{ color: COLORS.accent2 }}>Void</span>
          </span>
        </div>

        <div
          style={{
            fontFamily: fontBody,
            fontSize: 22,
            fontWeight: 600,
            color: COLORS.text2,
            background: 'rgba(255,255,255,0.06)',
            border: `1px solid ${COLORS.border}`,
            padding: '10px 22px',
            borderRadius: 999,
            letterSpacing: 0.3,
          }}
        >
          playvoid.live
        </div>
      </div>
    </AbsoluteFill>
  );
};

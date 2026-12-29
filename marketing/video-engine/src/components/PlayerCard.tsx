import React from 'react';
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, DEPTH_META } from '../theme';
import { resolveAssetSrc } from './VoidBackground';

interface PlayerCardProps {
  trackName: string;
  artistName: string;
  genre: string;
  countryLabel: string;
  depth: 1 | 2 | 3 | 4 | 5;
  artworkUrl: string;
  isMystery?: boolean;
  revealFrame?: number;
  fontDisplay: string;
  fontBody: string;
}

const EQ_BARS = 24;

export const PlayerCard: React.FC<PlayerCardProps> = ({
  trackName,
  artistName,
  genre,
  countryLabel,
  depth,
  artworkUrl,
  isMystery = false,
  fontDisplay,
  fontBody,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110, mass: 0.9 },
  });

  const translateY = interpolate(enter, [0, 1], [90, 0]);
  const scale = interpolate(enter, [0, 1], [0.92, 1]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const depthInfo = DEPTH_META[depth];
  const progressPct = interpolate(frame, [0, 14 * fps], [8, 94], {
    extrapolateRight: 'clamp',
  });
  const currentSec = Math.min(30, Math.floor((progressPct / 100) * 30));
  const remainingSec = Math.max(0, 30 - currentSec);
  const fmtTime = (s: number) => `0:${String(s).padStart(2, '0')}`;

  const cleanTrack = trackName.length > 28 ? `${trackName.slice(0, 27)}…` : trackName;
  const cleanArtist = artistName.length > 34 ? `${artistName.slice(0, 33)}…` : artistName;

  return (
    <div
      style={{
        width: 840,
        borderRadius: 42,
        background: COLORS.cardBg,
        border: '1.5px solid rgba(255,255,255,0.11)',
        boxShadow:
          '0 32px 96px rgba(0,0,0,0.68), 0 0 80px rgba(124,108,252,0.22)',
        overflow: 'hidden',
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
      }}
    >
      {/* Album Art Box */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 620,
          background: COLORS.bg3,
          overflow: 'hidden',
        }}
      >
        {artworkUrl ? (
          <Img
            src={resolveAssetSrc(artworkUrl)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 360], [1.02, 1.09], {
                extrapolateRight: 'clamp',
              })})`,
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'radial-gradient(circle at center, #1b173a 0%, #0b0b15 100%)',
              fontSize: 130,
            }}
          >
            🎧
          </div>
        )}

        {/* Bottom scrim gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(8,8,16,0.22) 0%, rgba(8,8,16,0.05) 45%, rgba(18,18,32,0.96) 100%)',
          }}
        />

        {/* Top-left Popularity / Mystery Badge */}
        <div
          style={{
            position: 'absolute',
            top: 26,
            left: 26,
            padding: '12px 24px',
            borderRadius: 999,
            background: isMystery ? 'rgba(124,108,252,0.88)' : 'rgba(8,8,16,0.78)',
            border: `1.5px solid ${isMystery ? '#c4b5fd' : depthInfo.color}`,
            color: isMystery ? '#fff' : depthInfo.color,
            fontFamily: fontBody,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 0.4,
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          }}
        >
          {isMystery ? '🎁 Mystery Gift' : depthInfo.badge}
        </div>

        {/* Top-right Country Stamp */}
        <div
          style={{
            position: 'absolute',
            top: 26,
            right: 26,
            padding: '12px 22px',
            borderRadius: 999,
            background: 'rgba(8,8,16,0.74)',
            border: '1px solid rgba(255,255,255,0.16)',
            color: COLORS.text,
            fontFamily: fontBody,
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          {countryLabel}
        </div>

        {/* Bottom Depth Strip + Genre Pill */}
        <div
          style={{
            position: 'absolute',
            bottom: 22,
            left: 28,
            right: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '10px 22px',
              borderRadius: 999,
              background: depthInfo.bg,
              border: `1px solid ${depthInfo.color}66`,
            }}
          >
            <div style={{ display: 'flex', gap: 7 }}>
              {[1, 2, 3, 4, 5].map((dot) => (
                <div
                  key={dot}
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background:
                      dot <= depth ? depthInfo.color : 'rgba(255,255,255,0.18)',
                    boxShadow:
                      dot <= depth ? `0 0 12px ${depthInfo.color}` : 'none',
                  }}
                />
              ))}
            </div>
            <span
              style={{
                fontFamily: fontBody,
                fontSize: 22,
                fontWeight: 700,
                color: depthInfo.color,
                letterSpacing: 0.6,
                textTransform: 'uppercase',
              }}
            >
              Depth {depth} · {depthInfo.name}
            </span>
          </div>

          <div
            style={{
              fontFamily: fontBody,
              fontSize: 21,
              fontWeight: 600,
              color: COLORS.text2,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              padding: '10px 20px',
              borderRadius: 999,
            }}
          >
            {genre}
          </div>
        </div>
      </div>

      {/* Track Metadata & Reactive Waveform */}
      <div style={{ padding: '28px 36px 34px' }}>
        <div
          style={{
            fontFamily: fontDisplay,
            fontSize: 44,
            fontWeight: 800,
            color: COLORS.text,
            letterSpacing: -1,
            lineHeight: 1.12,
            marginBottom: 8,
          }}
        >
          {cleanTrack}
        </div>
        <div
          style={{
            fontFamily: fontBody,
            fontSize: 28,
            fontWeight: 500,
            color: COLORS.text2,
            marginBottom: 26,
          }}
        >
          by <span style={{ color: COLORS.accent2, fontWeight: 600 }}>{cleanArtist}</span>
        </div>

        {/* 24-Bar Neon Visualizer */}
        <div
          style={{
            height: 62,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            marginBottom: 22,
          }}
        >
          {Array.from({ length: EQ_BARS }).map((_, i) => {
            const wave1 = Math.sin(frame * 0.28 + i * 0.55);
            const wave2 = Math.cos(frame * 0.17 - i * 0.35);
            const norm = (wave1 * 0.6 + wave2 * 0.4 + 1) / 2;
            const centerBoost = 1 - Math.abs(i - EQ_BARS / 2) / (EQ_BARS / 1.6);
            const h = Math.max(12, Math.round((14 + norm * 46) * (0.55 + centerBoost * 0.55)));
            const isPast = (i / EQ_BARS) * 100 <= progressPct;

            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: h,
                  borderRadius: 999,
                  background: isPast
                    ? `linear-gradient(180deg, ${COLORS.accent3} 0%, ${COLORS.accent} 100%)`
                    : 'rgba(255,255,255,0.14)',
                  boxShadow: isPast ? '0 0 12px rgba(6,214,160,0.38)' : 'none',
                }}
              />
            );
          })}
        </div>

        {/* Progress Bar */}
        <div
          style={{
            width: '100%',
            height: 8,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.1)',
            overflow: 'hidden',
            marginBottom: 10,
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.accent} 0%, ${COLORS.accent3} 100%)`,
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: fontBody,
            fontSize: 20,
            fontWeight: 500,
            color: COLORS.text3,
          }}
        >
          <span>{fmtTime(currentSec)}</span>
          <span>30s Preview · -{fmtTime(remainingSec)}</span>
        </div>
      </div>
    </div>
  );
};

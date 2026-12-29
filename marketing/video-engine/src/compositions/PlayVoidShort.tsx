import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont as loadSyne } from '@remotion/google-fonts/Syne';
import { loadFont as loadDMSans } from '@remotion/google-fonts/DMSans';
import { COLORS } from '../theme';
import { EpisodeProps } from '../types';
import { VoidBackground, resolveAssetSrc } from '../components/VoidBackground';
import { PlayerCard } from '../components/PlayerCard';
import {
  DepthLadderIntro,
  GlobalPassportIntro,
  MoodVibeIntro,
  MysteryOrbIntro,
} from '../components/IntroSequences';
import { SafeZoneOverlay } from '../components/SafeZoneOverlay';

const { fontFamily: syneFont } = loadSyne('normal', {
  weights: ['700', '800'],
  subsets: ['latin'],
});

const { fontFamily: dmSansFont } = loadDMSans('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const EndCardCTA: React.FC<{
  headline: string;
  url: string;
  fontDisplay: string;
  fontBody: string;
}> = ({ headline, url, fontDisplay, fontBody }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const pulse = 1 + Math.sin(frame * 0.22) * 0.03;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 84px',
        textAlign: 'center',
        opacity: enter,
      }}
    >
      {/* Glowing PlayVoid Circle Mark */}
      <div
        style={{
          width: 190,
          height: 190,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #171530 0%, #0b0b16 75%)',
          border: `9px solid ${COLORS.accent}`,
          boxShadow:
            '0 0 80px rgba(124,108,252,0.58), inset 0 0 32px rgba(124,108,252,0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 46,
          transform: `scale(${interpolate(enter, [0, 1], [0.75, 1])})`,
        }}
      >
        <svg width="82" height="82" viewBox="0 0 24 24" style={{ marginLeft: 10 }}>
          <polygon points="5,3 21,12 5,21" fill={COLORS.accent3} />
        </svg>
      </div>

      <div
        style={{
          fontFamily: fontBody,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 4,
          textTransform: 'uppercase',
          color: COLORS.accent2,
          marginBottom: 18,
        }}
      >
        HIDDEN GEMS · UNKNOWN ARTISTS
      </div>

      <div
        style={{
          fontFamily: fontDisplay,
          fontSize: 74,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: -2.5,
          color: COLORS.text,
          marginBottom: 52,
        }}
      >
        {headline}
      </div>

      <div
        style={{
          padding: '28px 66px',
          borderRadius: 999,
          background: `linear-gradient(135deg, ${COLORS.accent} 0%, #5b4de0 100%)`,
          boxShadow: '0 0 64px rgba(124,108,252,0.65)',
          fontFamily: fontDisplay,
          fontSize: 42,
          fontWeight: 800,
          color: '#fff',
          transform: `scale(${pulse})`,
          marginBottom: 34,
        }}
      >
        {url} →
      </div>

      <div
        style={{
          fontFamily: fontBody,
          fontSize: 25,
          fontWeight: 500,
          color: COLORS.text2,
          letterSpacing: 0.4,
        }}
      >
        0 Algorithms · No Account · Free Forever
      </div>
    </AbsoluteFill>
  );
};

export const PlayVoidShort: React.FC<EpisodeProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Variant-tuned intro pacing for maximal 3-second retention
  const introFrames =
    props.variant === 'mood-showcase'
      ? Math.round(3.4 * fps)
      : props.variant === 'mystery-reveal'
      ? Math.round(5.0 * fps)
      : Math.round(5.8 * fps);

  const ctaFrames = Math.round(3.2 * fps);
  const trackFrames = Math.max(fps * 6, durationInFrames - introFrames - ctaFrames);
  const trackStart = introFrames;
  const ctaStart = introFrames + trackFrames;

  const isTrackScene = frame >= trackStart && frame < ctaStart;
  const localTrackFrame = Math.max(0, frame - trackStart);

  // Mid-track retention callout slides in 4 seconds after track drop
  const promptSpring = spring({
    frame: Math.max(0, localTrackFrame - Math.round(3.8 * fps)),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const audioVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, 15], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const fadeOut = interpolate(
      f,
      [durationInFrames - trackStart - 25, durationInFrames - trackStart],
      [1, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    return Math.min(fadeIn, fadeOut) * 0.92;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <VoidBackground
        mood={props.mood}
        artworkUrl={props.artworkUrl}
        showArtBackdrop={isTrackScene}
        fontDisplay={syneFont}
        fontBody={dmSansFont}
      />

      {/* Audio preview starts right when the track reveals (continues softly through end card) */}
      {props.audioSrc ? (
        <Sequence from={Math.max(0, trackStart - 6)}>
          <Audio
            src={resolveAssetSrc(props.audioSrc)}
            startFrom={Math.round((props.audioStartSec || 0) * fps)}
            volume={audioVolume}
          />
        </Sequence>
      ) : null}

      {/* SCENE 1: HOOK & ESCALATION */}
      <Sequence from={0} durationInFrames={introFrames}>
        <AbsoluteFill
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 140, // keeps all content clear of bottom UI zone
          }}
        >
          {props.variant === 'depth-dive' ? (
            <DepthLadderIntro
              eyebrow={props.eyebrow}
              hookTop={props.hookTop}
              hookAccent={props.hookAccent}
              targetDepth={props.depth}
              showStatsBanner={props.showStatsBanner}
              fontDisplay={syneFont}
              fontBody={dmSansFont}
            />
          ) : null}

          {props.variant === 'mystery-reveal' ? (
            <MysteryOrbIntro
              eyebrow={props.eyebrow}
              hookTop={props.hookTop}
              hookAccent={props.hookAccent}
              fontDisplay={syneFont}
              fontBody={dmSansFont}
            />
          ) : null}

          {props.variant === 'global-passport' ? (
            <GlobalPassportIntro
              eyebrow={props.eyebrow}
              hookTop={props.hookTop}
              hookAccent={props.hookAccent}
              targetCountryLabel={props.countryLabel}
              fontDisplay={syneFont}
              fontBody={dmSansFont}
            />
          ) : null}

          {props.variant === 'mood-showcase' ? (
            <MoodVibeIntro
              eyebrow={props.eyebrow}
              hookTop={props.hookTop}
              hookAccent={props.hookAccent}
              mood={props.mood}
              fontDisplay={syneFont}
              fontBody={dmSansFont}
            />
          ) : null}
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: TRACK REVEAL + PLAYER CARD + ENGAGEMENT PROMPT */}
      <Sequence from={trackStart} durationInFrames={trackFrames}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: 70,
            paddingBottom: 230, // protects bottom caption zone
            gap: 34,
          }}
        >
          {/* Compact Top Context Pill */}
          <div
            style={{
              fontFamily: dmSansFont,
              fontSize: 25,
              fontWeight: 700,
              color: COLORS.text,
              background: 'rgba(20, 20, 35, 0.84)',
              border: `1.5px solid ${COLORS.accent}66`,
              padding: '12px 30px',
              borderRadius: 999,
              boxShadow: '0 8px 28px rgba(0,0,0,0.45)',
            }}
          >
            {props.eyebrow} · {props.countryLabel}
          </div>

          <PlayerCard
            trackName={props.trackName}
            artistName={props.artistName}
            genre={props.genre}
            countryLabel={props.countryLabel}
            depth={props.depth}
            artworkUrl={props.artworkUrl}
            isMystery={props.variant === 'mystery-reveal'}
            fontDisplay={syneFont}
            fontBody={dmSansFont}
          />

          {/* Mid-track retention / comment bait prompt OR Aux Check Split Poll */}
          {props.pollLeft && props.pollRight ? (
            <div
              style={{
                width: 840,
                display: 'flex',
                gap: 18,
                opacity: promptSpring,
                transform: `translateY(${interpolate(promptSpring, [0, 1], [32, 0])}px)`,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: '24px 18px',
                  borderRadius: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap',
                  background: 'rgba(6, 214, 160, 0.18)',
                  border: `2px solid ${COLORS.accent3}`,
                  fontFamily: syneFont,
                  fontSize: 24,
                  fontWeight: 800,
                  color: COLORS.accent3,
                }}
              >
                {props.pollLeft}
              </div>
              <div
                style={{
                  flex: 1,
                  padding: '24px 18px',
                  borderRadius: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap',
                  background: 'rgba(233, 30, 140, 0.18)',
                  border: `2px solid ${COLORS.partyPink}`,
                  fontFamily: syneFont,
                  fontSize: 24,
                  fontWeight: 800,
                  color: '#ff80c4',
                }}
              >
                {props.pollRight}
              </div>
            </div>
          ) : (
            <div
              style={{
                maxWidth: 820,
                padding: '20px 36px',
                borderRadius: 26,
                background: 'rgba(8, 8, 16, 0.82)',
                border: `1.5px solid rgba(6, 214, 160, 0.45)`,
                fontFamily: syneFont,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.text,
                textAlign: 'center',
                opacity: promptSpring,
                transform: `translateY(${interpolate(promptSpring, [0, 1], [28, 0])}px)`,
                boxShadow: '0 12px 36px rgba(0,0,0,0.45)',
              }}
            >
              {props.midPrompt}
            </div>
          )}
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: END CARD CTA */}
      <Sequence from={ctaStart} durationInFrames={ctaFrames}>
        <EndCardCTA
          headline={props.ctaHeadline}
          url={props.ctaUrl}
          fontDisplay={syneFont}
          fontBody={dmSansFont}
        />
      </Sequence>

      {props.showSafeZones ? <SafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};

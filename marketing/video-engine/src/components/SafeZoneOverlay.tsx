import React from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * Visual guide for TikTok, Instagram Reels, and YouTube Shorts UI chrome.
 * Toggle with `showSafeZones: true` while previewing in Remotion Studio.
 */
export const SafeZoneOverlay: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 100 }}>
      {/* Top status / search bar danger zone */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 150,
          background: 'rgba(255, 59, 92, 0.14)',
          borderBottom: '2px dashed rgba(255, 59, 92, 0.65)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: 8,
          color: '#ff7a90',
          fontSize: 18,
          fontFamily: 'monospace',
        }}
      >
        TOP UI ZONE (150px)
      </div>

      {/* Right interaction rail (Like / Comment / Bookmark / Share) */}
      <div
        style={{
          position: 'absolute',
          top: 760,
          right: 0,
          width: 145,
          height: 760,
          background: 'rgba(255, 59, 92, 0.14)',
          borderLeft: '2px dashed rgba(255, 59, 92, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ff7a90',
          fontSize: 16,
          fontFamily: 'monospace',
          writingMode: 'vertical-rl',
        }}
      >
        RIGHT ACTION RAIL
      </div>

      {/* Bottom caption + audio ticker danger zone */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 360,
          background: 'rgba(255, 59, 92, 0.14)',
          borderTop: '2px dashed rgba(255, 59, 92, 0.65)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: 10,
          color: '#ff7a90',
          fontSize: 18,
          fontFamily: 'monospace',
        }}
      >
        BOTTOM CAPTION &amp; NAV ZONE (360px)
      </div>
    </AbsoluteFill>
  );
};

import React from 'react';
import { Composition } from 'remotion';
import { PlayVoidShort } from './compositions/PlayVoidShort';
import { EpisodeProps } from './types';
import week1Episodes from '../data/week1-episodes.json';

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;

const episodes = week1Episodes as EpisodeProps[];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Master parameterized composition for CLI rendering with --props */}
      <Composition
        id="PlayVoidShort"
        component={PlayVoidShort}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        durationInFrames={Math.round((episodes[0]?.durationSec || 22) * FPS)}
        defaultProps={episodes[0]}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.round((Number(props.durationSec) || 22) * FPS),
        })}
      />

      {/* Individual Week 1 Presets selectable in Remotion Studio */}
      {episodes.map((ep) => (
        <Composition
          key={ep.id}
          id={`PlayVoid-${ep.id}`}
          component={PlayVoidShort}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          durationInFrames={Math.round(ep.durationSec * FPS)}
          defaultProps={ep}
        />
      ))}
    </>
  );
};

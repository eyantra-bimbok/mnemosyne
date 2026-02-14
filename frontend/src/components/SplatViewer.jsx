import React from 'react';
import { Splat } from '@react-three/drei';

export function SplatViewer({ url, onLoad }) {
  return (
    <Splat
      src={url}
      position={[0, 0, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      scale={1.5}
      onLoad={() => {
        if (onLoad) onLoad({ type: 'drei-splat' });
      }}
    />
  );
}

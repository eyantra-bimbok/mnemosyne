import React from 'react';
import { EffectComposer, Vignette, Bloom, HueSaturation, BrightnessContrast } from '@react-three/postprocessing';
import { useStore } from '../store';

export function BiometricEffects() {
  const stressLevel = useStore((state) => state.stressLevel);
  
  // Calculate effect intensities based on stress level (0-100)
  // Agitated state starts at > 66
  const isAgitated = stressLevel > 66;
  const isAlert = stressLevel > 33;

  // Linear interpolation for smooth transitions could be added here, 
  // but for now we use the stressLevel directly.
  const vignetteIntensity = (stressLevel / 100) * 0.5;
  const saturation = isAgitated ? -0.5 : isAlert ? -0.2 : 0;
  const brightness = isAgitated ? -0.2 : 0;
  
  return (
    <EffectComposer disableNormalPass>
      <Vignette 
        offset={0.3} 
        darkness={0.5 + vignetteIntensity} 
        eskil={false} 
      />
      {isAgitated && (
        <HueSaturation saturation={saturation} hue={0.1} />
      )}
      <BrightnessContrast brightness={brightness} contrast={isAgitated ? 0.1 : 0} />
      <Bloom 
        intensity={isAgitated ? 0.5 : 0.2} 
        luminanceThreshold={0.9} 
        mipmapBlur 
      />
    </EffectComposer>
  );
}

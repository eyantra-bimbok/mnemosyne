import React, { useRef, useState } from 'react';
import { useStore } from '../store';
import { MeshWobbleMaterial, Html } from '@react-three/drei';
import * as THREE from 'three';
import axios from 'axios';

export function MemoryManager({ viewer }) {
  const { memories, stressLevel } = useStore();
  const [playingId, setPlayingId] = useState(null);

  const playMemory = async (memory) => {
    if (playingId) return;
    setPlayingId(memory.id);

    try {
      // Determine narrative tone based on stress level
      let prompt = memory.description || `reminiscence about ${memory.title}`;
      if (stressLevel > 66) {
        prompt = `Breathe with me. You are safe in your ${memory.title}. Everything is okay.`;
      } else if (stressLevel > 33) {
        prompt = `Do you remember the happy times here in the ${memory.title}? It's a wonderful place.`;
      }

      const response = await axios.post('http://localhost:5000/api/synthesize', {
        text: prompt,
        voiceId: '21m00Tcm4llvDq8ikWAM' // Use a calm, familiar voice ID
      }, { responseType: 'blob' });

      const url = URL.createObjectURL(response.data);
      const audio = new Audio(url);
      audio.onended = () => {
        setPlayingId(null);
        URL.revokeObjectURL(url);
      };
      audio.play();
    } catch (err) {
      console.error('Playback error:', err);
      setPlayingId(null);
      // Fallback to browser TTS if backend fails/unconfigured
      const msg = new SpeechSynthesisUtterance(memory.title);
      window.speechSynthesis.speak(msg);
    }
  };

  return (
    <>
      {memories.map((memory) => (
        <group key={memory.id} position={memory.position}>
          <mesh onClick={(e) => {
            e.stopPropagation();
            playMemory(memory);
          }}>
            <sphereGeometry args={[0.15, 32, 32]} />
            <MeshWobbleMaterial 
              color={playingId === memory.id ? "#ffffff" : (memory.color || "#4fb3ff")} 
              speed={playingId === memory.id ? 5 : 2} 
              factor={0.4} 
              emissive={playingId === memory.id ? "#ffffff" : "#4fb3ff"}
              emissiveIntensity={playingId === memory.id ? 4 : 2}
            />
          </mesh>
          <Html distanceFactor={10} position={[0, 0.3, 0]}>
            <div className={`
              px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase whitespace-nowrap backdrop-blur-md border transition-all duration-300
              ${playingId === memory.id 
                ? 'bg-blue-500 border-white text-white scale-110 shadow-[0_0_20px_rgba(59,130,246,0.5)]' 
                : 'bg-black/60 border-white/20 text-white/80'}
            `}>
              {playingId === memory.id ? '🔊 Playing Memory...' : memory.title}
            </div>
          </Html>
        </group>
      ))}
    </>
  );
}

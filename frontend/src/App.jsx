import React, { Suspense, useState, useCallback, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Loader } from "@react-three/drei";
import { SplatViewer } from "./components/SplatViewer";
import { BiometricEffects } from "./components/BiometricEffects";
import { MemoryManager } from "./components/MemoryManager";
import { AmbientParticles } from "./components/AmbientParticles";
import { useStore } from "./store";
import * as THREE from "three";

function App() {
  const {
    stressLevel,
    setStressLevel,
    isPlacementMode,
    setPlacementMode,
    addMemory,
  } = useStore();
  const [viewer, setViewer] = useState(null);
  const [showNotification, setShowNotification] = useState(false);

  // Auto-notification for high stress
  useEffect(() => {
    if (stressLevel > 85) {
      setShowNotification(true);
      const timer = setTimeout(() => setShowNotification(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [stressLevel]);

  const handleSplatLoad = useCallback((v) => {
    setViewer(v);
  }, []);

  const handleCanvasClick = useCallback(
    (e) => {
      if (!isPlacementMode || !viewer) return;

      // Convert mouse to NDC
      const mouse = new THREE.Vector2(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      );

      // This is a simplified placement logic. In a real scenario, we'd use
      // viewer.getSplatSceneIntersection or a similar method from the library.
      // For now, we'll place it at a default distance in front of the camera
      // or use a raycaster if we had a mesh.

      // To make it interactive for the hackathon, we'll just place a memory
      // at a fixed distance for now, or use the prompt to ask for details.
      const title = prompt(
        "Enter a name for this memory (e.g., 'Wedding Photo'):",
      );
      if (title) {
        const description = prompt("Tell a short story about this memory:");
        addMemory({
          title,
          description,
          position: [Math.random() * 4 - 2, 1.6, Math.random() * 4 - 2],
          color: stressLevel > 66 ? "#ff4f4f" : "#4fb3ff",
        });
        setPlacementMode(false);
      }
    },
    [isPlacementMode, viewer, addMemory, setPlacementMode, stressLevel],
  );

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-sans">
      {/* 3D Scene - Patient View */}
      <Canvas className="w-full h-screen" onClick={handleCanvasClick}>
                <Suspense fallback={null}>
                  <PerspectiveCamera makeDefault position={[0, 1.6, 5]} />
                  <OrbitControls
                    makeDefault
                    enabled={!isPlacementMode}
                    target={[0, 1.6, 0]}
                    maxPolarAngle={Math.PI / 1.8}
                  />
        
                            <SplatViewer url="/my_room.splat" onLoad={handleSplatLoad} />
        
                  
        
                            {/* Reference Point - If you see this red box, the scene is WORKING */}
        
                            <mesh position={[0, 0, 0]}>
        
                              <boxGeometry args={[0.5, 0.5, 0.5]} />
        
                              <meshStandardMaterial color="red" emissive="red" emissiveIntensity={2} />
        
                            </mesh>
        
                  
        
                            <AmbientParticles count={1000} />
        
                  
                  <MemoryManager viewer={viewer} />
                  <BiometricEffects />
        
                  <ambientLight intensity={0.5} />
                </Suspense>
        
      </Canvas>

      <Loader />

      {/* Notifications */}
      {showNotification && (
        <div className="absolute top-6 right-6 w-72 p-4 bg-red-600 text-white rounded-2xl shadow-2xl animate-bounce border-2 border-white/20 flex items-start gap-4 z-50">
          <div className="text-2xl">⚠️</div>
          <div>
            <div className="font-bold text-sm uppercase tracking-wider">
              Critical Alert
            </div>
            <div className="text-xs opacity-90">
              High agitation detected. Caregiver notified.
            </div>
          </div>
        </div>
      )}

      {/* UI Overlay - Caregiver Dashboard */}
      <div className="absolute top-6 left-6 w-80 space-y-4">
        <div className="p-6 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 text-white shadow-2xl transition-all duration-500">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-lg font-bold tracking-tight text-blue-400">
              Mnemosyne
            </h1>
            <div className="px-2 py-1 bg-blue-500/20 rounded text-[10px] font-bold text-blue-400 uppercase tracking-widest animate-pulse">
              Live
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-3 font-bold">
                Biometric Stress Level
              </label>
              <div className="flex items-end justify-between mb-2">
                <span
                  className={`text-3xl font-mono font-bold ${stressLevel > 66 ? "text-red-400" : stressLevel > 33 ? "text-yellow-400" : "text-green-400"}`}
                >
                  {stressLevel}
                  <span className="text-sm ml-1 text-white/30">%</span>
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={stressLevel}
                onChange={(e) => setStressLevel(parseInt(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPlacementMode(!isPlacementMode)}
                className={`py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                  isPlacementMode
                    ? "bg-red-500 text-white ring-4 ring-red-500/20"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {isPlacementMode ? "Cancel" : "Add Memory"}
              </button>
                            <button 
                              onClick={() => setStressLevel(0)}
                              className="py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-all"
                            >
                              Calm Patient
                            </button>
                          </div>
                          <button 
                            onClick={() => {
                              if (viewer) {
                                // Reset camera to default or try to find splat
                                window.location.reload(); // Simple way to reset for now
                              }
                            }}
                            className="w-full py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest bg-white/5 text-white/50 border border-white/10 hover:bg-white/10 transition-all"
                          >
                            Reset View
                          </button>
                        </div>
              
        </div>

        {isPlacementMode && (
          <div className="p-4 bg-blue-500 text-white rounded-xl text-xs font-bold animate-bounce shadow-lg flex items-center gap-3">
            <div className="w-2 h-2 bg-white rounded-full animate-ping" />
            Click anywhere in the room to place a memory
          </div>
        )}
      </div>

      <div className="absolute bottom-6 left-6 flex gap-2">
        {stressLevel > 66 && (
          <div className="px-4 py-2 bg-red-500/20 border border-red-500/50 backdrop-blur-md rounded-lg text-red-400 text-[10px] font-bold uppercase tracking-tighter animate-pulse">
            ⚠️ High Agitation: De-escalation Active
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

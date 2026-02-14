import React, { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as GaussianSplats3D from '@mkkellogg/gaussian-splats-3d';
import * as THREE from 'three';

export function SplatViewer({ url, onLoad }) {
  const { scene, camera, gl, controls } = useThree();
  const viewerRef = useRef();

  useEffect(() => {
    let isCurrent = true;
    
    const viewer = new GaussianSplats3D.Viewer({
      'selfContained': false,
      'useBuiltInControls': false,
      'rootElement': gl.domElement.parentElement,
      'renderer': gl,
      'camera': camera,
      'scene': scene,
      'ignoreDevicePixelRatio': false,
      'gpuAcceleratedSort': true,
      'sharedMemoryForWorkers': false,
      'integerSort': true,
      'dynamicScene': true // Better for interactive scenes
    });

    console.log('📡 Attempting to load splat from:', url);

    viewer.addSplatScene(url, {
      'progressiveLoad': false,
      'streamView': true
    })
    .then(() => {
      if (!isCurrent) return;
      console.log('✅ Splat Data Loaded into Buffer');

      // Wait for the internal worker to finish the first sort
      setTimeout(() => {
        if (!isCurrent) return;
        
        const splatMesh = viewer.getSplatMesh();
        if (splatMesh) {
          console.log('📦 Mesh detected!');
          
          // Force a massive scale and standard rotation
          // Luma AI files often need this to be visible
          splatMesh.scale.set(1.5, 1.5, 1.5);
          splatMesh.rotation.set(-Math.PI / 2, 0, 0); 
          splatMesh.position.set(0, 0, 0);
          
          // Calculate visibility
          const box = new THREE.Box3().setFromObject(splatMesh);
          const size = new THREE.Vector3();
          box.getSize(size);
          console.log('📏 Final Splat Size:', size);

          if (controls) {
            controls.target.set(0, 0, 0);
            camera.position.set(0, 3, 10);
            controls.update();
          }
        }
        if (onLoad) onLoad(viewer);
      }, 1000);
    })
    .catch((err) => {
      console.error('❌ Splat Engine Error:', err);
    });

    viewerRef.current = viewer;

    return () => {
      isCurrent = false;
      if (viewerRef.current) {
        viewerRef.current.dispose();
        viewerRef.current = null;
      }
    };
  }, [url, scene, camera, gl, controls, onLoad]);

  useFrame(() => {
    if (viewerRef.current) {
      viewerRef.current.update();
      viewerRef.current.render();
    }
  }, 1);

  return null;
}

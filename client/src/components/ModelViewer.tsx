import { Canvas } from "@react-three/fiber";
import { Suspense, useRef, useEffect } from "react";
import { OrbitControls, Environment, Grid, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { LoadingSpinner } from "./LoadingSpinner";

interface ModelViewerProps {
  modelPath: string | null;
  onError: (error: string) => void;
}

// Component to load and display the 3D model
function Model({ path, onError }: { path: string; onError: (error: string) => void }) {
  const meshRef = useRef<THREE.Group>(null);
  
  try {
    const { scene } = useGLTF(path);
    
    useEffect(() => {
      if (scene && meshRef.current) {
        // Center the model
        const box = new THREE.Box3().setFromObject(scene);
        const center = box.getCenter(new THREE.Vector3());
        scene.position.sub(center);
        
        // Scale the model to fit in view
        const size = box.getSize(new THREE.Vector3());
        const maxDimension = Math.max(size.x, size.y, size.z);
        const scale = 3 / maxDimension; // Adjust scale factor as needed
        scene.scale.setScalar(scale);
        
        console.log("Model loaded successfully:", path);
        console.log("Model dimensions:", size);
        console.log("Applied scale:", scale);
      }
    }, [scene, path]);

    return (
      <group ref={meshRef}>
        <primitive object={scene} />
      </group>
    );
  } catch (error) {
    console.error("Error loading model:", error);
    onError(`Failed to load model: ${path}`);
    return null;
  }
}

export function ModelViewer({ modelPath, onError }: ModelViewerProps) {
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    // Reset camera position when model changes
    if (controlsRef.current && modelPath) {
      controlsRef.current.reset();
    }
  }, [modelPath]);

  return (
    <div className="w-full h-full bg-gradient-to-b from-slate-100 to-slate-200 rounded-lg overflow-hidden">
      <Canvas
        shadows
        camera={{
          position: [5, 5, 5],
          fov: 45,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance"
        }}
      >
        {/* Lighting setup */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight
          position={[-10, 5, -5]}
          intensity={0.5}
        />
        
        {/* Environment for reflections */}
        <Environment preset="studio" />
        
        {/* Grid for reference */}
        <Grid
          args={[10, 10]}
          cellSize={1}
          cellThickness={0.5}
          cellColor="#666666"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#333333"
          fadeDistance={30}
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={true}
        />

        {/* Model */}
        {modelPath && (
          <Suspense fallback={null}>
            <Model path={modelPath} onError={onError} />
          </Suspense>
        )}

        {/* Camera controls */}
        <OrbitControls
          ref={controlsRef}
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={1}
          maxDistance={20}
          minPolarAngle={0}
          maxPolarAngle={Math.PI}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
      </Canvas>
      
      {/* Loading overlay */}
      {modelPath && (
        <div className="absolute inset-0 pointer-events-none">
          <Suspense fallback={<LoadingSpinner />}>
            <div />
          </Suspense>
        </div>
      )}
    </div>
  );
}

// Preload common model files
useGLTF.preload("/models/IB_Body.glb");
useGLTF.preload("/models/IB_Arm.glb");
useGLTF.preload("/models/IB_Leg.glb");
useGLTF.preload("/models/IB_Head.glb");
useGLTF.preload("/models/IB_Booster.glb");

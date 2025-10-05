import { Canvas } from "@react-three/fiber";
import { Suspense, useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import { OrbitControls, Environment, Grid, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { LoadingSpinner } from "./LoadingSpinner";

interface ModelViewerProps {
  modelPath: string | null;
  onError: (error: string) => void;
  autoRotate?: boolean;
  ambientIntensity?: number;
  directionalIntensity?: number;
  onResetCamera?: () => void;
  wireframe?: boolean;
  modelColor?: string;
  metalness?: number;
  roughness?: number;
}

// Component to load and display the 3D model
function Model({ 
  path, 
  onError, 
  wireframe = false, 
  modelColor, 
  metalness = 0.5, 
  roughness = 0.5 
}: { 
  path: string; 
  onError: (error: string) => void;
  wireframe?: boolean;
  modelColor?: string;
  metalness?: number;
  roughness?: number;
}) {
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

    // Apply material properties
    useEffect(() => {
      if (scene) {
        scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            if (mesh.material) {
              const material = mesh.material as THREE.MeshStandardMaterial;
              
              // Apply wireframe
              material.wireframe = wireframe;
              
              // Apply color if specified
              if (modelColor) {
                material.color = new THREE.Color(modelColor);
              }
              
              // Apply metalness and roughness
              material.metalness = metalness;
              material.roughness = roughness;
              
              material.needsUpdate = true;
            }
          }
        });
      }
    }, [scene, wireframe, modelColor, metalness, roughness]);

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

export const ModelViewer = forwardRef(function ModelViewerComponent({ 
  modelPath, 
  onError, 
  autoRotate = false,
  ambientIntensity = 0.4,
  directionalIntensity = 1.5,
  onResetCamera,
  wireframe = false,
  modelColor,
  metalness = 0.5,
  roughness = 0.5
}: ModelViewerProps, ref: any) {
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    // Reset camera position when model changes
    if (controlsRef.current && modelPath) {
      controlsRef.current.reset();
    }
  }, [modelPath]);

  // Expose reset function to parent
  useImperativeHandle(ref, () => ({
    resetCamera: () => {
      if (controlsRef.current) {
        controlsRef.current.reset();
      }
    }
  }));

  // Also expose via window for backward compatibility
  useEffect(() => {
    if (onResetCamera && controlsRef.current) {
      (window as any).__resetCamera = () => controlsRef.current?.reset();
    }
  }, [onResetCamera]);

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
        <ambientLight intensity={ambientIntensity} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={directionalIntensity}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight
          position={[-10, 5, -5]}
          intensity={directionalIntensity * 0.33}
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
            <Model 
              path={modelPath} 
              onError={onError}
              wireframe={wireframe}
              modelColor={modelColor}
              metalness={metalness}
              roughness={roughness}
            />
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
          autoRotate={autoRotate}
          autoRotateSpeed={2.0}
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
});

ModelViewer.displayName = "ModelViewer";

// Preload common model files
useGLTF.preload("/models/IB_Body.glb");
useGLTF.preload("/models/IB_Arm.glb");
useGLTF.preload("/models/IB_Leg.glb");
useGLTF.preload("/models/IB_Head.glb");
useGLTF.preload("/models/IB_Booster.glb");

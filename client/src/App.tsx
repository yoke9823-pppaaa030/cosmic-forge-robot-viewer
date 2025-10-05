import { useState, useRef } from "react";
import { ModelViewer } from "./components/ModelViewer";
import { ModelSelector } from "./components/ModelSelector";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Info } from "lucide-react";
import "@fontsource/inter";

function App() {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const [ambientIntensity, setAmbientIntensity] = useState(0.4);
  const [directionalIntensity, setDirectionalIntensity] = useState(1.5);
  const [wireframe, setWireframe] = useState(false);
  const [modelColor, setModelColor] = useState<string>("#808080");
  const [metalness, setMetalness] = useState(0.5);
  const [roughness, setRoughness] = useState(0.5);
  const { toast } = useToast();
  const viewerRef = useRef<any>(null);

  const handleModelSelect = (modelPath: string | null) => {
    setError(null);
    setSelectedModel(modelPath);
    
    if (modelPath) {
      toast({
        title: "Loading Model",
        description: `Loading ${modelPath.split('/').pop()}...`,
      });
    }
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    toast({
      variant: "destructive",
      title: "Model Loading Error",
      description: errorMessage,
    });
  };

  const handleResetCamera = () => {
    if ((window as any).__resetCamera) {
      (window as any).__resetCamera();
      toast({
        title: "Camera Reset",
        description: "View has been reset to default position",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            C21/Cosmic Break Robot Parts Viewer
          </h1>
          <p className="text-muted-foreground">
            Interactive 3D visualization of Iron Buster G robot components
          </p>
        </div>

        {/* Instructions Alert */}
        <Alert className="mb-6">
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Setup Instructions:</strong> Place your 3D model files (.glb format) in the 
            <code className="mx-1 px-1 bg-muted rounded">client/public/models/</code> 
            directory. Supported files: IB_Body.glb, IB_Arm.glb, IB_Leg.glb, IB_Head.glb, IB_Booster.glb
          </AlertDescription>
        </Alert>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Model Selector */}
          <div className="lg:col-span-1">
            <ModelSelector
              selectedModel={selectedModel}
              onModelSelect={handleModelSelect}
              onResetCamera={handleResetCamera}
              autoRotate={autoRotate}
              onAutoRotateChange={setAutoRotate}
              ambientIntensity={ambientIntensity}
              onAmbientIntensityChange={setAmbientIntensity}
              directionalIntensity={directionalIntensity}
              onDirectionalIntensityChange={setDirectionalIntensity}
              wireframe={wireframe}
              onWireframeChange={setWireframe}
              modelColor={modelColor}
              onModelColorChange={setModelColor}
              metalness={metalness}
              onMetalnessChange={setMetalness}
              roughness={roughness}
              onRoughnessChange={setRoughness}
            />
          </div>

          {/* 3D Viewer */}
          <div className="lg:col-span-3">
            <div className="aspect-video bg-muted rounded-lg relative min-h-[500px]">
              {selectedModel ? (
                <ModelViewer
                  ref={viewerRef}
                  modelPath={selectedModel}
                  onError={handleError}
                  autoRotate={autoRotate}
                  ambientIntensity={ambientIntensity}
                  directionalIntensity={directionalIntensity}
                  onResetCamera={handleResetCamera}
                  wireframe={wireframe}
                  modelColor={modelColor}
                  metalness={metalness}
                  roughness={roughness}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-slate-100 to-slate-200 rounded-lg">
                  <div className="text-center space-y-2">
                    <div className="text-6xl text-muted-foreground/20">🤖</div>
                    <h3 className="text-lg font-medium text-muted-foreground">
                      Select a robot part to view
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Choose a component from the sidebar to start exploring
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>
            3D Model Viewer for C21/Cosmic Break Robot Parts • 
            Built with Three.js and React Three Fiber
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;

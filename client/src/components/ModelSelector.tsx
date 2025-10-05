import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { RotateCcw, Download, Upload, Settings } from "lucide-react";

interface RobotPart {
  id: string;
  name: string;
  category: string;
  filename: string;
  description: string;
  specs?: {
    weight?: string;
    armor?: string;
    mobility?: string;
    compatibility?: string[];
  };
}

interface ModelSelectorProps {
  selectedModel: string | null;
  onModelSelect: (modelPath: string | null) => void;
  onResetCamera: () => void;
  autoRotate: boolean;
  onAutoRotateChange: (value: boolean) => void;
  ambientIntensity: number;
  onAmbientIntensityChange: (value: number) => void;
  directionalIntensity: number;
  onDirectionalIntensityChange: (value: number) => void;
  wireframe: boolean;
  onWireframeChange: (value: boolean) => void;
  modelColor: string;
  onModelColorChange: (value: string) => void;
  metalness: number;
  onMetalnessChange: (value: number) => void;
  roughness: number;
  onRoughnessChange: (value: number) => void;
}

const robotParts: RobotPart[] = [
  {
    id: "body",
    name: "Iron Buster Body",
    category: "Body",
    filename: "IB_Body.glb",
    description: "Main body chassis of Iron Buster G",
    specs: {
      weight: "2800kg",
      armor: "Medium Class",
      mobility: "Standard",
      compatibility: ["All IB Series Parts"]
    }
  },
  {
    id: "arm",
    name: "Iron Buster Arm",
    category: "Arms",
    filename: "IB_Arm.glb",
    description: "Articulated arm unit with weapon mounting",
    specs: {
      weight: "450kg",
      armor: "Light Reinforced",
      mobility: "High Flexibility",
      compatibility: ["Standard Weapons", "Heavy Weapons"]
    }
  },
  {
    id: "leg",
    name: "Iron Buster Leg",
    category: "Legs",
    filename: "IB_Leg.glb",
    description: "High-mobility leg assembly",
    specs: {
      weight: "620kg",
      armor: "Medium",
      mobility: "Enhanced Ground Speed",
      compatibility: ["Ground Terrain", "Urban Combat"]
    }
  },
  {
    id: "head",
    name: "Iron Buster Head",
    category: "Heads",
    filename: "IB_Head.glb",
    description: "Command unit with sensor array",
    specs: {
      weight: "180kg",
      armor: "Light",
      mobility: "360° Rotation",
      compatibility: ["Advanced Sensors", "Communication Suite"]
    }
  },
  {
    id: "booster",
    name: "Iron Buster Booster",
    category: "Boosters",
    filename: "IB_Booster.glb",
    description: "High-thrust propulsion system",
    specs: {
      weight: "890kg",
      armor: "Heat-Resistant",
      mobility: "High-Speed Flight",
      compatibility: ["Aerial Combat", "Quick Dash"]
    }
  }
];

export function ModelSelector({ 
  selectedModel, 
  onModelSelect, 
  onResetCamera,
  autoRotate,
  onAutoRotateChange,
  ambientIntensity,
  onAmbientIntensityChange,
  directionalIntensity,
  onDirectionalIntensityChange,
  wireframe,
  onWireframeChange,
  modelColor,
  onModelColorChange,
  metalness,
  onMetalnessChange,
  roughness,
  onRoughnessChange
}: ModelSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(robotParts.map(part => part.category)))];
  const filteredParts = selectedCategory === "all" 
    ? robotParts 
    : robotParts.filter(part => part.category === selectedCategory);

  const handlePartSelect = (part: RobotPart) => {
    const modelPath = `/models/${part.filename}`;
    onModelSelect(modelPath);
  };

  const handleClearSelection = () => {
    onModelSelect(null);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          C21 Robot Parts Viewer
          <Badge variant="secondary">v1.0</Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <Tabs defaultValue="parts" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="parts">Parts</TabsTrigger>
            <TabsTrigger value="controls">Controls</TabsTrigger>
            <TabsTrigger value="material">Material</TabsTrigger>
          </TabsList>
          
          <TabsContent value="parts" className="space-y-4">
            {/* Category Filter */}
            <div className="space-y-2">
              <Label htmlFor="category-select">Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Parts" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Parts List */}
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {filteredParts.map((part) => (
                <Card 
                  key={part.id}
                  className={`cursor-pointer transition-colors hover:bg-accent ${
                    selectedModel?.includes(part.filename) ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handlePartSelect(part)}
                >
                  <CardContent className="p-3">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h4 className="font-medium text-sm">{part.name}</h4>
                        <p className="text-xs text-muted-foreground">{part.description}</p>
                        <Badge variant="outline" className="text-xs">
                          {part.category}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleClearSelection}
                disabled={!selectedModel}
              >
                Clear Selection
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onResetCamera}
                disabled={!selectedModel}
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset View
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="controls" className="space-y-4">
            <div className="space-y-4">
              {/* Auto Rotate Control */}
              <div className="flex items-center justify-between space-x-2">
                <Label htmlFor="auto-rotate">Auto Rotate</Label>
                <Switch
                  id="auto-rotate"
                  checked={autoRotate}
                  onCheckedChange={onAutoRotateChange}
                />
              </div>
              
              {/* Lighting Controls */}
              <div className="space-y-3 pt-2 border-t">
                <p className="text-sm font-medium">Lighting</p>
                
                {/* Ambient Light */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="ambient-light" className="text-xs">
                      Ambient Light
                    </Label>
                    <span className="text-xs text-muted-foreground">
                      {ambientIntensity.toFixed(1)}
                    </span>
                  </div>
                  <Slider
                    id="ambient-light"
                    min={0}
                    max={2}
                    step={0.1}
                    value={[ambientIntensity]}
                    onValueChange={(value) => onAmbientIntensityChange(value[0])}
                  />
                </div>

                {/* Directional Light */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="directional-light" className="text-xs">
                      Directional Light
                    </Label>
                    <span className="text-xs text-muted-foreground">
                      {directionalIntensity.toFixed(1)}
                    </span>
                  </div>
                  <Slider
                    id="directional-light"
                    min={0}
                    max={3}
                    step={0.1}
                    value={[directionalIntensity]}
                    onValueChange={(value) => onDirectionalIntensityChange(value[0])}
                  />
                </div>
              </div>
              
              {/* Mouse Controls Info */}
              <div className="text-sm text-muted-foreground space-y-2 pt-2 border-t">
                <p><strong>Mouse Controls:</strong></p>
                <ul className="space-y-1 text-xs">
                  <li>• Left click + drag: Rotate</li>
                  <li>• Right click + drag: Pan</li>
                  <li>• Scroll wheel: Zoom</li>
                </ul>
              </div>

              <div className="pt-2 border-t space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Model
                </Button>
                <Button variant="outline" size="sm" className="w-full" disabled>
                  <Download className="w-4 h-4 mr-2" />
                  Export View
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="material" className="space-y-4">
            <div className="space-y-4">
              {/* Wireframe Mode */}
              <div className="flex items-center justify-between space-x-2">
                <Label htmlFor="wireframe">Wireframe Mode</Label>
                <Switch
                  id="wireframe"
                  checked={wireframe}
                  onCheckedChange={onWireframeChange}
                />
              </div>

              {/* Color Picker */}
              <div className="space-y-2 pt-2 border-t">
                <Label htmlFor="model-color" className="text-sm">Model Color</Label>
                <div className="flex items-center gap-2">
                  <input
                    id="model-color"
                    type="color"
                    value={modelColor}
                    onChange={(e) => onModelColorChange(e.target.value)}
                    className="w-12 h-10 rounded cursor-pointer border border-input"
                  />
                  <input
                    type="text"
                    value={modelColor}
                    onChange={(e) => onModelColorChange(e.target.value)}
                    className="flex-1 px-3 py-2 text-sm rounded-md border border-input bg-background"
                    placeholder="#808080"
                  />
                </div>
              </div>

              {/* Metalness */}
              <div className="space-y-2 pt-2 border-t">
                <div className="flex items-center justify-between">
                  <Label htmlFor="metalness" className="text-xs">
                    Metalness
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    {metalness.toFixed(2)}
                  </span>
                </div>
                <Slider
                  id="metalness"
                  min={0}
                  max={1}
                  step={0.01}
                  value={[metalness]}
                  onValueChange={(value) => onMetalnessChange(value[0])}
                />
              </div>

              {/* Roughness */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="roughness" className="text-xs">
                    Roughness
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    {roughness.toFixed(2)}
                  </span>
                </div>
                <Slider
                  id="roughness"
                  min={0}
                  max={1}
                  step={0.01}
                  value={[roughness]}
                  onValueChange={(value) => onRoughnessChange(value[0])}
                />
              </div>

              {/* Info */}
              <div className="text-sm text-muted-foreground space-y-2 pt-2 border-t">
                <p><strong>Material Properties:</strong></p>
                <ul className="space-y-1 text-xs">
                  <li>• Metalness: How metallic the surface appears</li>
                  <li>• Roughness: Surface smoothness (0 = glossy, 1 = rough)</li>
                  <li>• Wireframe: Shows the 3D model's mesh structure</li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {selectedModel && (() => {
          const currentPart = robotParts.find(part => 
            selectedModel.includes(part.filename)
          );
          
          return (
            <div className="space-y-3">
              <div className="p-3 bg-accent rounded-lg">
                <p className="text-sm font-medium mb-1">Currently Viewing:</p>
                <p className="text-xs text-muted-foreground">
                  {selectedModel.split('/').pop()}
                </p>
              </div>
              
              {currentPart && currentPart.specs && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Part Specifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {currentPart.specs.weight && (
                        <div>
                          <span className="font-medium">Weight:</span>
                          <p className="text-muted-foreground">{currentPart.specs.weight}</p>
                        </div>
                      )}
                      {currentPart.specs.armor && (
                        <div>
                          <span className="font-medium">Armor:</span>
                          <p className="text-muted-foreground">{currentPart.specs.armor}</p>
                        </div>
                      )}
                      {currentPart.specs.mobility && (
                        <div className="col-span-2">
                          <span className="font-medium">Mobility:</span>
                          <p className="text-muted-foreground">{currentPart.specs.mobility}</p>
                        </div>
                      )}
                    </div>
                    
                    {currentPart.specs.compatibility && currentPart.specs.compatibility.length > 0 && (
                      <div className="pt-2 border-t">
                        <span className="font-medium text-xs">Compatible With:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {currentPart.specs.compatibility.map((item, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          );
        })()}
      </CardContent>
    </Card>
  );
}

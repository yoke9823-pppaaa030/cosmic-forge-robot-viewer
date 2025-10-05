import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RotateCcw, Download, Upload, Settings } from "lucide-react";

interface RobotPart {
  id: string;
  name: string;
  category: string;
  filename: string;
  description: string;
}

interface ModelSelectorProps {
  selectedModel: string | null;
  onModelSelect: (modelPath: string | null) => void;
  onResetCamera: () => void;
}

const robotParts: RobotPart[] = [
  {
    id: "body",
    name: "Iron Buster Body",
    category: "Body",
    filename: "IB_Body.glb",
    description: "Main body chassis of Iron Buster G"
  },
  {
    id: "arm",
    name: "Iron Buster Arm",
    category: "Arms",
    filename: "IB_Arm.glb",
    description: "Articulated arm unit with weapon mounting"
  },
  {
    id: "leg",
    name: "Iron Buster Leg",
    category: "Legs",
    filename: "IB_Leg.glb",
    description: "High-mobility leg assembly"
  },
  {
    id: "head",
    name: "Iron Buster Head",
    category: "Heads",
    filename: "IB_Head.glb",
    description: "Command unit with sensor array"
  },
  {
    id: "booster",
    name: "Iron Buster Booster",
    category: "Boosters",
    filename: "IB_Booster.glb",
    description: "High-thrust propulsion system"
  }
];

export function ModelSelector({ selectedModel, onModelSelect, onResetCamera }: ModelSelectorProps) {
  const [autoRotate, setAutoRotate] = useState(false);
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
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="parts">Parts</TabsTrigger>
            <TabsTrigger value="controls">Controls</TabsTrigger>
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
              <div className="flex items-center space-x-2">
                <Switch
                  id="auto-rotate"
                  checked={autoRotate}
                  onCheckedChange={setAutoRotate}
                />
                <Label htmlFor="auto-rotate">Auto Rotate</Label>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-2">
                <p><strong>Mouse Controls:</strong></p>
                <ul className="space-y-1 text-xs">
                  <li>• Left click + drag: Rotate</li>
                  <li>• Right click + drag: Pan</li>
                  <li>• Scroll wheel: Zoom</li>
                </ul>
              </div>

              <div className="pt-4 border-t space-y-2">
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
        </Tabs>

        {selectedModel && (
          <div className="p-3 bg-accent rounded-lg">
            <p className="text-sm font-medium">Currently Viewing:</p>
            <p className="text-xs text-muted-foreground">
              {selectedModel.split('/').pop()}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

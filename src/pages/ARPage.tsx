import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Box, Camera, RotateCcw, ZoomIn, Eye, Info, Smartphone } from "lucide-react";
import { EyeModel } from "@/components/3d/EyeModel";

const ARPage = () => {
  const [selectedCondition, setSelectedCondition] = useState<string>("normal");
  const [isARMode, setIsARMode] = useState(false);

  const conditions = [
    {
      id: "normal",
      name: "Normal Eye",
      description: "Healthy eye structure with no abnormalities",
      color: "#22c55e"
    },
    {
      id: "cataract",
      name: "Cataract",
      description: "Clouding of the eye's natural lens",
      color: "#f59e0b"
    },
    {
      id: "glaucoma",
      name: "Glaucoma",
      description: "Increased pressure causing optic nerve damage",
      color: "#ef4444"
    },
    {
      id: "diabetic",
      name: "Diabetic Retinopathy",
      description: "Blood vessel damage in the retina due to diabetes",
      color: "#8b5cf6"
    }
  ];

  const handleARToggle = () => {
    if (!isARMode) {
      // In a real implementation, this would initialize AR camera access
      setIsARMode(true);
      // Placeholder for AR initialization
    } else {
      setIsARMode(false);
    }
  };

  return (
    <div className="container max-w-6xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          3D Eye Visualization & AR
        </h1>
        <p className="text-lg text-muted-foreground">
          Interactive 3D eye models with augmented reality capabilities for education and diagnosis
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Control Panel */}
        <div className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span>Eye Conditions</span>
              </CardTitle>
              <CardDescription>
                Select different eye conditions to visualize
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {conditions.map((condition) => (
                <button
                  key={condition.id}
                  onClick={() => setSelectedCondition(condition.id)}
                  className={`w-full rounded-lg border-2 p-3 text-left transition-all hover:shadow-md ${
                    selectedCondition === condition.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: condition.color }}
                    />
                    <div className="flex-1">
                      <h4 className="font-medium">{condition.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {condition.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Camera className="h-5 w-5" />
                <span>AR Controls</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleARToggle}
                variant={isARMode ? "destructive" : "default"}
                className="w-full"
              >
                {isARMode ? (
                  <>
                    <Camera className="mr-2 h-4 w-4" />
                    Exit AR Mode
                  </>
                ) : (
                  <>
                    <Smartphone className="mr-2 h-4 w-4" />
                    View in AR
                  </>
                )}
              </Button>
              
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription className="text-xs">
                  AR mode works best on mobile devices with camera access. 
                  Desktop users can use the 3D viewer.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Box className="h-5 w-5" />
              <span>3D Controls</span>
            </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <RotateCcw className="h-4 w-4" />
                  <span>Click and drag to rotate</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <ZoomIn className="h-4 w-4" />
                  <span>Scroll to zoom in/out</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 3D Viewer */}
        <div className="lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                <CardTitle className="flex items-center space-x-2">
                  <Box className="h-5 w-5" />
                  <span>3D Eye Model</span>
                </CardTitle>
                  <CardDescription>
                    Interactive 3D visualization of eye structures
                  </CardDescription>
                </div>
                <Badge variant="outline">
                  {conditions.find(c => c.id === selectedCondition)?.name}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="aspect-video w-full overflow-hidden rounded-b-lg bg-gradient-to-br from-muted/20 to-muted/40">
                {isARMode ? (
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center space-y-4">
                      <Camera className="h-16 w-16 mx-auto text-muted-foreground" />
                      <div>
                        <h3 className="font-medium">AR Camera View</h3>
                        <p className="text-sm text-muted-foreground">
                          In a real implementation, this would show the camera feed with AR overlays
                        </p>
                      </div>
                      <Button onClick={() => setIsARMode(false)} variant="outline">
                        Switch to 3D View
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Canvas className="h-full w-full">
                    <Suspense fallback={null}>
                      <PerspectiveCamera makeDefault position={[0, 0, 3]} />
                      <OrbitControls
                        enablePan={true}
                        enableZoom={true}
                        enableRotate={true}
                        minDistance={1}
                        maxDistance={10}
                      />
                      <Environment preset="studio" />
                      <ambientLight intensity={0.6} />
                      <directionalLight position={[10, 10, 5]} intensity={1} />
                      <EyeModel condition={selectedCondition} />
                    </Suspense>
                  </Canvas>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Information Tabs */}
          <Card className="mt-6 shadow-card">
            <CardContent className="p-0">
              <Tabs defaultValue="anatomy" className="w-full">
                <div className="border-b px-6 pt-6">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="anatomy">Anatomy</TabsTrigger>
                    <TabsTrigger value="conditions">Conditions</TabsTrigger>
                    <TabsTrigger value="features">Features</TabsTrigger>
                  </TabsList>
                </div>
                
                <div className="p-6">
                  <TabsContent value="anatomy" className="mt-0 space-y-4">
                    <h3 className="font-semibold">Eye Anatomy Overview</h3>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p><strong>Cornea:</strong> Clear front layer that helps focus light</p>
                      <p><strong>Iris:</strong> Colored part that controls pupil size</p>
                      <p><strong>Lens:</strong> Focuses light onto the retina</p>
                      <p><strong>Retina:</strong> Light-sensitive tissue at the back of the eye</p>
                      <p><strong>Optic Nerve:</strong> Carries visual signals to the brain</p>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="conditions" className="mt-0 space-y-4">
                    <h3 className="font-semibold">Common Eye Conditions</h3>
                    <div className="space-y-3">
                      {conditions.slice(1).map((condition) => (
                        <div key={condition.id} className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <div
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: condition.color }}
                            />
                            <h4 className="font-medium text-sm">{condition.name}</h4>
                          </div>
                          <p className="text-xs text-muted-foreground ml-4">
                            {condition.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="features" className="mt-0 space-y-4">
                    <h3 className="font-semibold">3D Viewer Features</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>• Interactive rotation and zoom controls</p>
                      <p>• Disease-specific highlighting and visualization</p>
                      <p>• Educational anatomy labeling</p>
                      <p>• AR capabilities for mobile devices</p>
                      <p>• Real-time condition comparison</p>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ARPage;
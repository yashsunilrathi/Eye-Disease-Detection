import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, Eye, Brain, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";

interface AnalysisResult {
  disease: string;
  confidence: number;
  recommendation: string;
  severity: "normal" | "mild" | "moderate" | "severe";
  description: string;
}

const DetectionPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error("Please select a valid image file (JPG, PNG)");
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be less than 10MB");
        return;
      }

      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setAnalysisResult(null);
      toast.success("Image uploaded successfully");
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast.error("Please select an image first");
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // Simulate API call - replace with actual API integration
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock analysis result
      const mockResult: AnalysisResult = {
        disease: Math.random() > 0.7 ? "Cataract" : Math.random() > 0.5 ? "Glaucoma" : "Normal",
        confidence: Math.floor(Math.random() * 30) + 70, // 70-99%
        recommendation: Math.random() > 0.5 
          ? "Consult with an ophthalmologist for further evaluation" 
          : "Regular monitoring recommended",
        severity: Math.random() > 0.7 ? "moderate" : Math.random() > 0.5 ? "mild" : "normal",
        description: "Analysis complete. The AI model has processed your eye image and provided diagnostic insights."
      };

      setAnalysisResult(mockResult);
      toast.success("Analysis completed successfully");
    } catch (error) {
      toast.error("Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "normal": return "success";
      case "mild": return "warning";
      case "moderate": return "warning";
      case "severe": return "destructive";
      default: return "secondary";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "normal": return CheckCircle;
      case "mild": 
      case "moderate": 
      case "severe": return AlertCircle;
      default: return Eye;
    }
  };

  return (
    <div className="container max-w-4xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Eye Disease Detection
        </h1>
        <p className="text-lg text-muted-foreground">
          Upload an eye image for AI-powered disease detection and analysis
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Upload Section */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5" />
              <span>Upload Image</span>
            </CardTitle>
            <CardDescription>
              Select a clear eye image (JPG, PNG) for analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/10 transition-colors hover:border-primary/50 hover:bg-muted/20"
              onClick={() => fileInputRef.current?.click()}
            >
              {previewUrl ? (
                <div className="relative h-full w-full">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="h-full w-full rounded-lg object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50 opacity-0 transition-opacity hover:opacity-100">
                    <span className="text-white">Click to change image</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-2 text-center">
                  <Upload className="h-12 w-12 text-muted-foreground" />
                  <div className="text-sm">
                    <span className="font-medium text-primary">Click to upload</span>
                    <span className="text-muted-foreground"> or drag and drop</span>
                  </div>
                  <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
                </div>
              )}
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />

            <Button
              onClick={handleAnalyze}
              disabled={!selectedFile || isAnalyzing}
              className="w-full bg-gradient-primary shadow-medical hover:shadow-elevated"
              size="lg"
            >
              {isAnalyzing ? (
                <>
                  <Brain className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="mr-2 h-4 w-4" />
                  Analyze Image
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>Analysis Results</span>
            </CardTitle>
            <CardDescription>
              AI-powered diagnostic insights and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isAnalyzing && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Processing image...</span>
                </div>
                <Progress value={66} className="h-2" />
                <Alert>
                  <Brain className="h-4 w-4" />
                  <AlertDescription>
                    AI model is analyzing your image. This may take a few moments.
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {analysisResult && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Detection Result</h3>
                    <Badge 
                      variant={getSeverityColor(analysisResult.severity) as any}
                      className="px-3 py-1"
                    >
                      {analysisResult.disease}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Confidence Score</span>
                      <span className="font-medium">{analysisResult.confidence}%</span>
                    </div>
                    <Progress value={analysisResult.confidence} className="h-2" />
                  </div>
                </div>

                <Alert className={`border-l-4 ${
                  analysisResult.severity === "normal" 
                    ? "border-l-success" 
                    : "border-l-warning"
                }`}>
                  {(() => {
                    const Icon = getSeverityIcon(analysisResult.severity);
                    return <Icon className="h-4 w-4" />;
                  })()}
                  <AlertDescription className="font-medium">
                    {analysisResult.recommendation}
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <h4 className="font-medium">Analysis Details</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {analysisResult.description}
                  </p>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-xs text-muted-foreground">
                    <strong>Disclaimer:</strong> This analysis is for educational purposes only and should not replace professional medical advice. 
                    Please consult with a qualified ophthalmologist for accurate diagnosis and treatment.
                  </p>
                </div>
              </div>
            )}

            {!isAnalyzing && !analysisResult && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Eye className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Upload an image and click "Analyze" to get started
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DetectionPage;
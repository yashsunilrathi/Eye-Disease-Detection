import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Eye, 
  AlertTriangle, 
  Shield, 
  Heart, 
  Sun, 
  Utensils, 
  Activity,
  BookOpen,
  Info,
  Lightbulb
} from "lucide-react";

const ResourcesPage = () => {
  const diseases = [
    {
      name: "Cataract",
      severity: "moderate",
      description: "Clouding of the eye's natural lens, causing blurred vision and light sensitivity.",
      symptoms: ["Cloudy or blurry vision", "Increased sensitivity to light", "Seeing halos around lights", "Frequent prescription changes"],
      causes: ["Aging", "Diabetes", "Eye injury", "Prolonged UV exposure"],
      treatment: "Surgery to replace the clouded lens with an artificial one."
    },
    {
      name: "Glaucoma",
      severity: "high",
      description: "A group of eye conditions that damage the optic nerve, often due to high eye pressure.",
      symptoms: ["Gradual loss of peripheral vision", "Eye pain", "Nausea and vomiting", "Blurred vision"],
      causes: ["High intraocular pressure", "Family history", "Age", "Thin corneas"],
      treatment: "Eye drops, laser treatment, or surgery to lower eye pressure."
    },
    {
      name: "Diabetic Retinopathy",
      severity: "high",
      description: "Damage to blood vessels in the retina caused by high blood sugar levels.",
      symptoms: ["Spots or floaters", "Blurred vision", "Dark or empty areas in vision", "Difficulty seeing at night"],
      causes: ["Diabetes", "High blood pressure", "High cholesterol", "Pregnancy"],
      treatment: "Blood sugar control, laser treatment, or injections into the eye."
    },
    {
      name: "Macular Degeneration",
      severity: "moderate",
      description: "Deterioration of the central portion of the retina, affecting central vision.",
      symptoms: ["Blurred central vision", "Difficulty reading", "Straight lines appear wavy", "Dark spots in central vision"],
      causes: ["Aging", "Genetics", "Smoking", "High blood pressure"],
      treatment: "Injections, laser therapy, or photodynamic therapy."
    },
    {
      name: "Hypertensive Retinopathy",
      severity: "moderate",
      description: "Damage to the retina caused by high blood pressure affecting retinal blood vessels.",
      symptoms: ["Blurred vision", "Headaches", "Double vision", "Vision loss"],
      causes: ["High blood pressure", "Diabetes", "High cholesterol", "Smoking"],
      treatment: "Blood pressure control and treatment of underlying conditions."
    }
  ];

  const preventionTips = [
    {
      category: "Diet & Nutrition",
      icon: Utensils,
      tips: [
        "Eat foods rich in vitamins A, C, and E",
        "Include omega-3 fatty acids from fish",
        "Consume leafy green vegetables",
        "Limit processed and sugary foods",
        "Stay hydrated with plenty of water"
      ]
    },
    {
      category: "UV Protection",
      icon: Sun,
      tips: [
        "Wear sunglasses with UV protection",
        "Use wide-brimmed hats outdoors",
        "Avoid direct sun exposure during peak hours",
        "Choose wraparound sunglasses for better coverage",
        "Replace old sunglasses that may have lost UV protection"
      ]
    },
    {
      category: "Lifestyle Habits",
      icon: Activity,
      tips: [
        "Don't smoke or quit if you do",
        "Exercise regularly to maintain good circulation",
        "Manage diabetes and blood pressure",
        "Take regular breaks from screens (20-20-20 rule)",
        "Get adequate sleep for eye recovery"
      ]
    },
    {
      category: "Regular Checkups",
      icon: Heart,
      tips: [
        "Schedule annual comprehensive eye exams",
        "Monitor blood pressure and cholesterol",
        "Check blood sugar levels regularly if diabetic",
        "Know your family history of eye diseases",
        "Seek immediate care for sudden vision changes"
      ]
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "moderate": return "warning";
      case "low": return "success";
      default: return "secondary";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high": return AlertTriangle;
      case "moderate": return Info;
      case "low": return Shield;
      default: return Eye;
    }
  };

  return (
    <div className="container max-w-6xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Eye Health Resources
        </h1>
        <p className="text-lg text-muted-foreground">
          Comprehensive information about eye diseases, prevention tips, and health guidelines
        </p>
      </div>

      <Tabs defaultValue="diseases" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="diseases" className="flex items-center space-x-2">
            <Eye className="h-4 w-4" />
            <span>Eye Diseases</span>
          </TabsTrigger>
          <TabsTrigger value="prevention" className="flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span>Prevention Tips</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="diseases" className="space-y-6">
          <Alert className="border-l-4 border-l-primary">
            <BookOpen className="h-4 w-4" />
            <AlertDescription>
              This information is for educational purposes only and should not replace professional medical advice. 
              Always consult with a qualified ophthalmologist for proper diagnosis and treatment.
            </AlertDescription>
          </Alert>

          <div className="space-y-6">
            {diseases.map((disease, index) => {
              const SeverityIcon = getSeverityIcon(disease.severity);
              return (
                <Card key={index} className="shadow-card hover:shadow-elevated transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2 text-xl">
                        <Eye className="h-5 w-5 text-primary" />
                        <span>{disease.name}</span>
                      </CardTitle>
                      <Badge 
                        variant={getSeverityColor(disease.severity) as any}
                        className="flex items-center space-x-1"
                      >
                        <SeverityIcon className="h-3 w-3" />
                        <span className="capitalize">{disease.severity} Risk</span>
                      </Badge>
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {disease.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm text-foreground">Common Symptoms</h4>
                        <ul className="space-y-1">
                          {disease.symptoms.map((symptom, symptomIndex) => (
                            <li key={symptomIndex} className="text-xs text-muted-foreground flex items-start">
                              <span className="text-primary mr-2">•</span>
                              {symptom}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm text-foreground">Common Causes</h4>
                        <ul className="space-y-1">
                          {disease.causes.map((cause, causeIndex) => (
                            <li key={causeIndex} className="text-xs text-muted-foreground flex items-start">
                              <span className="text-primary mr-2">•</span>
                              {cause}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm text-foreground">Treatment Options</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {disease.treatment}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="prevention" className="space-y-6">
          <Alert className="border-l-4 border-l-success">
            <Lightbulb className="h-4 w-4" />
            <AlertDescription>
              Prevention is the best medicine. Following these guidelines can significantly reduce your risk 
              of developing eye diseases and help maintain healthy vision throughout your life.
            </AlertDescription>
          </Alert>

          <div className="grid gap-6 md:grid-cols-2">
            {preventionTips.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-elevated transition-all duration-300 group">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 group-hover:bg-gradient-success transition-all duration-300">
                        <Icon className="h-5 w-5 text-success group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span>{category.category}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {category.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-success mr-3 mt-1">✓</span>
                          <span className="leading-relaxed">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Prevention Guidelines */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-primary" />
                <span>Digital Eye Strain Prevention</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">20-20-20 Rule</h4>
                  <p className="text-xs text-muted-foreground">
                    Every 20 minutes, look at something 20 feet away for at least 20 seconds.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Proper Lighting</h4>
                  <p className="text-xs text-muted-foreground">
                    Ensure adequate lighting when reading or using devices to reduce eye strain.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Blink Frequently</h4>
                  <p className="text-xs text-muted-foreground">
                    Make a conscious effort to blink more often to keep eyes moist and comfortable.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ResourcesPage;
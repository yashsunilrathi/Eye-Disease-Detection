import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, Brain, Shield, Zap, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced deep learning models trained on thousands of eye images for accurate disease detection."
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get comprehensive analysis results in seconds with confidence scores and recommendations."
    },
    {
      icon: Shield,
      title: "Medical Grade Accuracy",
      description: "Clinical-grade precision with continuous model improvements and validation."
    },
    {
      icon: Eye,
      title: "3D Visualization",
      description: "Interactive 3D eye models with AR capabilities for better understanding of conditions."
    }
  ];

  const diseases = [
    "Cataract",
    "Glaucoma", 
    "Diabetic Retinopathy",
    "Macular Degeneration",
    "Hypertensive Retinopathy"
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 sm:py-32">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        <div className="container relative px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="secondary" className="mb-4">
              Next-Generation Medical AI
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground sm:text-6xl">
              AI-Powered Eye Disease Detection
            </h1>
            <p className="mb-8 text-lg leading-8 text-primary-foreground/90 sm:text-xl">
              Revolutionary artificial intelligence technology that analyzes eye images to detect common diseases 
              early, helping preserve vision and improve patient outcomes.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                <Link to="/detection">
                  Start Analysis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                <Link to="/about">
                  Learn More
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Advanced Medical AI Technology
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Combining cutting-edge AI with medical expertise for accurate eye disease detection
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group relative overflow-hidden border-0 shadow-card hover:shadow-elevated transition-shadow duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-gradient-primary transition-all duration-300">
                      <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Diseases Detection Section */}
      <section className="bg-muted/30 py-16 sm:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Detectable Eye Conditions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our AI system can identify and analyze various eye conditions with medical-grade accuracy
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {diseases.map((disease, index) => (
                <div key={index} className="flex items-center space-x-3 rounded-lg bg-card p-4 shadow-card hover:shadow-elevated transition-shadow duration-300">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                  <span className="font-medium text-card-foreground">{disease}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Upload an eye image and get instant AI-powered analysis with detailed recommendations.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-gradient-primary shadow-medical hover:shadow-elevated">
                <Link to="/detection">
                  Start Detection Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
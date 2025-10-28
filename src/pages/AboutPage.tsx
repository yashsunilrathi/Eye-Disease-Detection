import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Eye, Cpu, Smartphone, Users, Target, Award, Zap } from "lucide-react";

const AboutPage = () => {
  const technologies = [
    {
      category: "Frontend",
      items: ["React.js", "TypeScript", "Tailwind CSS", "Three.js", "React Router"]
    },
    {
      category: "AI/ML",
      items: ["CNN Models", "TensorFlow", "OpenCV", "Deep Learning", "Computer Vision"]
    },
    {
      category: "Backend",
      items: ["Flask/Django", "REST API", "Image Processing", "Cloud Storage", "Authentication"]
    },
    {
      category: "AR/3D",
      items: ["AR.js", "WebXR", "3D Modeling", "WebGL", "Mobile AR"]
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "Advanced AI Detection",
      description: "State-of-the-art convolutional neural networks trained on thousands of annotated eye images for accurate disease detection."
    },
    {
      icon: Eye,
      title: "Multiple Conditions",
      description: "Detects various eye conditions including cataracts, glaucoma, diabetic retinopathy, and macular degeneration."
    },
    {
      icon: Smartphone,
      title: "AR Visualization",
      description: "Interactive 3D eye models with augmented reality capabilities for enhanced understanding of eye anatomy."
    },
    {
      icon: Zap,
      title: "Instant Analysis",
      description: "Get comprehensive analysis results in seconds with confidence scores and detailed medical recommendations."
    }
  ];

  const stats = [
    { label: "Detection Accuracy", value: "94.2%", icon: Target },
    { label: "Diseases Detected", value: "5+", icon: Eye },
    { label: "Images Processed", value: "10K+", icon: Cpu },
    { label: "Active Users", value: "1.2K+", icon: Users }
  ];

  return (
    <div className="container max-w-6xl px-4 py-8">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About Our Project
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Revolutionizing eye healthcare through artificial intelligence and advanced visualization technologies
        </p>
      </div>

      {/* Mission Statement */}
      <Card className="mb-12 shadow-card">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-gradient-primary">Our Mission</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            To democratize access to eye healthcare by providing AI-powered diagnostic tools that can detect 
            eye diseases early, enabling timely intervention and preserving vision for millions worldwide. 
            Our platform combines cutting-edge machine learning with intuitive user interfaces to make 
            professional-grade eye disease detection accessible to everyone.
          </p>
        </CardContent>
      </Card>

      {/* Stats Section */}
      <div className="mb-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="text-center shadow-card hover:shadow-elevated transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="mb-2 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Features Section */}
      <div className="mb-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-foreground">Key Features</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="shadow-card hover:shadow-elevated transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-gradient-primary transition-all duration-300">
                      <Icon className="h-5 w-5 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="mb-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-foreground">Technology Stack</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech, index) => (
            <Card key={index} className="shadow-card hover:shadow-elevated transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg text-center">{tech.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item, itemIndex) => (
                    <Badge key={itemIndex} variant="secondary" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Project Goals */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-xl">
            <Award className="h-6 w-6 text-primary" />
            <span>Project Goals</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Early Detection</h4>
              <p className="text-sm text-muted-foreground">
                Enable early detection of eye diseases before symptoms become apparent, 
                improving treatment outcomes and preventing vision loss.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Accessibility</h4>
              <p className="text-sm text-muted-foreground">
                Make professional-grade eye screening accessible to underserved communities 
                and remote areas with limited access to ophthalmologists.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Education</h4>
              <p className="text-sm text-muted-foreground">
                Provide educational resources and 3D visualizations to help users 
                understand eye anatomy and various eye conditions.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Research</h4>
              <p className="text-sm text-muted-foreground">
                Contribute to medical research by collecting anonymized data to 
                improve AI models and advance the field of ophthalmology.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AboutPage;
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Award, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Nexorea - AI Mental Wellness Diary",
      category: "Co-Founder & Product Lead",
      description: "Building India's next-generation mental wellness platform with AI-powered journaling, mood tracking, and voice personas. Successfully validated with 150+ users showing 62% higher engagement likelihood.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop",
      impact: [
        "12-week pre-MVP with 75% target onboarding completion",
        "6,000+ DAU architecture with <200ms latency",
        "5-persona voice AI with 68% user preference"
      ],
      tags: ["AI/ML", "Mobile-First", "Health Tech", "Voice AI"],
      link: "https://nexorea.com/",
      github: null
    },
    {
      title: "IoT Security System - Rentfoxxy",
      category: "Product Innovation",
      description: "Co-developed an Intel-powered IoT lock-and-deactivate system that protected INR 35L in annual revenue by reducing laptop asset misuse from 75% to 28% of all rentals.",
      image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=400&h=300&fit=crop",
      impact: [
        "Protected INR 35L annual revenue",
        "Reduced asset misuse by 62%",
        "Enabled 18% procurement cost reduction"
      ],
      tags: ["IoT", "Hardware", "B2B", "Security"],
      link: null,
      github: null
    },
    {
      title: "Notifetch - Student Placement Platform",
      category: "Product Launch",
      description: "Led end-to-end product development and launch of a placement communication platform that reached 5,000+ students in just 5 days with 70% DAU in week 1.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop",
      impact: [
        "5,000+ students in 5 days",
        "70% DAU in week 1",
        "Reduced info delays from 1 day to <1 hour"
      ],
      tags: ["EdTech", "Mobile", "Communication", "Growth"],
      link: null,
      github: "https://github.com/abhinaw"
    },
    {
      title: "AI-Powered Analytics Dashboard",
      category: "Data Product",
      description: "Built a real-time analytics dashboard with machine learning insights for tracking user behavior patterns and predicting churn. Integrated with multiple data sources for comprehensive analysis.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      impact: [
        "Real-time data processing pipeline",
        "ML-powered churn prediction model",
        "Reduced analysis time by 70%"
      ],
      tags: ["Data Science", "Machine Learning", "React", "Python"],
      link: null,
      github: "https://github.com/abhinaw"
    },
    {
      title: "E-Commerce Recommendation Engine",
      category: "AI/ML Project",
      description: "Developed a personalized product recommendation system using collaborative filtering and deep learning. Improved conversion rates through intelligent product suggestions.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      impact: [
        "25% increase in conversion rate",
        "40% boost in average order value",
        "Personalized recommendations for 10K+ users"
      ],
      tags: ["Machine Learning", "Python", "TensorFlow", "E-commerce"],
      link: null,
      github: "https://github.com/abhinaw"
    },
    {
      title: "B2C Artisanal Marketplace",
      category: "Case Study Winner",
      description: "Designed a scalable B2C platform connecting artisans with buyers. Won Gold at Open IIT Case Study competition (IIT Kharagpur) for innovative market approach and revenue model.",
      image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=400&h=300&fit=crop",
      impact: [
        "Gold Winner - IIT Kharagpur",
        "Scalable revenue model designed",
        "Artist-buyer marketplace concept"
      ],
      tags: ["E-commerce", "Marketplace", "Business Model", "Competition"],
      link: null,
      github: null,
      award: "Gold Winner"
    },
    {
      title: "Smart Campus Navigation App",
      category: "Mobile Development",
      description: "Created an indoor navigation system for university campus using AR and geolocation. Helped students navigate complex buildings and find classrooms efficiently.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
      impact: [
        "10,000+ downloads in first month",
        "85% user satisfaction rate",
        "Featured in campus tech showcase"
      ],
      tags: ["React Native", "AR", "Mobile", "Geolocation"],
      link: null,
      github: "https://github.com/abhinaw"
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-32 bg-background">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing impactful products and solutions across diverse domains
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="p-0 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in group overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {project.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          {project.link && (
                            <a 
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-primary transition-colors"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                          {project.github && (
                            <a 
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-primary font-medium mb-3">
                        {project.category}
                      </p>
                    </div>
                    {project.award && (
                      <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
                        <Award className="h-4 w-4 text-accent" />
                        <span className="text-xs font-medium text-accent">{project.award}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-foreground/90 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <p className="text-sm font-semibold text-foreground">Key Impact:</p>
                    <ul className="space-y-1">
                      {project.impact.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                          <span className="inline-block w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <Badge 
                        key={i}
                        variant="outline"
                        className="border-primary/30 text-primary hover:bg-primary/10"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

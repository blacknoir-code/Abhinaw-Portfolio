import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Code, TrendingUp, Users, Database, Rocket } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Product Management",
      icon: Rocket,
      skills: [
        "Product Strategy",
        "Roadmap Planning",
        "User Research",
        "A/B Testing",
        "PRD Writing",
        "Wireframing",
        "GTM Strategy",
        "Metrics & Analytics"
      ]
    },
    {
      title: "Technical Skills",
      icon: Code,
      skills: [
        "Python",
        "SQL",
        "Data Analysis",
        "Machine Learning",
        "API Design",
        "System Architecture",
        "IoT Solutions",
        "AI/ML Integration"
      ]
    },
    {
      title: "Growth & Strategy",
      icon: TrendingUp,
      skills: [
        "Growth Hacking",
        "Conversion Optimization",
        "Pricing Strategy",
        "Market Research",
        "Competitive Analysis",
        "Business Development",
        "Partnership Strategy",
        "Revenue Optimization"
      ]
    },
    {
      title: "Leadership & Collaboration",
      icon: Users,
      skills: [
        "Cross-functional Leadership",
        "Stakeholder Management",
        "Team Collaboration",
        "Agile/Scrum",
        "Design Thinking",
        "Workshop Facilitation",
        "Client Communication",
        "Mentoring"
      ]
    },
    {
      title: "Data & Analytics",
      icon: Database,
      skills: [
        "Data Modeling",
        "Statistical Analysis",
        "Predictive Analytics",
        "Dashboard Design",
        "Experimentation",
        "KPI Definition",
        "Funnel Analysis",
        "Cohort Analysis"
      ]
    },
    {
      title: "AI & Innovation",
      icon: Brain,
      skills: [
        "LLM Integration",
        "Voice AI",
        "Recommendation Systems",
        "NLP Applications",
        "Prototype Development",
        "MVP Design",
        "Innovation Strategy",
        "Emerging Tech"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 md:py-32 bg-gradient-accent">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit spanning product, technology, and business strategy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card 
                key={index}
                className="p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-gradient-primary">
                    <category.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <Badge 
                      key={i}
                      variant="secondary"
                      className="text-xs hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

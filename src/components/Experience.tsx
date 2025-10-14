import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Rocket, TrendingUp, Target, Award, Users } from "lucide-react";

const Experience = () => {
  const entrepreneurial = [
    {
      company: "Nexorea",
      role: "Co-Founder & Product Architect",
      period: "Apr 2025 - Present",
      icon: Rocket,
      description: "AI Mental Wellness Diary",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
      achievements: [
        "Led pre-MVP in 12 weeks with 48+ user interviews and 7 design sprints",
        "Designed architecture for 6,000+ DAUs with <200ms latency (35% faster)",
        "Built AI-powered mood dashboard validated with 150+ users (62% engagement lift)",
        "Prototyped 5-persona voice-AI validated by 80+ users (68% preference rate)"
      ],
      skills: ["Product Strategy", "AI/ML", "User Research", "MVP Development"]
    }
  ];

  const internships = [
    {
      company: "Rentfoxxy",
      role: "Founder's Office Intern",
      period: "May 2025 - Jul 2025",
      icon: Building2,
      description: "Strategic growth & IoT-enabled solutions",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop",
      achievements: [
        "Secured INR 4 Cr investment through OEM partnerships in Shenzhen",
        "Increased sales conversion from 30% to 43% by redesigning B2B funnel",
        "Protected INR 35L revenue with IoT lock-and-deactivate system (Intel partnership)",
        "Reduced churn from 32% to 17% through dynamic pricing & UX improvements"
      ],
      skills: ["Growth Strategy", "IoT", "B2B Sales", "Partnership Development"]
    },
    {
      company: "Datsol Solution",
      role: "Product Management Intern",
      period: "May 2024 - Jul 2024",
      icon: Target,
      description: "Student placement communication platform",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop",
      achievements: [
        "Launched Notifetch to 5,000+ students in 5 days (70% DAU in week 1)",
        "Reduced placement info delays from 1 day to <1 hour",
        "Raised attendance from 52% to 78% through user feedback integration",
        "Increased adoption from 60% to 85% across 4 cohorts"
      ],
      skills: ["Product Launch", "User Surveys", "Cross-functional Leadership"]
    },
    {
      company: "Inspire Infosol",
      role: "Strategy & Product Management Intern",
      period: "Feb 2024 - Jun 2024",
      icon: TrendingUp,
      description: "Product roadmaps & GTM execution",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop",
      achievements: [
        "Reduced project delays from 60% to 42% with structured GTM planning",
        "Drove 25% lift in early acquisition through PMF refinement",
        "Improved cross-functional velocity by 18% with PRDs and wireframes",
        "Boosted decision accuracy from 65% to 90% with pre-MVP prototypes"
      ],
      skills: ["GTM Strategy", "PRDs", "Wireframing", "Product-Market Fit"]
    }
  ];

  const leadership = [
    {
      company: "Student Leadership Position",
      role: "Position of Responsibility",
      period: "2023 - 2024",
      icon: Users,
      description: "Leadership and team management experience",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop",
      achievements: [
        "Led cross-functional teams to deliver strategic initiatives",
        "Organized and managed campus-wide events and programs",
        "Mentored junior students and facilitated knowledge sharing",
        "Coordinated with administration for policy improvements"
      ],
      skills: ["Team Leadership", "Event Management", "Mentorship", "Stakeholder Management"]
    }
  ];

  const renderExperienceCard = (exp: any, index: number) => (
    <Card 
      key={index}
      className="p-6 md:p-8 hover:shadow-elegant transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in overflow-hidden"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex flex-col md:flex-row gap-6">
        {/* Image */}
        {exp.image && (
          <div className="flex-shrink-0">
            <img 
              src={exp.image} 
              alt={exp.company}
              className="w-full md:w-48 h-48 object-cover rounded-lg"
            />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 space-y-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-primary">
                <exp.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-foreground mb-2">{exp.company}</h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-muted-foreground mb-2">
                <span className="font-semibold text-primary">{exp.role}</span>
                <span className="hidden sm:inline">•</span>
                <span className="text-sm">{exp.period}</span>
              </div>
              <p className="text-sm text-muted-foreground italic">
                {exp.description}
              </p>
            </div>
          </div>

          {/* Achievements */}
          <ul className="space-y-2">
            {exp.achievements.map((achievement: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-foreground">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span className="text-sm leading-relaxed">{achievement}</span>
              </li>
            ))}
          </ul>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {exp.skills.map((skill: string, i: number) => (
              <Badge 
                key={i} 
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/10"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <section id="experience" className="py-20 md:py-32 bg-background">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Driving impact through strategic product development and data-driven execution
            </p>
          </div>

          <Tabs defaultValue="entrepreneurial" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="entrepreneurial">Entrepreneurial</TabsTrigger>
              <TabsTrigger value="internships">Internships</TabsTrigger>
              <TabsTrigger value="leadership">Leadership</TabsTrigger>
            </TabsList>

            <TabsContent value="entrepreneurial" className="space-y-8">
              {entrepreneurial.map((exp, index) => renderExperienceCard(exp, index))}
            </TabsContent>

            <TabsContent value="internships" className="space-y-8">
              {internships.map((exp, index) => renderExperienceCard(exp, index))}
            </TabsContent>

            <TabsContent value="leadership" className="space-y-8">
              {leadership.map((exp, index) => renderExperienceCard(exp, index))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Experience;

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Rocket, TrendingUp, Target, Award, Users } from "lucide-react";
import { motion } from "framer-motion";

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
    <motion.div
      key={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            delay: index * 0.1,
            ease: [0.25, 0.4, 0.25, 1],
          },
        },
      }}
    >
      <Card 
        className="p-6 md:p-8 hover:shadow-elegant transition-all duration-300 border-white/10 bg-[#0a0a0a]/90 backdrop-blur-sm hover:-translate-y-1 overflow-hidden group"
      >
        <div className="flex flex-col md:flex-row gap-6">
          {/* Image */}
          {exp.image && (
            <div className="flex-shrink-0">
              <img 
                src={exp.image} 
                alt={exp.company}
                className="w-full md:w-48 h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}

          {/* Content */}
          <div className="flex-1 space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all duration-300">
                  <exp.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">{exp.company}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-white/80 mb-2">
                      <span className="font-semibold text-indigo-300">{exp.role}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="text-sm">{exp.period}</span>
                    </div>
                    <p className="text-sm text-white/90 italic">
                      {exp.description}
                    </p>
              </div>
            </div>

            {/* Achievements */}
            <ul className="space-y-2">
                  {exp.achievements.map((achievement: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-white">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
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
                      className="border-white/30 text-white hover:bg-white/10 hover:border-indigo-400/50 hover:text-indigo-300 transition-all duration-300"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  return (
        <section className="py-20 md:py-32 bg-[#030303] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.03] via-transparent to-cyan-500/[0.03] blur-3xl" />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.8,
                  ease: "easeOut",
                },
              },
            }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-amber-200 to-cyan-200 bg-clip-text text-transparent">
              Experience
            </h2>
                <p className="text-lg text-white/90 max-w-2xl mx-auto">
                  Driving impact through strategic product development and data-driven execution
                </p>
          </motion.div>

          <Tabs defaultValue="entrepreneurial" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-[#0a0a0a]/80 border-white/10 backdrop-blur-sm">
              <TabsTrigger 
                value="entrepreneurial"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500/20 data-[state=active]:to-violet-500/20 data-[state=active]:text-white data-[state=active]:border-white/20 bg-white/5 text-white/90 hover:text-white hover:bg-indigo-500/15 transition-all duration-300 border border-white/10"
              >
                Entrepreneurial
              </TabsTrigger>
              <TabsTrigger 
                value="internships"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-rose-500/20 data-[state=active]:to-amber-500/20 data-[state=active]:text-white data-[state=active]:border-white/20 bg-white/5 text-white/90 hover:text-white hover:bg-rose-500/15 transition-all duration-300 border border-white/10"
              >
                Internships
              </TabsTrigger>
              <TabsTrigger 
                value="leadership"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-indigo-500/20 data-[state=active]:text-white data-[state=active]:border-white/20 bg-white/5 text-white/90 hover:text-white hover:bg-cyan-500/15 transition-all duration-300 border border-white/10"
              >
                Leadership
              </TabsTrigger>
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

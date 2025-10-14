import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Code, TrendingUp, Users, Database, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Product Management",
      icon: Rocket,
      color: "from-indigo-500/20 to-violet-500/20",
      glowColor: "shadow-indigo-glow",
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
      color: "from-rose-500/20 to-amber-500/20",
      glowColor: "shadow-rose-glow",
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
      color: "from-violet-500/20 to-cyan-500/20",
      glowColor: "shadow-violet-glow",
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
      color: "from-cyan-500/20 to-indigo-500/20",
      glowColor: "shadow-cyan-500/25",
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
      color: "from-amber-500/20 to-rose-500/20",
      glowColor: "shadow-amber-500/25",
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
      color: "from-rose-500/20 to-violet-500/20",
      glowColor: "shadow-rose-glow",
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

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: i * 0.1,
        ease: "easeOut",
      },
    }),
  };

  return (
        <section id="skills" className="py-16 sm:py-20 md:py-32 bg-[#030303] relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.03] via-transparent to-indigo-500/[0.03] blur-3xl" />

          <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <motion.div
                className="text-center mb-12 sm:mb-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                custom={0}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-cyan-200 to-indigo-200 bg-clip-text text-transparent">
                  Skills & Expertise
                </h2>
                <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto px-4">
                  A comprehensive toolkit spanning product, technology, and business strategy
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                custom={index + 1}
              >
                    <Card 
                      className={`p-4 sm:p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-gray-200 bg-gradient-to-br ${category.color} backdrop-blur-sm hover:${category.glowColor} group`}
                    >
                      <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                        <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all duration-300 flex-shrink-0">
                          <category.icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        </div>
                        <h3 className="font-bold text-base sm:text-lg text-gray-900">{category.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {category.skills.map((skill, i) => (
                          <Badge 
                            key={i}
                            variant="outline"
                            className="text-xs border-gray-400 text-gray-800 hover:bg-gray-900/10 hover:border-indigo-500 hover:text-indigo-600 transition-all duration-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

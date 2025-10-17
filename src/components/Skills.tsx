import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Code, 
  TrendingUp, 
  Users, 
  Database, 
  Rocket, 
  Zap,
  BarChart3
} from "lucide-react";
import { motion } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Product Management",
      icon: Rocket,
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      skills: [
        { name: "Product Strategy", level: "Expert" },
        { name: "Roadmap Planning", level: "Advanced" },
        { name: "User Research", level: "Advanced" },
        { name: "A/B Testing", level: "Advanced" },
        { name: "PRD Writing", level: "Expert" },
        { name: "Wireframing", level: "Intermediate" },
        { name: "GTM Strategy", level: "Advanced" },
        { name: "Metrics & Analytics", level: "Advanced" }
      ]
    },
    {
      title: "Technical Skills",
      icon: Code,
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
      skills: [
        { name: "Python", level: "Advanced" },
        { name: "SQL", level: "Advanced" },
        { name: "React/Next.js", level: "Intermediate" },
        { name: "Machine Learning", level: "Advanced" },
        { name: "API Design", level: "Advanced" },
        { name: "System Architecture", level: "Intermediate" },
        { name: "IoT Solutions", level: "Intermediate" },
        { name: "AI/ML Integration", level: "Advanced" }
      ]
    },
    {
      title: "Growth & Strategy",
      icon: TrendingUp,
      color: "from-purple-500 to-violet-600",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
      skills: [
        { name: "Growth Hacking", level: "Advanced" },
        { name: "Conversion Optimization", level: "Advanced" },
        { name: "Pricing Strategy", level: "Advanced" },
        { name: "Market Research", level: "Advanced" },
        { name: "Competitive Analysis", level: "Expert" },
        { name: "Business Development", level: "Intermediate" },
        { name: "Partnership Strategy", level: "Intermediate" },
        { name: "Revenue Optimization", level: "Advanced" }
      ]
    },
    {
      title: "Leadership & Collaboration",
      icon: Users,
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
      skills: [
        { name: "Cross-functional Leadership", level: "Advanced" },
        { name: "Stakeholder Management", level: "Expert" },
        { name: "Team Collaboration", level: "Advanced" },
        { name: "Agile/Scrum", level: "Advanced" },
        { name: "Design Thinking", level: "Advanced" },
        { name: "Workshop Facilitation", level: "Intermediate" },
        { name: "Client Communication", level: "Advanced" },
        { name: "Mentoring", level: "Advanced" }
      ]
    },
    {
      title: "Data & Analytics",
      icon: Database,
      color: "from-cyan-500 to-blue-600",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30",
      skills: [
        { name: "Data Modeling", level: "Advanced" },
        { name: "Statistical Analysis", level: "Advanced" },
        { name: "Predictive Analytics", level: "Intermediate" },
        { name: "Dashboard Design", level: "Advanced" },
        { name: "Experimentation", level: "Advanced" },
        { name: "KPI Definition", level: "Expert" },
        { name: "Funnel Analysis", level: "Advanced" },
        { name: "Cohort Analysis", level: "Intermediate" }
      ]
    },
    {
      title: "AI & Innovation",
      icon: Brain,
      color: "from-pink-500 to-rose-600",
      bgColor: "bg-pink-500/10",
      borderColor: "border-pink-500/30",
      skills: [
        { name: "LLM Integration", level: "Advanced" },
        { name: "Voice AI", level: "Intermediate" },
        { name: "Recommendation Systems", level: "Advanced" },
        { name: "NLP Applications", level: "Intermediate" },
        { name: "Prototype Development", level: "Advanced" },
        { name: "MVP Design", level: "Advanced" },
        { name: "Innovation Strategy", level: "Advanced" },
        { name: "Emerging Tech", level: "Intermediate" }
      ]
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "bg-green-500 text-white";
      case "Advanced":
        return "bg-blue-500 text-white";
      case "Intermediate":
        return "bg-yellow-500 text-black";
      case "Beginner":
        return "bg-gray-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    }),
  };

  return (
    <section className="py-16 sm:py-20 md:py-32 bg-[#030303] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.02] via-transparent to-purple-500/[0.02] blur-3xl" />

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={0}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <p className="text-lg text-white/80 max-w-3xl mx-auto">
              Comprehensive skill set across product management, technology, and business strategy
            </p>
          </motion.div>

          {/* Proficiency Legend */}
          <motion.div
            className="mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={1}
          >
            <div className="bg-black/80 backdrop-blur-sm rounded-2xl border border-gray-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4 text-center">Proficiency Levels</h3>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                  <span className="text-sm font-bold text-white">Expert</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-bold text-white">Advanced</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                  <span className="text-sm font-bold text-white">Intermediate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-gray-500"></div>
                  <span className="text-sm font-bold text-white">Beginner</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                custom={index + 2}
              >
                <Card className={`p-6 border ${category.borderColor} bg-black/80 backdrop-blur-sm hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1`}>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color}`}>
                      <category.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{category.title}</h3>
                      <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-1"></div>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="flex items-center justify-between p-3 bg-gray-900/90 rounded-lg border border-gray-700 hover:bg-gray-800/90 transition-colors duration-200">
                        <span className="text-sm font-bold text-white">{skill.name}</span>
                        <Badge className={`text-xs font-bold ${getLevelColor(skill.level)}`}>
                          {skill.level}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Summary Stats */}
          <motion.div
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={skillCategories.length + 2}
          >
            <div className="text-center p-4 bg-black/80 backdrop-blur-sm rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-green-400">12</div>
              <div className="text-sm font-bold text-white">Expert Skills</div>
            </div>
            <div className="text-center p-4 bg-black/80 backdrop-blur-sm rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-blue-400">28</div>
              <div className="text-sm font-bold text-white">Advanced Skills</div>
            </div>
            <div className="text-center p-4 bg-black/80 backdrop-blur-sm rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-yellow-400">8</div>
              <div className="text-sm font-bold text-white">Intermediate Skills</div>
            </div>
            <div className="text-center p-4 bg-black/80 backdrop-blur-sm rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-purple-400">6</div>
              <div className="text-sm font-bold text-white">Skill Categories</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
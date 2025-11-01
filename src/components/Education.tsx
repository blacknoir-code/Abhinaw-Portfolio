import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Trophy, Calendar, MapPin, Star, BookOpen, Target } from "lucide-react";
import { motion } from "framer-motion";

const Education = () => {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: i * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    }),
  };

  const achievements = [
    {
      title: "Campus Winner - Tata Elxsi TELIPORT",
      organization: "Tata Elxsi",
      year: "2024 • Received PPO",
      description: "Top 10 nationwide among 7,000+ teams",
      details: {
        objective: "Secured Top 10 nationwide rank among 7,000+ teams, leading a 4-member team to develop an solution addressing critical navigation system challenges",
        achievements: [
          "Developed a software solution to tackle multipath interference in navigation systems, boosting signal accuracy by up to 30% in real-world scenarios",
          "Proposed a robust and scalable toolkit of detection and error-correction algorithms, reducing signal interference across multiple navigation applications"
        ]
      },
      type: "Competition",
      level: "National",
      icon: Trophy,
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30"
    },
    {
      title: "Gold Winner - Open IIT Case Study",
      organization: "IIT Kharagpur",
      year: "2023",
      description: "Case Study Competition Winner",
      details: {
        objective: "Built a B2C artisanal marketplace with scalable revenue, connecting artists to buyers and expanding market reach through user-focused features",
        achievements: [
          "Designed an e-commerce marketplace connecting 1,000+ artists with buyers, improving market access by 30% & ensuring fair compensation for artists",
          "Developed a scalable revenue model with 4 streams, projected to increase artist income by 20% while ensuring financial sustainability of the platform",
          "Built a comprehensive admin platform with 6 tools, enhancing artist efficiency by 25% and simplifying daily operations through streamlined features",
          "Conducted market research with 150+ artists and 250+ consumers, identifying pain points and driving the creation of tailored, user-centric features"
        ]
      },
      type: "Case Study",
      level: "Institute",
      icon: Award,
      color: "from-amber-500 to-yellow-500",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/30"
    }
  ];

  const education = [
    {
      institution: "Indian Institute of Technology, Kharagpur",
      degree: "Dual Degree (BS-MS)",
      duration: "2021 - 2026",
      specialization: ["B.S. Mathematics and Computing", "M.S. Statistics and Data Science"],
      cgpa: "6.72 / 10",
      location: "Kharagpur, West Bengal",
      icon: GraduationCap,
      color: "from-indigo-500 to-violet-500",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-500/30"
    },
    {
      institution: "Jawahar Navodaya Vidyalaya, Munger",
      degree: "CBSE Class XII",
      duration: "2018 - 2020",
      specialization: ["Science Stream | Additional: Computer Science (C++ & Python)"],
      cgpa: "92.8%",
      location: "Munger, Bihar",
      icon: BookOpen,
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30"
    },
    {
      institution: "Jawahar Navodaya Vidyalaya, Munger",
      degree: "CBSE Class X",
      duration: "2018",
      specialization: ["General Studies"],
      cgpa: "82.8%",
      location: "Munger, Bihar",
      icon: BookOpen,
      color: "from-violet-500 to-purple-500",
      bgColor: "bg-violet-500/10",
      borderColor: "border-violet-500/30"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#030303] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.03] via-transparent to-amber-500/[0.03] blur-3xl" />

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
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-violet-200 to-amber-200 bg-clip-text text-transparent">
              Education & Achievements
            </h2>
            <p className="text-lg text-white/90 max-w-3xl mx-auto">
              Strong academic foundation and competitive achievements that shaped my problem-solving approach
            </p>
          </motion.div>

          {/* Achievements Section */}
          <motion.div
            className="mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={1}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-200 bg-clip-text text-transparent">
                🏆 Key Achievements
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-orange-400 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  custom={index + 2}
                >
                  <Card className={`p-5 border ${achievement.borderColor} ${achievement.bgColor} backdrop-blur-sm hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300 hover:-translate-y-2 group h-full`}>
                    <div className="flex items-start gap-3 mb-4">
                      <div className={`p-2.5 rounded-lg bg-gradient-to-r ${achievement.color} group-hover:shadow-lg group-hover:shadow-amber-500/25 transition-all duration-300 flex-shrink-0`}>
                        <achievement.icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors leading-tight">
                            {achievement.title}
                          </h4>
                          <Badge className={`text-xs font-medium bg-gradient-to-r ${achievement.color} text-white px-2 py-0.5`}>
                            {achievement.level}
                          </Badge>
                        </div>
                        <p className="text-amber-300 font-semibold text-sm mb-1">
                          {achievement.organization} • {achievement.year}
                        </p>
                        <p className="text-white/90 text-sm mb-3">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-black/30 to-black/20 rounded-lg p-4 border border-white/10 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20">
                          <Target className="h-3.5 w-3.5 text-amber-400" />
                        </div>
                        <span className="text-xs font-semibold text-amber-300">Key Impact</span>
                      </div>
                      
                      {/* Objective */}
                      <div className="mb-3">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="p-1 rounded-lg bg-gradient-to-r from-blue-500/20 to-indigo-500/20">
                            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400"></div>
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-blue-300 mb-1">Objective</p>
                            <p className="text-white/85 text-xs leading-relaxed">
                              {achievement.details.objective}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-amber-300 mb-1">Key Achievements:</p>
                        {achievement.details.achievements.map((detail, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 mt-1 flex-shrink-0"></div>
                            <p className="text-white/85 text-xs leading-relaxed">
                              {detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={achievements.length + 2}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-indigo-300 via-blue-200 to-violet-200 bg-clip-text text-transparent">
                🎓 Academic Journey
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-indigo-400 to-violet-400 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariants}
                  custom={achievements.length + 3 + index}
                >
                  <Card className={`p-6 border ${edu.borderColor} ${edu.bgColor} backdrop-blur-sm hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1 group`}>
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${edu.color} group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all duration-300 flex-shrink-0`}>
                        <edu.icon className="h-6 w-6 text-white" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                          <div className="min-w-0 flex-1">
                            <h4 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors mb-1">
                              {edu.institution}
                            </h4>
                            <p className="text-indigo-300 font-semibold text-sm mb-2">
                              {edu.degree}
                            </p>
                          </div>
                          <div className="flex flex-col sm:items-end gap-1">
                            <div className="text-2xl font-bold text-indigo-400">
                              {edu.cgpa}
                            </div>
                            <div className="text-xs text-white/70">
                              CGPA/Percentage
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-indigo-400" />
                            <span className="text-white/90 text-sm">{edu.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-indigo-400" />
                            <span className="text-white/90 text-sm">{edu.location}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-indigo-400" />
                            <span className="text-sm font-semibold text-indigo-300">Specialization</span>
                          </div>
                          <div className="space-y-1">
                            {edu.specialization.map((spec, specIndex) => (
                              <div key={specIndex} className="bg-black/20 rounded-lg px-3 py-2 border border-white/10">
                                <span className="text-white/80 text-sm">{spec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          
        </div>
      </div>
    </section>
  );
};

export default Education;
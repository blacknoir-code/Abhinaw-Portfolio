import { Card } from "@/components/ui/card";
import { GraduationCap, Award, Trophy } from "lucide-react";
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
        ease: "easeOut",
      },
    }),
  };

  return (
    <section id="education" className="py-20 md:py-32 bg-[#030303] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.03] via-transparent to-amber-500/[0.03] blur-3xl" />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={0}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-violet-200 to-amber-200 bg-clip-text text-transparent">
              Education & Achievements
            </h2>
                <p className="text-lg text-white/90 max-w-2xl mx-auto">
                  Strong academic foundation in Mathematics, Computing, and Statistics
                </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={1}
            >
              <Card className="p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-indigo-200 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 backdrop-blur-sm hover:shadow-indigo-glow group">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all duration-300">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      IIT Kharagpur
                    </h3>
                    <p className="text-indigo-600 font-semibold mb-1">
                      Dual Degree (BS-MS) • 5 Years
                    </p>
                    <p className="text-gray-800 mb-2">
                      B.S.(Hons.) in Mathematics and Computing
                    </p>
                    <p className="text-gray-800 mb-3">
                      M.S. in Statistics and Data Science
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-700">CGPA:</span>
                      <span className="font-semibold text-gray-900">6.72 / 10</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-2">
                      Expected Graduation: 2025
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Competitions Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={2}
            >
              <Card className="p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-rose-200 bg-gradient-to-br from-rose-500/10 to-amber-500/10 backdrop-blur-sm hover:shadow-rose-glow group">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 group-hover:shadow-lg group-hover:shadow-rose-500/25 transition-all duration-300">
                    <Trophy className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Competition Wins
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Award className="h-5 w-5 text-amber-600 flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-gray-900">
                            Campus Winner - Tata Elxsi TELIPORT
                          </p>
                              <p className="text-sm text-gray-700 mb-2">
                                Top 10 nationwide among 7,000+ teams
                              </p>
                              <p className="text-sm text-gray-800">
                                Developed solution for navigation system multipath interference,
                                boosting signal accuracy by 30%
                              </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Award className="h-5 w-5 text-amber-600 flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-gray-900">
                            Gold Winner - Open IIT Case Study
                          </p>
                              <p className="text-sm text-gray-700 mb-2">
                                IIT Kharagpur
                              </p>
                              <p className="text-sm text-gray-800">
                                Designed B2C artisanal marketplace with scalable revenue model
                              </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Previous Education */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={3}
            >
              <Card className="p-6 border-cyan-200 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 backdrop-blur-sm hover:shadow-cyan-500/25 transition-all duration-300 group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">CBSE Class XII</p>
                    <p className="text-sm text-gray-700">Jawahar Navodaya Vidyalaya</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-cyan-600">92.8%</p>
                        <p className="text-xs text-gray-700">2020</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              custom={4}
            >
              <Card className="p-6 border-violet-200 bg-gradient-to-br from-violet-500/10 to-rose-500/10 backdrop-blur-sm hover:shadow-violet-500/25 transition-all duration-300 group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">CBSE Class X</p>
                    <p className="text-sm text-gray-700">Jawahar Navodaya Vidyalaya</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-violet-600">82.8%</p>
                        <p className="text-xs text-gray-700">2018</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

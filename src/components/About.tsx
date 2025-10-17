import { Card } from "@/components/ui/card";
import { Briefcase, GraduationCap, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      value: "IIT KGP",
      label: "BS-MS Dual Degree",
      description: "MnC + Statistics & Data Science",
      color: "from-amber-500/20 to-amber-600/20",
      glowColor: "shadow-amber-500/25"
    },
    {
      icon: Briefcase,
      value: "4+",
      label: "Product Roles",
      description: "Across startups & enterprises",
      color: "from-indigo-500/20 to-indigo-600/20",
      glowColor: "shadow-indigo-glow"
    },
    {
      icon: Users,
      value: "6K+",
      label: "Users Impacted",
      description: "Through product launches",
      color: "from-rose-500/20 to-rose-600/20",
      glowColor: "shadow-rose-glow"
    },
    {
      icon: TrendingUp,
      value: "43%",
      label: "Peak Conversion",
      description: "Achieved in Internship's Project",
      color: "from-violet-500/20 to-violet-600/20",
      glowColor: "shadow-violet-glow"
    }
    
  ];

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
    },
  };

  return (
        <section className="py-16 sm:py-20 md:py-32 bg-[#030303] relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.03] via-transparent to-rose-500/[0.03] blur-3xl" />

          <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <motion.div 
                className="text-center mb-12 sm:mb-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-indigo-200 to-rose-200 bg-clip-text text-transparent">
                  About Me
                </h2>
                <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto px-4">
                I translate human needs into products that speak for themselves. I don’t just build products - I build purpose.
                </p>
              </motion.div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.8, ease: "easeOut", delay: (index + 1) * 0.1 }}
              >
                <Card 
                  className={`p-4 sm:p-6 text-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-white/10 bg-gradient-to-br ${item.color} backdrop-blur-sm hover:${item.glowColor} group`}
                >
                  <div className="inline-flex p-2 sm:p-3 rounded-full bg-gray-900/10 group-hover:bg-gray-900/20 transition-all duration-300 mb-3 sm:mb-4">
                    <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-gray-900 group-hover:text-gray-800" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                    {item.value}
                  </div>
                  <div className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">
                    {item.label}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-800">
                    {item.description}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

              {/* About Text */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
              >
                <Card className="p-6 sm:p-8 md:p-12 shadow-elegant border-white/10 bg-[#0a0a0a]/90 backdrop-blur-sm">
                  <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
                    <p className="text-base sm:text-lg text-white leading-relaxed mb-4 sm:mb-6">
                      I'm an <span className="font-semibold text-indigo-300">Aspiring Product Manager</span> passionate about building products that solve real problems and create meaningful impact. I thrive at the intersection of technology, strategy, and user experience, turning ideas into structured execution.
                      Currently, I'm co-founding{" "}
                      <span className="font-semibold text-rose-300">Nexorea</span>, an AI-powered mental wellness diary targeting India's 
                      rapidly growing health market.
                    </p>
                    <p className="text-base sm:text-lg text-white leading-relaxed mb-4 sm:mb-6">
                      My approach blends <span className="font-semibold text-indigo-300">data-driven insights</span>,{" "}
                      <span className="font-semibold text-violet-300">user research</span>, and{" "}
                      <span className="font-semibold text-amber-300">strategic execution</span>. I have hands-on experience in <span className="font-semibold text-amber-300">product roadmapping, go-to-market strategies, and cross-functional collaboration,</span> with a focus on scaling products, optimizing workflows, and driving business growth. I love working with teams, brainstorming ideas, and bringing them to life through a mix of strategy, data, and creativity.
                    </p>
                    <p className="text-base sm:text-lg text-white leading-relaxed">
                      With a foundation in <span className="font-semibold text-rose-300">Mathematics and Computing</span> & <span className="font-semibold text-rose-300">Statistics and Data Science</span> from 
                      <span className="font-semibold text-violet-300"> IIT Kharagpur</span>, I’ve built strong Data Science skills that help me bridge the gap between technical possibilities and business impact, turning insights into scalable product solutions. I’m a maker at heart and I love to build, learn, and lead, whether it’s crafting something new or perfecting an existing idea.
                    </p>
                  </div>
                </Card>
              </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

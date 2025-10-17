import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ExternalLink, Download } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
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

  return (
        <section className="py-20 md:py-32 bg-[#030303] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.03] via-transparent to-indigo-500/[0.03] blur-3xl" />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={0}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-violet-200 to-indigo-200 bg-clip-text text-transparent">
              Let's Connect
            </h2>
                <p className="text-lg text-white/90 max-w-2xl mx-auto">
                  Open to exciting product opportunities, collaborations, and conversations about building impactful solutions
                </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={1}
          >
            <Card className="p-8 md:p-12 shadow-elegant border-white/10 bg-[#0a0a0a]/90 backdrop-blur-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Email */}
                <a
                  href="mailto:abhinaw12anand@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/20 hover:border-indigo-400/50 hover:bg-indigo-500/10 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all duration-300">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                        <p className="text-sm text-white/80 mb-1">Email</p>
                    <p className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      abhinaw12anand@gmail.com
                    </p>
                  </div>
                  <ExternalLink className="h-5 w-5 text-white/60 group-hover:text-indigo-300 transition-colors" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/abhinaw-anand"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/20 hover:border-rose-400/50 hover:bg-rose-500/10 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-gradient-to-r from-rose-500 to-amber-500 group-hover:shadow-lg group-hover:shadow-rose-500/25 transition-all duration-300">
                    <Linkedin className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                        <p className="text-sm text-white/80 mb-1">LinkedIn</p>
                    <p className="font-semibold text-white group-hover:text-rose-300 transition-colors">
                      Abhinaw Anand
                    </p>
                  </div>
                  <ExternalLink className="h-5 w-5 text-white/60 group-hover:text-rose-300 transition-colors" />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/abhinaw-anand"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/20 hover:border-violet-400/50 hover:bg-violet-500/10 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-500 group-hover:shadow-lg group-hover:shadow-violet-500/25 transition-all duration-300">
                    <Github className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                        <p className="text-sm text-white/80 mb-1">GitHub</p>
                    <p className="font-semibold text-white group-hover:text-violet-300 transition-colors">
                      @abhinaw-anand
                    </p>
                  </div>
                  <ExternalLink className="h-5 w-5 text-white/60 group-hover:text-violet-300 transition-colors" />
                </a>

                {/* Nexorea */}
                <a
                  href="https://nexorea.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/20 hover:border-amber-400/50 hover:bg-amber-500/10 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-gradient-to-r from-amber-500 to-rose-500 group-hover:shadow-lg group-hover:shadow-amber-500/25 transition-all duration-300">
                    <ExternalLink className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                        <p className="text-sm text-white/80 mb-1">Current Venture</p>
                    <p className="font-semibold text-white group-hover:text-amber-300 transition-colors">
                      Nexorea.com
                    </p>
                  </div>
                  <ExternalLink className="h-5 w-5 text-white/60 group-hover:text-amber-300 transition-colors" />
                </a>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 border-t border-white/20">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-indigo-500/20 to-rose-500/20 hover:from-indigo-500/30 hover:to-rose-500/30 border border-indigo-500/30 text-white hover:text-white transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-indigo-500/25 group"
                  onClick={() => window.location.href = 'mailto:abhinaw12anand@gmail.com'}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Send a Message
                  <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/5 hover:bg-rose-500/20 text-white hover:text-white backdrop-blur-sm hover:border-rose-500/50 transition-all duration-300"
                  asChild
                >
                  <a href="/Abhinaw_Anand_Resume.pdf" download>
                    <Download className="mr-2 h-5 w-5" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Additional Info */}
          <motion.div 
            className="text-center mt-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            custom={2}
          >
                <p className="text-sm text-white/80">
                  Based in India • Open to remote and hybrid opportunities • Available for freelance projects
                </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

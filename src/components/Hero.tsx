import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail, Circle } from "lucide-react";
import { motion } from "framer-motion";

// ElegantShape component from the geometric hero
function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-white/[0.08]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={`absolute ${className}`}
        >
            <motion.div
                animate={{
                    y: [0, 15, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
                style={{
                    width,
                    height,
                }}
                className="relative"
            >
                <div
                    className={`absolute inset-0 rounded-full bg-gradient-to-r to-transparent ${gradient} backdrop-blur-[2px] border-2 border-white/[0.15] shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] after:absolute after:inset-0 after:rounded-full after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]`}
                />
            </motion.div>
        </motion.div>
    );
}

const Hero = () => {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.5 + i * 0.2,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  };

  return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-rose-500/[0.05] blur-3xl" />

          {/* Geometric shapes - responsive sizing */}
          <div className="absolute inset-0 overflow-hidden">
            <ElegantShape
              delay={0.3}
              width={400}
              height={100}
              rotate={12}
              gradient="from-indigo-500/[0.15]"
              className="left-[-15%] sm:left-[-10%] md:left-[-5%] top-[10%] sm:top-[15%] md:top-[20%]"
            />

            <ElegantShape
              delay={0.5}
              width={350}
              height={90}
              rotate={-15}
              gradient="from-rose-500/[0.15]"
              className="right-[-10%] sm:right-[-5%] md:right-[0%] top-[65%] sm:top-[70%] md:top-[75%]"
            />

            <ElegantShape
              delay={0.4}
              width={250}
              height={60}
              rotate={-8}
              gradient="from-violet-500/[0.15]"
              className="left-[2%] sm:left-[5%] md:left-[10%] bottom-[3%] sm:bottom-[5%] md:bottom-[10%]"
            />

            <ElegantShape
              delay={0.6}
              width={150}
              height={45}
              rotate={20}
              gradient="from-amber-500/[0.15]"
              className="right-[10%] sm:right-[15%] md:right-[20%] top-[8%] sm:top-[10%] md:top-[15%]"
            />

            <ElegantShape
              delay={0.7}
              width={120}
              height={30}
              rotate={-25}
              gradient="from-cyan-500/[0.15]"
              className="left-[15%] sm:left-[20%] md:left-[25%] top-[3%] sm:top-[5%] md:top-[10%]"
            />
          </div>

          {/* Main content */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[85vh] py-8 lg:py-0">
                {/* Left side - Content */}
                <div className="order-2 lg:order-1 text-center lg:text-left">
                  {/* Badge */}
                  <motion.div
                    custom={0}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-4 sm:mb-6 md:mb-8"
                  >
                    <Circle className="h-2 w-2 fill-rose-500/80" />
                    <span className="text-xs sm:text-sm text-white/60 tracking-wide">
                      Product Manager & AI Strategist
                    </span>
                  </motion.div>

                  {/* Main title */}
                  <motion.div
                    custom={1}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 tracking-tight leading-tight">
                      <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80">
                        Abhinaw Anand
                      </span>
                      <br />
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                        Transforming Ideas Into Impact
                      </span>
                    </h1>
                  </motion.div>

                  {/* Description */}
                  <motion.div
                    custom={2}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/80 mb-6 sm:mb-8 leading-relaxed font-light tracking-wide max-w-2xl mx-auto lg:mx-0">
                      Transforming ideas into impactful products through data-driven strategy, 
                      AI innovation, and user-centric design
                    </p>
                  </motion.div>

                  {/* Buttons */}
                  <motion.div
                    custom={3}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start items-center mb-6 sm:mb-8"
                  >
                    <Button 
                      size="lg" 
                      className="group w-full sm:w-auto bg-gradient-to-r from-indigo-500/20 to-rose-500/20 hover:from-indigo-500/30 hover:to-rose-500/30 border border-indigo-500/30 text-white hover:text-white transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-indigo-500/25 text-sm sm:text-base"
                      onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      View My Work
                      <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="w-full sm:w-auto border-white/30 hover:bg-white/10 text-white hover:text-white backdrop-blur-sm hover:border-indigo-500/50 transition-all duration-300 text-sm sm:text-base"
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Get In Touch
                    </Button>
                  </motion.div>

                  {/* Social Links */}
                  <motion.div
                    custom={4}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex gap-4 sm:gap-6 justify-center lg:justify-start"
                  >
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 sm:p-3 rounded-full bg-white/5 hover:bg-indigo-500/20 border border-white/20 hover:border-indigo-500/50 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-indigo-500/25"
                    >
                      <Linkedin className="h-4 w-4 sm:h-5 sm:w-5 text-white/70 hover:text-white transition-colors" />
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 sm:p-3 rounded-full bg-white/5 hover:bg-rose-500/20 border border-white/20 hover:border-rose-500/50 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-rose-500/25"
                    >
                      <Github className="h-4 w-4 sm:h-5 sm:w-5 text-white/70 hover:text-white transition-colors" />
                    </a>
                    <a
                      href="mailto:abhinaw@example.com"
                      className="p-2.5 sm:p-3 rounded-full bg-white/5 hover:bg-violet-500/20 border border-white/20 hover:border-violet-500/50 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-violet-500/25"
                    >
                      <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-white/70 hover:text-white transition-colors" />
                    </a>
                  </motion.div>
            </div>

                {/* Right side - Profile Photo */}
                <div className="order-1 lg:order-2 flex justify-center lg:justify-end mb-8 lg:mb-0">
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
                    className="relative"
                  >
                    <div className="relative group">
                      {/* Gradient background glow */}
                      <div className="absolute -inset-2 sm:-inset-3 lg:-inset-4 bg-gradient-to-r from-indigo-500 via-rose-500 to-violet-500 rounded-2xl blur-xl lg:blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                      
                      {/* Main photo card */}
                      <div className="relative">
                        {/* Geometric accent - top left */}
                        <div className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 lg:-top-4 lg:-left-4 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 border-t-2 sm:border-t-3 lg:border-t-4 border-l-2 sm:border-l-3 lg:border-l-4 border-indigo-500/50 rounded-tl-xl lg:rounded-tl-2xl"></div>
                        
                        {/* Geometric accent - bottom right */}
                        <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 lg:-bottom-4 lg:-right-4 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 border-b-2 sm:border-b-3 lg:border-b-4 border-r-2 sm:border-r-3 lg:border-r-4 border-rose-500/50 rounded-br-xl lg:rounded-br-2xl"></div>
                        
                        {/* Photo container with modern frame */}
                        <div className="relative overflow-hidden rounded-xl lg:rounded-2xl border-2 border-white/10 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm p-1.5 sm:p-2">
                          <img 
                            src="/profile.jpg" 
                            alt="Abhinaw Anand" 
                            className="relative w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 lg:w-80 lg:h-96 xl:w-96 xl:h-[28rem] object-cover rounded-lg lg:rounded-xl shadow-2xl"
                          />
                          
                          {/* Gradient overlay on hover */}
                          <div className="absolute inset-1.5 sm:inset-2 rounded-lg lg:rounded-xl bg-gradient-to-t from-indigo-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        
                        {/* Floating badge */}
                        <div className="absolute -bottom-4 sm:-bottom-5 lg:-bottom-6 left-1/2 -translate-x-1/2 px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 bg-gradient-to-r from-indigo-500/90 to-rose-500/90 backdrop-blur-md rounded-full border border-white/20 shadow-xl">
                          <p className="text-white font-semibold text-xs sm:text-sm whitespace-nowrap">Product Manager</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80 pointer-events-none" />

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 z-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
          >
            <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5 sm:p-2 animate-bounce">
              <div className="w-1 h-1.5 sm:h-2 rounded-full bg-white/60 animate-pulse" />
            </div>
          </motion.div>
    </section>
  );
};

export default Hero;

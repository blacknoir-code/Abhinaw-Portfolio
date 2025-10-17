import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Award, Github } from "lucide-react";
import { motion } from "framer-motion";

const Projects = () => {
  const projectCategories = {
    "Product Management": [
      {
        title: "Nexorea - AI Mental Wellness Diary",
        category: "Co-Founder & Product Lead",
        description: "Building India's next-generation mental wellness platform with AI-powered journaling, mood tracking, and voice personas. Successfully validated with 150+ users showing 62% higher engagement likelihood.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop",
        impact: [
          "12-week pre-MVP with 75% target onboarding completion",
          "6,000+ DAU architecture with <200ms latency",
          "5-persona voice AI with 68% user preference"
        ],
        tags: ["AI/ML", "Mobile-First", "Health Tech", "Voice AI"],
        link: "https://nexorea.com/",
        github: "https://github.com/abhinaw/nexorea"
      },
      {
        title: "IoT Security System - Rentfoxxy",
        category: "Product Innovation",
        description: "Co-developed an Intel-powered IoT lock-and-deactivate system that protected INR 35L in annual revenue by reducing laptop asset misuse from 75% to 28% of all rentals.",
        image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=400&h=300&fit=crop",
        impact: [
          "Protected INR 35L annual revenue",
          "Reduced asset misuse by 62%",
          "Enabled 18% procurement cost reduction"
        ],
        tags: ["IoT", "Hardware", "B2B", "Security"],
        link: null,
        github: "https://github.com/abhinaw/rentfoxxy-iot"
      },
      {
        title: "Notifetch - Student Placement Platform",
        category: "Product Launch",
        description: "Led end-to-end product development and launch of a placement communication platform that reached 5,000+ students in just 5 days with 70% DAU in week 1.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop",
        impact: [
          "5,000+ students in 5 days",
          "70% DAU in week 1",
          "Reduced info delays from 1 day to <1 hour"
        ],
        tags: ["EdTech", "Mobile", "Communication", "Growth"],
        link: null,
        github: "https://github.com/abhinaw/notifetch"
      },
      {
        title: "B2C Artisanal Marketplace",
        category: "Case Study Winner",
        description: "Designed a scalable B2C platform connecting artisans with buyers. Won Gold at Open IIT Case Study competition (IIT Kharagpur) for innovative market approach and revenue model.",
        image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=400&h=300&fit=crop",
        impact: [
          "Gold Winner - IIT Kharagpur",
          "Scalable revenue model designed",
          "Artist-buyer marketplace concept"
        ],
        tags: ["E-commerce", "Marketplace", "Business Model", "Competition"],
        link: null,
        github: "https://github.com/abhinaw/artisanal-marketplace",
        award: "Gold Winner"
      }
    ],
    "Data Science": [
      {
        title: "E-Commerce Recommendation Engine",
        category: "AI/ML Project",
        description: "Developed a personalized product recommendation system using collaborative filtering and deep learning. Improved conversion rates through intelligent product suggestions.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        impact: [
          "25% increase in conversion rate",
          "40% boost in average order value",
          "Personalized recommendations for 10K+ users"
        ],
        tags: ["Machine Learning", "Python", "TensorFlow", "E-commerce"],
        link: null,
        github: "https://github.com/abhinaw/recommendation-engine"
      }
    ],
    "Data Analytics": [
      {
        title: "AI-Powered Analytics Dashboard",
        category: "Data Product",
        description: "Built a real-time analytics dashboard with machine learning insights for tracking user behavior patterns and predicting churn. Integrated with multiple data sources for comprehensive analysis.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
        impact: [
          "Real-time data processing pipeline",
          "ML-powered churn prediction model",
          "Reduced analysis time by 70%"
        ],
        tags: ["Data Science", "Machine Learning", "React", "Python"],
        link: null,
        github: "https://github.com/abhinaw/analytics-dashboard"
      },
      {
        title: "Smart Campus Navigation App",
        category: "Mobile Development",
        description: "Created an indoor navigation system for university campus using AR and geolocation. Helped students navigate complex buildings and find classrooms efficiently.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
        impact: [
          "10,000+ downloads in first month",
          "85% user satisfaction rate",
          "Featured in campus tech showcase"
        ],
        tags: ["React Native", "AR", "Mobile", "Geolocation"],
        link: null,
        github: "https://github.com/abhinaw/campus-navigation-app"
      }
    ]
  };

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

  const ProjectCard = ({ project, index }: { project: any; index: number }) => (
    <motion.div
      key={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUpVariants}
      custom={index + 1}
    >
      <Card className="p-0 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-white/10 bg-[#0a0a0a]/90 backdrop-blur-sm group overflow-hidden hover:shadow-rose-glow">
        {project.image && (
          <div className="relative h-40 sm:h-48 overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        <div className="p-4 sm:p-6 md:p-8">
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 sm:mb-2 flex-wrap">
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-rose-300 transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-rose-300 transition-colors"
                    >
                      <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-violet-300 transition-colors"
                    >
                      <Github className="h-3 w-3 sm:h-4 sm:w-4" />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-rose-300 font-medium mb-2 sm:mb-3">
                {project.category}
              </p>
            </div>
            {project.award && (
              <div className="flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 flex-shrink-0 ml-2">
                <Award className="h-3 w-3 sm:h-4 sm:w-4 text-amber-300" />
                <span className="text-xs font-medium text-amber-300">{project.award}</span>
              </div>
            )}
          </div>

          <p className="text-white mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
            {project.description}
          </p>

          <div className="space-y-2 mb-3 sm:mb-4">
            <p className="text-xs sm:text-sm font-semibold text-white">Key Impact:</p>
            <ul className="space-y-1">
              {project.impact.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-white">
                  <span className="inline-block w-1 h-1 rounded-full bg-rose-400 mt-1.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {project.tags.map((tag: string, i: number) => (
              <Badge
                key={i}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 hover:border-rose-400/50 hover:text-rose-300 transition-all duration-300 text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <section className="py-16 sm:py-20 md:py-32 bg-[#030303] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-500/[0.03] via-transparent to-violet-500/[0.03] blur-3xl" />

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
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-rose-200 to-violet-200 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto px-4">
              Showcasing impactful products and solutions across Product Management, Data Science, and Data Analytics
            </p>
          </motion.div>

          <div className="space-y-16 sm:space-y-20">
            {Object.entries(projectCategories).map(([categoryName, projects], categoryIndex) => (
              <motion.div
                key={categoryName}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                custom={categoryIndex}
              >
                <div className="text-center mb-8 sm:mb-12">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-rose-300 via-rose-200 to-violet-200 bg-clip-text text-transparent">
                    {categoryName}
                  </h3>
                  <div className="w-16 h-1 bg-gradient-to-r from-rose-400 to-violet-400 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                  {projects.map((project, projectIndex) => (
                    <ProjectCard
                      key={projectIndex}
                      project={project}
                      index={projectIndex}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
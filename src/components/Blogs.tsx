import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Blogs = () => {
  const blogs = [
    {
      title: "Building Products with AI: Lessons from Nexorea",
      date: "March 2025",
      readTime: "8 min read",
      description: "How we built an AI-powered mental wellness platform from scratch, validated it with 150+ users, and achieved 62% higher engagement through strategic product decisions.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      tags: ["AI/ML", "Product Management", "Startups"],
      link: "/blog/1"
    },
    {
      title: "From 0 to 5000 Users in 5 Days: The Notifetch Story",
      date: "February 2025",
      readTime: "6 min read",
      description: "A deep dive into rapid product launches, user acquisition strategies, and how we achieved 70% DAU in the first week through data-driven iteration.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tags: ["Product Launch", "Growth", "Case Study"],
      link: "/blog/2"
    },
    {
      title: "IoT in B2B: Protecting Revenue Through Smart Hardware",
      date: "January 2025",
      readTime: "7 min read",
      description: "How we leveraged IoT technology to protect INR 35L in revenue and reduce asset misuse by 62% in a competitive rental market.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
      tags: ["IoT", "B2B", "Product Innovation"],
      link: "/blog/3"
    },
    {
      title: "The Product Manager's Guide to User Research",
      date: "December 2024",
      readTime: "10 min read",
      description: "Key frameworks and techniques for conducting effective user interviews, surveys, and usability testing that actually drive product decisions.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      tags: ["User Research", "Product Management", "Framework"],
      link: "/blog/4"
    },
    {
      title: "Designing for Scale: Architecture Decisions at 6K+ DAU",
      date: "November 2024",
      readTime: "9 min read",
      description: "Technical architecture decisions, performance optimizations, and scalability considerations when building products for thousands of daily active users.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
      tags: ["Architecture", "Scalability", "Performance"],
      link: "/blog/5"
    },
    {
      title: "Data-Driven Product Development: A Practical Guide",
      date: "October 2024",
      readTime: "8 min read",
      description: "How to leverage analytics, A/B testing, and user feedback to make informed product decisions and drive measurable business outcomes.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      tags: ["Analytics", "Data Science", "Product Strategy"],
      link: "/blog/6"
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
        <section className="py-16 sm:py-20 md:py-32 bg-[#030303] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.03] via-transparent to-rose-500/[0.03] blur-3xl" />
      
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
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-amber-200 to-rose-200 bg-clip-text text-transparent">
              Blog & Insights
            </h2>
                <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto px-4">
                  Sharing thoughts on product management, technology, and building impactful solutions
                </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogs.map((blog, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                custom={index + 1}
              >
                <Card 
                  className="overflow-hidden hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-white/10 bg-[#0a0a0a]/90 backdrop-blur-sm group hover:shadow-amber-glow"
                >
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <img 
                      src={blog.image} 
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4 sm:p-6">
                    <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-white/80 mb-2 sm:mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{blog.date}</span>
                      </div>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-amber-300 transition-colors line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-white text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-3 leading-relaxed">
                      {blog.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                      {blog.tags.map((tag, i) => (
                        <Badge
                          key={i}
                          variant="outline"
                          className="border-white/30 text-white hover:bg-white/10 hover:border-amber-400/50 hover:text-amber-300 text-xs transition-all duration-300"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Link 
                      to={blog.link}
                      className="inline-flex items-center gap-2 text-amber-300 hover:text-amber-200 transition-colors text-xs sm:text-sm font-medium"
                    >
                      Read More
                      <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4" />
                    </Link>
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

export default Blogs;

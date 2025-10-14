import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Calendar } from "lucide-react";

const Blogs = () => {
  const blogs = [
    {
      title: "Building Products with AI: Lessons from Nexorea",
      date: "March 2025",
      readTime: "8 min read",
      description: "How we built an AI-powered mental wellness platform from scratch, validated it with 150+ users, and achieved 62% higher engagement through strategic product decisions.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      tags: ["AI/ML", "Product Management", "Startups"],
      link: "#"
    },
    {
      title: "From 0 to 5000 Users in 5 Days: The Notifetch Story",
      date: "February 2025",
      readTime: "6 min read",
      description: "A deep dive into rapid product launches, user acquisition strategies, and how we achieved 70% DAU in the first week through data-driven iteration.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tags: ["Product Launch", "Growth", "Case Study"],
      link: "#"
    },
    {
      title: "IoT in B2B: Protecting Revenue Through Smart Hardware",
      date: "January 2025",
      readTime: "7 min read",
      description: "How we leveraged IoT technology to protect INR 35L in revenue and reduce asset misuse by 62% in a competitive rental market.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
      tags: ["IoT", "B2B", "Product Innovation"],
      link: "#"
    },
    {
      title: "The Product Manager's Guide to User Research",
      date: "December 2024",
      readTime: "10 min read",
      description: "Key frameworks and techniques for conducting effective user interviews, surveys, and usability testing that actually drive product decisions.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      tags: ["User Research", "Product Management", "Framework"],
      link: "#"
    },
    {
      title: "Designing for Scale: Architecture Decisions at 6K+ DAU",
      date: "November 2024",
      readTime: "9 min read",
      description: "Technical architecture decisions, performance optimizations, and scalability considerations when building products for thousands of daily active users.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
      tags: ["Architecture", "Scalability", "Performance"],
      link: "#"
    },
    {
      title: "Data-Driven Product Development: A Practical Guide",
      date: "October 2024",
      readTime: "8 min read",
      description: "How to leverage analytics, A/B testing, and user feedback to make informed product decisions and drive measurable business outcomes.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      tags: ["Analytics", "Data Science", "Product Strategy"],
      link: "#"
    }
  ];

  return (
    <section id="blogs" className="py-20 md:py-32 bg-secondary/30">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Blog & Insights</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Sharing thoughts on product management, technology, and building impactful solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <Card 
                key={index}
                className="overflow-hidden hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={blog.image} 
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{blog.date}</span>
                    </div>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-foreground/80 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {blog.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {blog.tags.map((tag, i) => (
                      <Badge 
                        key={i}
                        variant="outline"
                        className="border-primary/30 text-primary hover:bg-primary/10 text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <a 
                    href={blog.link}
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                  >
                    Read More
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blogs;

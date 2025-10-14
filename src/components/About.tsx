import { Card } from "@/components/ui/card";
import { Briefcase, GraduationCap, TrendingUp, Users } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Briefcase,
      value: "4+",
      label: "Product Roles",
      description: "Across startups & enterprises"
    },
    {
      icon: Users,
      value: "6K+",
      label: "Users Impacted",
      description: "Through product launches"
    },
    {
      icon: TrendingUp,
      value: "43%",
      label: "Peak Conversion",
      description: "Achieved at Rentfoxxy"
    },
    {
      icon: GraduationCap,
      value: "IIT KGP",
      label: "BS-MS Dual Degree",
      description: "Math & Computing + Statistics"
    }
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-accent">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A blend of analytical thinking, technical expertise, and strategic product vision
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                className="p-6 text-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex p-3 rounded-full bg-primary/10 mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  {item.value}
                </div>
                <div className="font-semibold text-foreground mb-1">
                  {item.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.description}
                </div>
              </Card>
            ))}
          </div>

          {/* About Text */}
          <Card className="p-8 md:p-12 shadow-card border-border/50 bg-card/80 backdrop-blur-sm">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-foreground leading-relaxed mb-6">
                I'm a <span className="font-semibold text-primary">Product Manager</span> passionate about building 
                AI-driven solutions that solve real user problems. Currently co-founding{" "}
                <span className="font-semibold">Nexorea</span>, an AI mental wellness diary targeting India's 
                high-growth health market.
              </p>
              <p className="text-lg text-foreground leading-relaxed mb-6">
                My approach combines <span className="font-semibold text-primary">rigorous data analysis</span>,{" "}
                <span className="font-semibold text-primary">user research</span>, and{" "}
                <span className="font-semibold text-primary">strategic execution</span>. I've led products 
                from 0-to-1, securing investments, improving conversion rates by up to 43%, and launching 
                to thousands of users with 70%+ DAU retention.
              </p>
              <p className="text-lg text-foreground leading-relaxed">
                With a foundation in <span className="font-semibold">Mathematics, Computing, and Statistics</span> from 
                IIT Kharagpur, I bridge the gap between technical possibilities and business impact, 
                turning insights into scalable product solutions.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;

import { Card } from "@/components/ui/card";
import { GraduationCap, Award, Trophy } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-32 bg-gradient-accent">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Education & Achievements</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Strong academic foundation in Mathematics, Computing, and Statistics
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education Card */}
            <Card className="p-8 hover:shadow-elegant transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm animate-scale-in">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-primary">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    IIT Kharagpur
                  </h3>
                  <p className="text-primary font-semibold mb-1">
                    Dual Degree (BS-MS) • 5 Years
                  </p>
                  <p className="text-foreground/80 mb-2">
                    B.S.(Hons.) in Mathematics and Computing
                  </p>
                  <p className="text-foreground/80 mb-3">
                    M.S. in Statistics and Data Science
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">CGPA:</span>
                    <span className="font-semibold text-foreground">6.72 / 10</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Expected Graduation: 2025
                  </p>
                </div>
              </div>
            </Card>

            {/* Competitions Card */}
            <Card className="p-8 hover:shadow-elegant transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-primary">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Competition Wins
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-foreground">
                          Campus Winner - Tata Elxsi TELIPORT
                        </p>
                        <p className="text-sm text-muted-foreground mb-2">
                          Top 10 nationwide among 7,000+ teams
                        </p>
                        <p className="text-sm text-foreground/80">
                          Developed solution for navigation system multipath interference, 
                          boosting signal accuracy by 30%
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-foreground">
                          Gold Winner - Open IIT Case Study
                        </p>
                        <p className="text-sm text-muted-foreground mb-2">
                          IIT Kharagpur
                        </p>
                        <p className="text-sm text-foreground/80">
                          Designed B2C artisanal marketplace with scalable revenue model
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Previous Education */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 border-border/50 bg-card/30 backdrop-blur-sm animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground mb-1">CBSE Class XII</p>
                  <p className="text-sm text-muted-foreground">Jawahar Navodaya Vidyalaya</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">92.8%</p>
                  <p className="text-xs text-muted-foreground">2020</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-card/30 backdrop-blur-sm animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground mb-1">CBSE Class X</p>
                  <p className="text-sm text-muted-foreground">Jawahar Navodaya Vidyalaya</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">82.8%</p>
                  <p className="text-xs text-muted-foreground">2018</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

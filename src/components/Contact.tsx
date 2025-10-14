import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ExternalLink, Download } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-accent opacity-50" />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Let's Connect</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Open to exciting product opportunities, collaborations, and conversations about building impactful solutions
            </p>
          </div>

          <Card className="p-8 md:p-12 shadow-elegant border-border/50 bg-card/80 backdrop-blur-sm animate-scale-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Email */}
              <a
                href="mailto:abhinaw@example.com"
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-gradient-primary">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    abhinaw@example.com
                  </p>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/abhinaw-anand"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-gradient-primary">
                  <Linkedin className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">LinkedIn</p>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    Abhinaw Anand
                  </p>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/abhinaw-anand"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-gradient-primary">
                  <Github className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">GitHub</p>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    @abhinaw-anand
                  </p>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>

              {/* Nexorea */}
              <a
                href="https://nexorea.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-gradient-primary">
                  <ExternalLink className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Current Venture</p>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    Nexorea.com
                  </p>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 border-t border-border/50">
              <Button 
                size="lg"
                className="bg-gradient-primary hover:shadow-elegant transition-all duration-300 group"
                onClick={() => window.location.href = 'mailto:abhinaw@example.com'}
              >
                <Mail className="mr-2 h-5 w-5" />
                Send a Message
                <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 hover:bg-primary/5"
                asChild
              >
                <a href="/Abhinaw_Anand_Resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
            </div>
          </Card>

          {/* Additional Info */}
          <div className="text-center mt-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <p className="text-sm text-muted-foreground">
              Based in India • Open to remote and hybrid opportunities • Available for freelance projects
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

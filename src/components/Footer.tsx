import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030303]/50 border-t border-white/10 backdrop-blur-sm">
      <div className="container px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About */}
            <div>
              <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-indigo-400 via-white to-rose-400 bg-clip-text text-transparent">
                Abhinaw Anand
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
              I craft products where strategy meets empathy - blending data, design, and execution to solve real problems and scale impact.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                {[
                  { label: "About", href: "#about" },
                  { label: "Experience", href: "#experience" },
                  { label: "Projects", href: "#projects" },
                  { label: "Skills", href: "#skills" },
                  { label: "Contact", href: "#contact" }
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-sm text-white/80 hover:text-indigo-300 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Connect</h3>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com/in/abhinaw-anand1519"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white/5 hover:bg-indigo-500/20 border border-white/20 hover:border-indigo-500/50 transition-all duration-300 group"
                >
                  <Linkedin className="h-5 w-5 text-white/70 group-hover:text-indigo-300 transition-colors" />
                </a>
                <a
                  href="https://github.com/blacknoir-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white/5 hover:bg-indigo-500/20 border border-white/20 hover:border-indigo-500/50 transition-all duration-300 group"
                >
                  <Github className="h-5 w-5 text-white/70 group-hover:text-rose-300 transition-colors" />
                </a>
                <a
                  href="mailto:abhinaw12anand@gmail.com"
                  className="p-3 rounded-lg bg-white/5 hover:bg-indigo-500/20 border border-white/20 hover:border-indigo-500/50 transition-all duration-300 group"
                >
                  <Mail className="h-5 w-5 text-white/70 group-hover:text-violet-300 transition-colors" />
                </a>
                <a
                  href="https://nexorea.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white/5 hover:bg-indigo-500/20 border border-white/20 hover:border-indigo-500/50 transition-all duration-300 group"
                >
                  <ExternalLink className="h-5 w-5 text-white/70 group-hover:text-amber-300 transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/80 text-center md:text-left">
              © {currentYear} Abhinaw Anand. All rights reserved.
            </p>
            <p className="text-sm text-white/80 text-center md:text-right">
              Designed & built with passion for great products
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

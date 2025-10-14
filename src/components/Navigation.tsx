import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Blogs", href: "#blogs" },
    { label: "Contact", href: "#contact" }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#030303]/80 backdrop-blur-lg shadow-lg border-b border-white/10" 
            : "bg-transparent"
        }`}
      >
        <div className="container px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <img 
                src="/favicon.ico" 
                alt="Abhinaw Anand" 
                className="h-8 w-8 md:h-10 md:w-10 rounded-lg"
              />
              <span className="text-xl md:text-2xl font-bold text-white">
                Abhinaw Anand
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-sm font-medium text-white/80 hover:text-indigo-300 transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-400 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
              <Button
                onClick={() => scrollToSection("#contact")}
                className="bg-gradient-to-r from-indigo-500/20 to-rose-500/20 hover:from-indigo-500/30 hover:to-rose-500/30 border border-indigo-500/30 text-white hover:text-white transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-indigo-500/25"
              >
                Let's Talk
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-white/80 hover:text-indigo-300 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div 
            className="absolute inset-0 bg-[#030303]/95 backdrop-blur-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative h-full flex flex-col items-center justify-center gap-8 px-4">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-2xl font-semibold text-white hover:text-indigo-300 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.label}
              </a>
            ))}
            <Button
              onClick={() => {
                scrollToSection("#contact");
                setIsMobileMenuOpen(false);
              }}
              size="lg"
              className="bg-gradient-to-r from-indigo-500/20 to-rose-500/20 hover:from-indigo-500/30 hover:to-rose-500/30 border border-indigo-500/30 text-white hover:text-white transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-indigo-500/25 animate-fade-in"
              style={{ animationDelay: `${navLinks.length * 0.1}s` }}
            >
              Let's Talk
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;

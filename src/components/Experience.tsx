import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Rocket, TrendingUp, Target, Award, Users, ExternalLink, Linkedin, Trophy, GraduationCap, Calendar, UserCheck } from "lucide-react";
import { motion } from "framer-motion";

const Experience = () => {
  const entrepreneurial = [
    {
      company: "Nexorea",
      role: "Co-Founder & Product Architect",
      period: "Apr 2025 - Present",
      icon: Rocket,
      description: "We are Nexorea, We heal you.",
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=400&h=300&fit=crop",
      website: "https://nexorea.com/",
      linkedin: "https://www.linkedin.com/company/nexorea/",
      achievements: [
        "Led pre-MVP in 12 weeks with 48+ user interviews and 7 design sprints",
        "Designed architecture for 6,000+ DAUs with <200ms latency (35% faster)",
        "Built AI-powered mood dashboard validated with 150+ users (62% engagement lift)",
        "Prototyped 5-persona voice-AI validated by 80+ users (68% preference rate)"
      ],
      skills: [
        "Product Strategy",
        "AI/ML",
        "User Research",
        "MVP Development",
        "Product Management",
        "User-Centric Design",
        "Feature Requirement Documentation (FRD)",
        "MVP Scoping",
        "User Flow & Journey Mapping",
        "Database Design (Relational Databases)",
        "PostgreSQL",
        "UI/UX Design",
        "Prototyping",
        "Applied AI",
        "Feature Engineering",
        "Sentiment Analysis",
        "Generative AI"
      ]
    }
  ];

  const internships = [
    {
      company: "Rentfoxxy",
      role: "Founder's Office Intern",
      period: "May 2025 - Jul 2025",
      icon: Building2,
      description: "Built IoT-enabled security and pricing solutions for Rentfoxxy’s B2B laptop rental platform, driving growth, product-market fit, and strategic investment",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop",
      website: "https://rentfoxxy.com/",
      linkedin: "https://www.linkedin.com/company/rentfoxxy/",
      achievements: [
        "Secured INR 4 Cr investment & cut procurement costs by 18% through OEM partnerships in China, enhancing product-market fit with custom laptops",
        "Increased sales conversion by 28% by optimizing the B2B sales funnel, reducing supply chain delays, and shortening lead-to-deal cycle time by 22%",
        "Drove INR 35L annual revenue protection by enabling remote lock and auto-deactivation through an IoT solution with Intel, reducing asset misuse by 45%",
        "Delivered +25% user engagement and +15% retention through dynamic pricing and UI/UX enhancements, boosting feature adoption and reducing churn"
      ],
      skills: ["Growth Strategy", "Foreign Partnership", "B2B Sales", "Partnership Development", "Product-Market Fit", "User Research", "User Surveys", "Cross-functional Leadership"]
    },
    {
      company: "Datsol Solution",
      role: "Product Management Intern",
      period: "May 2024 - Jul 2024",
      icon: Target,
      description: "Worked with founders to drive product ideation, define stakeholder workflows, and launch solutions, aligning features with user needs and growth",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
      website: "https://datsolsolutions.com/",
      linkedin: "https://www.linkedin.com/company/datsolsolutions",
      achievements: [
        "Onboarded 5,000+ students in 5 days with the launch of Notifetch, achieving 70% DAU in week 1 and reducing placement information delays by 40%",
        "Completed 30+ user interviews and 700+ surveys across 4 cohorts, uncovering engagement blockers and driving 25% higher attendance and adoption",
        "Collaborated with engineering and design teams to define product requirements, database logic, and growth plans, boosting engagement and visibility"
      ],
      skills: ["Product Launch", "User Surveys", "Cross-functional Leadership"]
    },
    {
      company: "Inspire Infosol",
      role: "Strategy & Product Management Intern",
      period: "Feb 2024 - Jun 2024",
      icon: TrendingUp,
      description: "Partnered with CPO to drive product innovation, GTM execution, and strategic initiatives, aligning product roadmaps with measurable business growth",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      website: "https://www.inspireinfosol.com/",
      linkedin: "https://www.linkedin.com/company/inspire-infosol-pvt-ltd/",
      achievements: [
        "Delivered 25% cost savings and reduced delays by 15% through pre-launch GTM strategy, improving scheduling efficiency and driving faster adoption",
        "Boosted early customer acquisition by 25% by refining product-market fit through 10+ competitor and customer analyses, defining clear value proposition",
        "Improved cross-functional velocity by 18% by translating user insights into PRDs, wireframes, and roadmaps, ensuring delivery aligned with business KPIs",
        "Increased decision-making accuracy by 25% and accelerated iteration cycles by building pre-MVP prototypes with rule engines and predictive workflows"
      ],
      skills: ["GTM Strategy", "PRDs", "Wireframing", "Product-Market Fit"]
    }
  ];

  const leadership = [
    {
      company: "Nehru Hall of Residence, IIT Kharagpur",
      role: "Second Senate Member",
      period: "Aug'24 - Apr'25",
      icon: Award,
      description: "Apex representative at Nehru Hall and one of 48 Senators in IIT Kharagpur's highest student body, shaping decisions impacting 17,000+ students",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop",
      achievements: [
        "Mobilized INR 16.7 Cr alumni funds to renovate 240 rooms and modernize amenities, boosting student living standards via \"Nehru ka Tempo\" initiative",
        "Led 45 council members across 3 tiers, managing INR 22.5 Lakh fund to optimize strategy & execution, improving resource efficiency and accountability",
        "Achieved 2 of 3 GC wins in a decade in Technology and Socult, boosting team performance, participation, and hall reputation and achieving the best hall record"
      ],
      skills: ["Strategic Planning", "Fund Management", "Strategic Planning", "Team Leadership", "Stakeholder Management"]
    },
    {
      company: "Inter IIT Cultural Meet 6.0, IIT Kharagpur",
      role: "Organising Team Head",
      period: "Oct' 23 - Jan'24",
      icon: Trophy,
      description: "Pioneered the conceptualization and execution of IIT Kharagpur's Inter IIT Cultural Meet, attracting participation of 3900+ students from all 23 IITs",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop",
      achievements: [
        "Secured INR 1.8 Cr through formalization with the Ministry of Culture, GOI, enabling comprehensive event planning and high-quality programming",
        "Led 40+ member cross-functional team, orchestrating accommodation and procurement to ensure seamless logistics and zero operational delays",
        "Drafted the inaugural constitution and engineered a live crowd monitoring portal, establishing operational and safety protocols for future editions"
      ],
      skills: ["Event Management", "Fundraising", "Cross-functional Leadership", "Constitution Drafting", "Logistics Management"]
    },
    {
      company: "Technology Students' Gymkhana, IIT Kharagpur",
      role: "Secretary: Fine Arts and Modelling",
      period: "Apr' 22 - Apr'23",
      icon: GraduationCap,
      description: "Managed large-scale initiatives at IIT, orchestrating 46 events and championships that fostered inclusivity, innovation, and student participation",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop",
      achievements: [
        "Spearheaded 4 General Championship events, 4 Open-IIT events, and a 5-day fresher's induction, streamlining onboarding for 2,000+ students in 2022",
        "Directed end-to-end core logistics for the Gold-winning KGP team at Inter-IIT Cultural Meet 5.0, enhancing efficiency in travel, bookings, and screenings",
        "Orchestrated 46 events, proactively initiating innovative programs and cultivating an inclusive, vibrant environment for 15,000+ students at IIT KGP"
      ],
      skills: ["Event Orchestration", "Student Engagement", "Logistics Management", "Team Coordination", "Program Development"]
    },
    {
      company: "Nehru Hall of Residence, IIT Kharagpur",
      role: "Social and Cultural Coordinator",
      period: "Aug' 23 - April'24",
      icon: Calendar,
      description: "Led cultural teams and initiatives at Nehru Hall of Residence, organizing events and managing resources to foster community engagement and cultural excellence",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop",
      achievements: [
        "Spearheaded various Cultural teams of Nehru Hall of Residence to win the overall Social & Cultural General Championship 23-24 Gold",
        "Led Nehru Hall of Residence's Cultural Contingent to win 6 Golds and 3 Silvers in the Gymkhana So-Cult General Championship 23-24",
        "Organized the first-ever \"Social & Cultural Night\" in Nehru Hall of Residence, attracting an impressive audience of over 400 hall boarders",
        "Managed the Hall of Residence's Social and Cultural budget of over 4 lakh rupees, utilizing it to conduct various events for the boarders"
      ],
      skills: ["Cultural Event Management", "Team Leadership", "Budget Management", "Community Building", "Strategic Planning"]
    },
    {
      company: "Dakshana Alumni Network (DAAN) Council",
      role: "College Representative",
      period: "Oct' 22 - Oct'23",
      icon: UserCheck,
      description: "Represented IIT Kharagpur in the Dakshana Alumni Network Council, coordinating educational initiatives and alumni engagement across Bengal and Arunachal Pradesh",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop",
      achievements: [
        "Demonstrated adeptness in coordinating 120+ exam invigilators, flawlessly executing JDST exams in the Bengal and Arunachal region",
        "Successfully organized INSPIRE sessions in Bengal & Arunachal Pradesh high schools, inspiring students to pursue Medical & engineering",
        "Efficiently managed & meticulously coordinated engaging Dakshana alumni meetings & guest talk sessions, for the students of IIT & others"
      ],
      skills: ["Alumni Coordination", "Event Organization", "Educational Outreach", "Stakeholder Management", "Community Engagement"]
    }
  ];

  const renderExperienceCard = (exp: any, index: number) => (
    <motion.div
      key={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            delay: index * 0.1,
            ease: [0.25, 0.4, 0.25, 1],
          },
        },
      }}
    >
      <Card 
        className="p-6 md:p-8 hover:shadow-elegant transition-all duration-300 border-white/10 bg-[#0a0a0a]/90 backdrop-blur-sm hover:-translate-y-1 overflow-hidden group"
      >
        <div className="flex flex-col md:flex-row gap-6">
          {/* Image */}
          {exp.image && (
            <div className="flex-shrink-0">
              <img 
                src={exp.image} 
                alt={exp.company}
                className="w-full md:w-48 h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}

          {/* Content */}
          <div className="flex-1 space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all duration-300">
                  <exp.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                  <div className="flex items-center gap-3">
                    {exp.website && (
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors duration-300 text-sm font-medium"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Website</span>
                      </a>
                    )}
                    {exp.linkedin && (
                      <a
                        href={exp.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors duration-300 text-sm font-medium"
                      >
                        <Linkedin className="h-4 w-4" />
                        <span>LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-white/80 mb-2">
                      <span className="font-semibold text-indigo-300">{exp.role}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="text-sm">{exp.period}</span>
                    </div>
                    <p className="text-sm text-white/90 italic">
                      {exp.description}
                    </p>
              </div>
            </div>

            {/* Achievements */}
            <ul className="space-y-2">
                  {exp.achievements.map((achievement: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-white">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
                      <span className="text-sm leading-relaxed">{achievement}</span>
                    </li>
                  ))}
            </ul>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {exp.skills.map((skill: string, i: number) => (
                <Badge 
                  key={i} 
                  variant="outline"
                      className="border-white/30 text-white hover:bg-white/10 hover:border-indigo-400/50 hover:text-indigo-300 transition-all duration-300"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  return (
        <section className="py-20 md:py-32 bg-[#030303] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.03] via-transparent to-cyan-500/[0.03] blur-3xl" />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.8,
                  ease: "easeOut",
                },
              },
            }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-amber-200 to-cyan-200 bg-clip-text text-transparent">
              Experience
            </h2>
                <p className="text-lg text-white/90 max-w-2xl mx-auto">
                  Driving impact through strategic product development and data-driven execution
                </p>
          </motion.div>

          <Tabs defaultValue="entrepreneurial" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-[#0a0a0a]/80 border-white/10 backdrop-blur-sm">
              <TabsTrigger 
                value="entrepreneurial"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500/20 data-[state=active]:to-violet-500/20 data-[state=active]:text-white data-[state=active]:border-white/20 bg-white/5 text-white/90 hover:text-white hover:bg-indigo-500/15 transition-all duration-300 border border-white/10"
              >
                Entrepreneurial
              </TabsTrigger>
              <TabsTrigger 
                value="internships"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-rose-500/20 data-[state=active]:to-amber-500/20 data-[state=active]:text-white data-[state=active]:border-white/20 bg-white/5 text-white/90 hover:text-white hover:bg-rose-500/15 transition-all duration-300 border border-white/10"
              >
                Internships
              </TabsTrigger>
              <TabsTrigger 
                value="leadership"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-indigo-500/20 data-[state=active]:text-white data-[state=active]:border-white/20 bg-white/5 text-white/90 hover:text-white hover:bg-cyan-500/15 transition-all duration-300 border border-white/10"
              >
                Leadership
              </TabsTrigger>
            </TabsList>

            <TabsContent value="entrepreneurial" className="space-y-8">
              {entrepreneurial.map((exp, index) => renderExperienceCard(exp, index))}
            </TabsContent>

            <TabsContent value="internships" className="space-y-8">
              {internships.map((exp, index) => renderExperienceCard(exp, index))}
            </TabsContent>

            <TabsContent value="leadership" className="space-y-8">
              {leadership.map((exp, index) => renderExperienceCard(exp, index))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Experience;

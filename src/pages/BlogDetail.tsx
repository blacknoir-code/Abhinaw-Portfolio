import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";

const BlogDetail = () => {
  const { id } = useParams();

  // For now, all blogs will show the same content
  const blogContent = `
***

## From Insight to Impact: The Product Manager's Guide to User Research

Building a product without talking to users is like trying to navigate a maze in the dark. You might eventually find your way out, but you'll likely hit a lot of dead ends first. For a Product Manager, user research isn't just a task to check off a list; it's the compass that guides every decision, turning risky assumptions into confident, user-centric strategies.

This guide will walk you through the essential frameworks and techniques you need to move from guesswork to building products people genuinely need and love.

---

### **Why User Research is Your Superpower**

Before diving into the "how," let's establish the "why." Effective user research allows you to:

* **Mitigate Risk:** Every product decision carries risk. Research helps you validate ideas early, saving countless hours and resources on features nobody wants.
* **Uncover Unmet Needs:** Your users have problems you don't even know about yet. Research uncovers these hidden opportunities and inspires true innovation.
* **Build Empathy:** To build a great product, you must deeply understand the people you're building it for. Research bridges the gap between your team and your users, fostering a culture of empathy.
* **Drive Data-Informed Decisions:** It allows you to back up your roadmap priorities and feature requests with qualitative and quantitative evidence, making stakeholder conversations much easier.

---

### **The PM's Research Toolkit: Key Methods & When to Use Them**

The type of research you conduct depends on the questions you need to answer. Here are the essentials:

#### **1. User Interviews (For Discovery & Empathy) 🤔**
This is a qualitative method focused on having in-depth, one-on-one conversations. It's perfect for exploring a problem space, understanding user motivations, and getting context you can't find in analytics.

* **Best For:** The beginning of a project, understanding "why" users behave a certain way, and developing user personas.
* **Pro-Tip:** Ask open-ended questions. Instead of "Would you use a feature that does X?", try "Tell me about the last time you tried to accomplish Y. How did that go?"

#### **2. Surveys (For Validation & Scale) 📝**
Surveys are a quantitative method used to gather specific information from a large audience. They are excellent for validating hypotheses that emerged from qualitative research.

* **Best For:** Gauging interest in a feature, segmenting your user base, and gathering data on satisfaction (like Net Promoter Score).
* **Pro-Tip:** Keep it short and focused. Avoid leading questions and ensure your options are comprehensive.

#### **3. Usability Testing (For Validation & Iteration) 💻**
This is where you watch a real user try to accomplish a specific task with your prototype or product. It's the single best way to find out if your design is intuitive.

* **Best For:** Testing a new workflow, validating a design before you build it, and identifying friction points in your current product.
* **Pro-Tip:** Encourage users to "think aloud" as they navigate the interface. The goal isn't to see if they *can* complete the task, but to understand *how* they think while trying.

---

### **A Simple Framework for Effective Research**

Feeling overwhelmed? Just follow these four steps.

**Step 1: Define Your Goal & Hypothesis**
What is the single most important thing you need to learn right now? Start with a clear question.
* *Example:* "We believe our users are abandoning the checkout process because they find the shipping form confusing. We need to learn which fields are causing the most friction."

**Step 2: Choose the Right Method**
Based on your goal, select the best tool for the job.
* *Example:* The goal is to identify confusion in a specific workflow. **Usability Testing** is the perfect fit.

**Step 3: Recruit Participants & Conduct the Research**
Find 5-7 people who represent your target user. You don't need a huge sample size for qualitative methods to reveal major patterns. Prepare your questions or tasks and start learning!

**Step 4: Synthesize & Share Your Findings 💡**
Raw notes are not insights. Group your observations, look for recurring themes, and identify actionable takeaways. What did you learn? What should the team do next?
* *Example:* "4 out of 5 users hesitated on the 'Address Line 2' field. We should make it optional and add a clearer example." Share these crisp insights—not a 50-page report—with your team to drive action.

### **Conclusion**

User research is not a one-time event; it's a continuous conversation with the people who matter most—your users. Start small. Talk to one user this week. The insights you gain will be the most valuable resource you have for transforming your ideas into products that create real, lasting impact.
  `;

  const blogData = {
    title: "From Insight to Impact: The Product Manager's Guide to User Research",
    date: "March 2025",
    readTime: "8 min read",
    author: "Abhinaw Anand",
    tags: ["User Research", "Product Management", "Framework"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop"
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#030303]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-[#030303] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.03] via-transparent to-rose-500/[0.03] blur-3xl" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="mb-8"
            >
              <Link 
                to="/blogs" 
                className="inline-flex items-center gap-2 text-amber-300 hover:text-amber-200 transition-colors text-sm font-medium mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Blogs
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ delay: 0.2 }}
              className="text-center mb-8"
            >
              <div className="flex items-center justify-center gap-6 text-sm text-white/80 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{blogData.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{blogData.readTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{blogData.author}</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-amber-200 to-rose-200 bg-clip-text text-transparent leading-tight">
                {blogData.title}
              </h1>

              <div className="flex flex-wrap justify-center gap-2">
                {blogData.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ delay: 0.4 }}
              className="relative h-64 sm:h-80 md:h-96 overflow-hidden rounded-2xl"
            >
              <img
                src={blogData.image}
                alt={blogData.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-12 bg-[#030303]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              transition={{ delay: 0.6 }}
              className="prose prose-lg prose-invert max-w-none"
            >
              <div 
                className="text-white leading-relaxed"
                dangerouslySetInnerHTML={{ 
                  __html: blogContent
                    .replace(/\*\*\*(.*?)\*\*\*/g, '<hr class="my-8 border-white/20" />')
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
                    .replace(/\*(.*?)\*/g, '<em class="text-white/90">$1</em>')
                    .replace(/^### (.*$)/gim, '<h3 class="text-2xl font-bold text-white mt-8 mb-4">$1</h3>')
                    .replace(/^## (.*$)/gim, '<h2 class="text-3xl font-bold text-white mt-12 mb-6">$1</h2>')
                    .replace(/^#### (.*$)/gim, '<h4 class="text-xl font-semibold text-white mt-6 mb-3">$1</h4>')
                    .replace(/^\- (.*$)/gim, '<li class="text-white/90 mb-2">$1</li>')
                    .replace(/^\* (.*$)/gim, '<li class="text-white/90 mb-2">$1</li>')
                    .replace(/\n\n/g, '</p><p class="text-white/90 mb-4">')
                    .replace(/^(?!<[h|l|p])(.*$)/gim, '<p class="text-white/90 mb-4">$1</p>')
                    .replace(/<p class="text-white\/90 mb-4"><\/p>/g, '')
                    .replace(/<p class="text-white\/90 mb-4">(<[^>]+>.*<\/[^>]+>)<\/p>/g, '$1')
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;

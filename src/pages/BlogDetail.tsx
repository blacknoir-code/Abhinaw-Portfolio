import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const BlogDetail = () => {
  const { id } = useParams();

  // Blog content data
  const blogsContent: Record<string, { title: string; date: string; readTime: string; tags: string[]; image: string; content: string }> = {
    "1": {
      title: "The Product Manager's Guide to User Research",
      date: "October 2025",
      readTime: "8 min read",
      tags: ["User Research", "Product Management", "Framework"],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
      content: `
## The Product Manager's Guide to User Research: Stop Guessing, Start Asking

The single most expensive mistake a company can make is to build a product nobody wants. As Product Managers, we are drowning in ideas. Ideas from leadership, from sales, from engineering, and (especially) from our own brains. But an idea is not a strategy. An idea is just a hypothesis.

Our job is to separate the high-potential hypotheses from the costly distractions. And the *only* way to do that is to get out of the building and talk to our users.

User research isn't a "nice to have." It's not a single step in a process you check off. It is the core, continuous function of product management. It is the compass that keeps you from steering the ship straight into the rocks.

I learned this firsthand. When I was at Datsol Solution, we were tasked with solving communication gaps for students during placement season. My initial assumption was that they just needed a prettier interface or a better calendar.

I was wrong.

We didn't write a single line of code. Instead, we **conducted over 30 interviews and surveyed more than 700 students**. We learned their *real* problem wasn't a bad UI; it was information chaos. Critical updates were lost in emails, chat groups, and on physical notice boards. The *delay* and *fragmentation* were the enemy.

Armed with that insight, we built Notifetch. The result? **We hit 5,000+ users in the first five days, and information delays dropped from over a day to under an hour**.

That's the power of user research. It's the difference between building a "calendar app" (my bad idea) and a "centralized notification system" (what users actually needed).

So, here's my guide to how PMs can—and must—lead user research.

---

### Part 1: Why the PM *Must* Be in the Room

Many PMs delegate research. They wait for a UX Researcher to hand them a report. This is a huge mistake.

A report gives you information. Being in the room gives you *empathy*.

As a PM, you are the bridge between the user's problem and the engineer's solution. You have to represent the user in every meeting, every sprint planning, and every roadmap decision. You can't do that if you've only read the highlights.

* You need to hear the **sigh of frustration** when a user can't find a button.

* You need to see the **moment their eyes light up** when they "get" a new feature.

* You need to feel the **awkward pause** when you ask them to pay for something they don't value.

This direct, unfiltered empathy is your greatest tool. At Inspire Infosol, a core part of my role was **translating user insights directly into PRDs, wireframes, and roadmaps**. I couldn't have done that by reading a summary. I had to be the one asking the questions.

---

### Part 2: The PM's Research Toolkit (What to Use and When)

Research isn't one-size-fits-all. Your method depends on your question. Are you *exploring* a new problem, *validating* a solution, or *measuring* an existing one?

#### 1. Exploratory Research (Finding the *Unknowns*)

**Goal:** To understand a user's world, their pain points, and their "unmet needs" *before* you even have an idea for a solution.

* **Your Best Tools:** In-depth interviews, contextual inquiry ("shadowing"), and open-ended surveys.

* **How I've Used This:**

    * **Nexorea:** Before building our AI mental wellness diary, we **conducted 48 in-depth user interviews**. We didn't ask "Would you use an AI diary?" We asked, "Tell me about the last time you felt overwhelmed. What did you do?" This uncovered the *real* problems we needed to solve.

    * **Open IIT Case Study:** To design a B2C artisanal marketplace, we first **talked to 150+ artists and 250+ consumers**. We didn't build a single screen until we deeply understood the pain points of both sides of the market.

#### 2. Validation Research (Testing Your Hypothesis)

**Goal:** To de-risk your solution. You have a hypothesis (a prototype, a wireframe, a feature) and you need to know: "Is this the *right* solution?"

* **Your Best Tools:** Prototype testing, usability tests, design sprints, and fake door tests.

* **How I've Used This:**

    * **Nexorea:** We didn't just build our mood dashboard and creative toolkit and hope for the best. We **validated them in tests with 150+ users**. The feedback from those tests (where 62% showed a higher likelihood of daily engagement) gave us the confidence to build.

    * We also prototyped a 5-persona voice-AI with Google APIs. When we **validated it with 80+ users and 68% preferred the personas**, we knew we had a winning feature that could lift our retention.

#### 3. Quantitative Research (Measuring What Users *Do*)

**Goal:** To understand user behavior at scale. Interviews (qualitative) tell you *why* people do things. Analytics (quantitative) tell you *what* they are actually doing. You need both.

* **Your Best Tools:** A/B Testing, funnel analysis, and analytics tools (like Google Analytics, Amplitude, or Clevertap, all of which are part of my daily toolkit).

* **How I've Used This:**

    * **Notifetch:** Our qualitative interviews told us students were confused. Our quantitative data proved it: **attendance at events was only 52%**. After launch, we used data to confirm our success. We didn't just *feel* like the app was working; we *knew* it was, because attendance jumped to 78% and adoption hit 85%.

---

### Part 3: From Insights to Impact (The "So What?")

User research is useless if it lives in a PowerPoint deck. An "insight" is not the final product. The final product is a *decision*.

Your job as a PM is to be the engine that turns raw research into product impact.

1.  **Find the Insight:** At Inspire Infosol, we conducted **200+ interviews and 10+ competitor studies**. We found that users were dropping off because our value proposition wasn't clear.

2.  **Translate to Action:** I used those insights to refine our Product-Market Fit (PMF) and sharpen our value propositions.

3.  **Drive the Outcome:** This wasn't an academic exercise. This work directly **drove early acquisition from 200 to 250—a 25% lift**.

That is the entire loop. Research > Insight > Action > Outcome. Your stakeholders don't care about how many interviews you did. They care about the *outcome* your insights drove.

---

### Part 4: Mistakes I've Made (So You Don't Have To)

I've made a lot of mistakes. Here are the most common traps to avoid.

1.  **Asking Leading Questions:**

    * **Bad:** "Don't you just love this new design? Isn't it so much better?"

    * **Good:** "Walk me through how you would complete this task in our new design."

    Never put the answer in your question. Your ego wants validation; your product needs the truth.

2.  **Confusing What Users *Say* with What They *Do*:**

    * The most dangerous question is "Would you pay for this?" Everyone will say "yes" to be nice.

    * A better question is "What do you *currently* pay to solve this problem?" Or even better, ask for pre-payment. Their credit card is the only real "yes."

3.  **Outsourcing Empathy:**

    * I'll say it again: **Do not just read the summary report.** You *must* watch the tapes or be in the room. The real insights are in the user's tone of voice, their hesitation, and the things they *don't* say.

4.  **Treating Research as a One-Time Phase:**

    * Your product is never "done," so your research is never "done." We didn't just do research to *launch* Notifetch; we did it to *grow* it. It's a continuous loop.

### Conclusion: Your Roadmap Is Just a Hypothesis

As PMs, we are paid to be right. But we are only right if our users *prove* us right. Your roadmap is just your best-guess hypothesis. User research is the scientific method you use to test it.

It de-risks your decisions, eliminates wasted engineering cycles, and gives you the unshakeable confidence to stand in front of your stakeholders and say, "This is what we need to build next. And here's exactly why I know it will work."

Stop guessing. Start asking.
      `
    },
    "2": {
      title: "Data-Driven Product Development: A Practical Guide",
      date: "October 2025",
      readTime: "8 min read",
      tags: ["Analytics", "Data Science", "Product Strategy"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
      content: `
### Data-Driven Product Development: A Practical Guide

As product managers, we're paid to make decisions. The question is, are those decisions based on a gut feeling, an executive's opinion, or hard evidence?

"Data-driven" is a term that gets thrown around a lot. It often conjures images of complex dashboards, A/B tests, and SQL queries. And yes, it involves all of those things. But at its core, data-driven product development is much simpler. It's the commitment to **using evidence over assumptions** at every single stage of the product lifecycle.

It's the difference between saying "I *think* this is a good idea" and "I *know* this is the right problem to solve."

Here's a practical guide to how I've used data to build better products.

---

### Phase 1: Use Data to Find the *Right* Problem

The most expensive way to build a product is to start with a solution. A data-driven approach starts with a deep, evidence-based understanding of the *problem*.

Before we built Notifetch, we didn't just assume we knew what students needed. We went out and gathered data. This data came in two forms:

1.  **Qualitative Data:** We conducted **30+ interviews and 700+ surveys** across different student cohorts. This wasn't just "talking to users"; it was a structured data-gathering process. It gave us the *why*—the frustration, the confusion, and the specific blockers they faced.

2.  **Quantitative Data:** We established a baseline. We measured the real-world impact of the problem. We found that attendance at placement events was struggling at **52%**, and adoption of existing communication channels was only **60%**.

This combined data set proved the problem was real, urgent, and measurable. It gave us a clear target to aim for and the mandate to build.

---

### Phase 2: Use Data to *De-Risk* Your Solution

Once you have a validated problem, the next temptation is to jump to a final solution. Don't. Your first solution is just a hypothesis, and data is how you test it.

At Nexorea, we were building an AI mental wellness diary. We had several feature ideas, but we didn't send them straight to the engineering backlog. We prototyped and tested them.

* **Hypothesis 1:** An AI-powered mood dashboard and creative toolkit will drive daily use.

    * **Data Test:** We ran tests with **150+ users**.

    * **The Result:** We found **62% showed a higher likelihood of daily engagement**. This data gave us the confidence to build the feature.

* **Hypothesis 2:** A generic voice-AI is good, but personalized personas would be better.

    * **Data Test:** We prototyped a 5-persona voice-AI with Google APIs and validated it with **80+ users**.

    * **The Result:** **68% of users preferred the personas**. This data didn't just validate the idea; it allowed us to set a data-driven KPI for a **25-30% week-1 retention lift**.

This process isn't about being "right" all the time. It's about finding out *fast* when you're wrong, and doing it with a cheap prototype, not an expensive engineering cycle.

---

### Phase 3: Use Data to Measure Your *Impact*

This is the most well-known part of data-driven development: measuring your success after launch. Your job isn't done when the feature ships. It's done when you've *moved the needle* on the metric you targeted in Phase 1.

The data you track must be tied to the core problem.

* **At Notifetch:**

    * **Adoption Metric:** 5,000+ students in 5 days.

    * **Engagement Metric:** 70% DAU in the first week.

    * **Core Problem Metric:** Information delays dropped from 1 day to **under an hour**.

    * **Business Goal Metric:** Attendance **rose from 52% to 78%**, and adoption **grew from 60% to 85%**.

* **At Rentfoxxy:**

    * **Core Problem Metric:** We used an IoT-based system to cut asset misuse from **75% down to 28%**.

    * **Business Goal Metric:** This directly **protected INR 35L in annual revenue**.

    * **Funnel Metric:** We also used data to optimize the B2B funnel, **increasing sales conversion from 30% to 43%**.

---

### The Toolkit is Just the "How"

To do all this, you need the right tools. My day-to-day toolkit includes everything from **SQL, Python (Pandas, Scikit-learn), and MS Excel** for raw analysis, to visualization tools like **Tableau and Power BI**, to product analytics platforms like **Google Analytics, Amplitude, and Clevertap**.

But the tools are just the enablers. The *skill* is knowing which question to ask, what to measure, and how to turn that data into a decision.

Data-driven product development isn't a single dashboard. It's a continuous, disciplined loop:

1.  Use **qualitative and quantitative data** to find a real problem.

2.  Use **prototype testing and validation** to de-risk your solution.

3.  Use **analytics and tracking** to measure your impact.

It's the most reliable way to stop guessing and start building products that actually matter.
      `
    },
    "3": {
      title: "IoT in B2B: Protecting Revenue Through Smart Hardware",
      date: "September 2025",
      readTime: "4 min read",
      tags: ["IoT", "B2B", "Product Innovation"],
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop",
      content: `
### IoT in B2B: Protecting Revenue Through Smart Hardware

When you're in the B2B rental business, your assets *are* your business. But when those assets are high-value equipment, they're also your biggest liability.

During my time in the Founder's Office at Rentfoxxy, we faced this challenge head-on. We were building strategic solutions to help the company grow, and one of the biggest threats to our revenue was asset misuse.

We had a serious problem. A staggering **75% of our rentals were being misused**. This wasn't just a small leak; it was a flood threatening INR 35L in annual revenue.

We knew a simple software fix wouldn't work. We needed a physical deterrent. We needed smart hardware.

This led us to develop one of the most impactful projects I worked on: an IoT-based lock-and-deactivate system. The idea was to build a solution that gave us control over our assets even when they were in the field.

We couldn't do this alone. To build something this robust, we **co-developed the system with Intel**. This partnership was key. It allowed us to leverage world-class technology to build a custom solution for our specific problem.

The results were dramatic. By integrating this new IoT system, we:

* **Cut asset misuse from 75% all the way down to 28%**.
* **Protected INR 35L in annual revenue** that was previously at risk.

This project proved how powerful IoT can be as a tool for revenue protection.

But our work with foreign partners didn't stop there. Building hardware also means managing a complex supply chain. I initiated OEM partnerships in Shenzhen to source our laptops. This move was critical for our growth. It not only **reduced our procurement costs by 18%** but also gave us the flexibility to tailor laptop specs directly to our clients' needs.

My experience showed me that in the B2B world, smart hardware isn't just a feature—it's a shield. And building it right often means forging strategic partnerships, whether it's with tech giants like Intel or specialized OEMs in Shenzhen, to protect your revenue and build a more resilient business.
      `
    },
    "4": {
      title: "Building Products with AI: Lessons from Nexorea",
      date: "August 2025",
      readTime: "6 min read",
      tags: ["AI/ML", "Product Management", "Startups"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
      content: `
## Building Products with AI: Lessons from Nexorea

Let's be real: everyone is talking about AI. It's the magic dust that's supposed to revolutionize everything. When I started building Nexorea, my AI-powered personal diary, I was excited about the "AI" part too. I had visions of complex algorithms and breakthrough insights.

But after building the entire app from the ground up, I've learned a counter-intuitive secret: the AI is the last 10% of the work, not the first 90%.

The real work—the hard, foundational, make-or-break stuff—is everything else.

If you're a founder, developer, or designer looking to build an AI-powered product, here are the lessons I learned in the trenches.

---

### **Lesson 1: You're Not Building an AI; You're Solving a Human Problem**

I didn't start Nexorea because I wanted to build a "sentiment analysis tool." I started it because I wanted to solve a human problem: "I'm writing all these thoughts down, but I'm not learning anything from them. I can't see the patterns."

The first thing I did wasn't to research AI models. It was Product Management 101: I mapped out the user flow. What should a person feel when they open the app? What's the "happy path" from feeling overwhelmed to feeling insightful?

This is where User-Centric Design comes in. It forced me to define the MVP (Minimum Viable Product). The goal wasn't to build the smartest AI; it was to build the simplest possible tool that could help one person find one insight. The AI was just the best tool for the job.

Don't start with a technology and search for a problem. Start with a human problem. The AI is just a component, like a database or an API.

---

### **Lesson 2: Your AI is Only as Good as Your "Boring" Database**

This is my favorite part because it's the most un-glamorous.

My first real job on Nexorea wasn't coding the AI. It was spending days whiteboarding an 18+ table relational database in PostgreSQL.

Why? Because an AI is a garbage-in, garbage-out machine. To power the "Journey" page, I needed to ask questions like:

* "Show me this user's mood over the last 30 days."
* "What are the top 3 themes this user wrote about in October?"
* "Correlate all entries tagged 'Career' with a 'negative' sentiment."

You can't answer those questions if your data is a messy blob in a single document. You need Data Integrity. You need a mood_logs table properly foreign-keyed to a diary_entries table, which is keyed to a users table.

This Database Design and Data Modeling isn't just "backend work"; it is the AI feature. The AI's insights are worthless if you can't store, query, and retrieve them reliably. The "boring" part is the foundation for the "magic" part.

---

### **Lesson 3: The Real Magic is "Feature Engineering," Not the AI Itself**

The AI model itself is pretty dumb.

When it analyzes a diary entry, it doesn't give me a beautiful insight. It gives me a raw JSON object:

\`\`\`
{ "sentiment": 0.85, "topics": ["career", "project_nexorea", "stress"] }
\`\`\`

My first reaction was... "So what?"

This is where most AI products fail. They present the raw data instead of doing the last, most important job: Feature Engineering.

Feature Engineering is the art of translating that raw, robotic output into a human-first feature.

That sentiment: 0.85 becomes a happy face on a "Mood Over Time" graph. (That's Data Visualization.)

That topics array becomes a set of clean, tappable "Key Theme" chips in the UI. (That's UI/UX Design.)

The entire experience of tapping a theme and seeing all related entries is a complex bit of Frontend Development (Flutter) and State Management.

The user never sees the JSON. They see their "Journey." They see their "Key Themes." They see their "Mood Graph." That's the feature. The AI is just the plumbing that makes it possible.

---

### **What I Learned**

Building Nexorea taught me that an "AI product" is, ironically, a triumph of classic product design. It's built on a foundation of User Flow & Journey Mapping. It stands on the shoulders of a rock-solid System Architecture. And it only comes to life through thoughtful UI/UX Design.

The AI is just a spark, but it's the product manager, the architect, and the designer who have to build the engine around it.
      `
    },
    "5": {
      title: "From 0 to 5000 Users in 5 Days: The Notifetch Story",
      date: "July 2025",
      readTime: "3.5 min read",
      tags: ["Product Launch", "Growth", "Case Study"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
      content: `
### From 0 to 5000 Users in 5 Days: The Notifetch Story

If you've ever been a student during placement season, you know the chaos. Information is everywhere and nowhere all at once. Critical updates get buried in emails, lost in chat groups, or posted on a notice board you walk past once a day.

When I started my Product Management internship at Datsol Solution, we saw this exact problem. There was a massive communication gap between the placement cell and the students. This wasn't just an annoyance; it was causing real issues, with students missing opportunities.

We knew we had to fix it. But we didn't want to just build another app; we wanted to solve the *right* problem.

So, we started by listening. We went straight to the source: the students. We conducted over 30 in-depth interviews and ran surveys that reached more than 700 students across four different cohorts. We dug deep to find the specific blockers. Where was the information failing? Why weren't students showing up?

The insights were clear. The delays and confusion were the biggest culprits.

Armed with this data, we got to work. We collaborated closely with the engineering and design teams to define the product requirements and map out the database logic. The result was **Notifetch**.

The objective was simple: create a single, reliable channel to get placement information to students instantly.

Then came the launch. We pushed Notifetch live, and the response was unlike anything we expected.

In just **five days, we had over 5,000 students** on the platform.

This wasn't just a flash in the pan. The app was sticky. We hit a 70% daily active user (DAU) rate in the very first week. Students weren't just signing up; they were using it every single day.

But the real success wasn't the user count. It was the impact.

Almost immediately, we saw the core problem we'd targeted just melt away. **Placement information delays dropped from over a day to less than an hour**.

And because students were finally getting the right information at the right time, things started to change. Attendance at placement events and workshops, which had been struggling at 52%, jumped to 78%. Overall adoption of the official communication channel shot up from 60% to 85%.

The Notifetch story was a whirlwind, but it taught me a valuable lesson: 5,000 users in five days doesn't happen because of a marketing gimmick. It happens because you found a massive, daily pain point, listened to your users, and built the exact tool they needed to solve it.
      `
    }
  };

  const currentBlog = blogsContent[id || "1"] || blogsContent["1"];
  const blogContent = currentBlog.content;

  const blogData = {
    title: currentBlog.title,
    date: currentBlog.date,
    readTime: currentBlog.readTime,
    author: "Abhinaw Anand",
    tags: currentBlog.tags,
    image: currentBlog.image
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
      
      <Footer />
    </div>
  );
};

export default BlogDetail;

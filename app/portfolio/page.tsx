"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/sections/cta-section";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ExternalLink,
  Palette,
  Code2,
  Megaphone,
  Layers,
  Filter,
} from "lucide-react";
import Image from "next/image";

// Portfolio Categories
const categories = [
  { id: "all", label: "All Projects", icon: Filter },
  { id: "branding", label: "Branding", icon: Palette },
  { id: "web", label: "Web Development", icon: Code2 },
  { id: "social", label: "Social Media", icon: Megaphone },
  { id: "product", label: "Product Design", icon: Layers },
];

// Portfolio Projects
const projects = [
  {
    id: 1,
    title: "TechFlow Brand Identity",
    category: "branding",
    description: "Complete brand identity redesign for a B2B SaaS platform.",
    tags: ["Logo Design", "Brand Guidelines", "Visual Identity"],
    result: "Brand recognition increased by 150%",
    color: "from-blue-500/30 to-cyan-500/30",
    featured: true,
  },
  {
    id: 2,
    title: "GrowthLab Marketing Website",
    category: "web",
    description: "High-converting marketing site for a growth consultancy.",
    tags: ["Next.js", "Tailwind CSS", "Animation"],
    result: "+180% conversion rate",
    color: "from-purple-500/30 to-pink-500/30",
    featured: true,
  },
  {
    id: 3,
    title: "Elevate Social Campaign",
    category: "social",
    description: "6-month social media strategy and content creation.",
    tags: ["Content Strategy", "Design", "Community"],
    result: "500% follower growth",
    color: "from-orange-500/30 to-red-500/30",
    featured: true,
  },
  {
    id: 4,
    title: "Innovate App UI/UX",
    category: "product",
    description: "Mobile app redesign with improved user experience.",
    tags: ["UX Research", "UI Design", "Prototyping"],
    result: "4.8 app store rating",
    color: "from-green-500/30 to-emerald-500/30",
    featured: true,
  },
  {
    id: 5,
    title: "Startup Pitch Deck",
    category: "branding",
    description: "Investor presentation design for Series A fundraise.",
    tags: ["Presentation", "Storytelling", "Design"],
    result: "$2M funding secured",
    color: "from-violet-500/30 to-purple-500/30",
    featured: false,
  },
  {
    id: 6,
    title: "E-commerce Platform",
    category: "web",
    description: "Custom Shopify Plus build with headless architecture.",
    tags: ["Shopify", "React", "E-commerce"],
    result: "+250% online sales",
    color: "from-amber-500/30 to-orange-500/30",
    featured: false,
  },
  {
    id: 7,
    title: "Healthcare Brand",
    category: "branding",
    description: "Brand identity for a digital health startup.",
    tags: ["Healthcare", "Logo", "Guidelines"],
    result: "Premium brand positioning",
    color: "from-teal-500/30 to-cyan-500/30",
    featured: false,
  },
  {
    id: 8,
    title: "Fintech Dashboard",
    category: "product",
    description: "Complex dashboard design for financial analytics.",
    tags: ["Dashboard", "Data Viz", "UI Design"],
    result: "65% reduction in task time",
    color: "from-indigo-500/30 to-blue-500/30",
    featured: false,
  },
  {
    id: 9,
    title: "Restaurant Social",
    category: "social",
    description: "Complete social media management for restaurant chain.",
    tags: ["Food", "Photography", "Engagement"],
    result: "2M+ monthly reach",
    color: "from-rose-500/30 to-pink-500/30",
    featured: false,
  },
  {
    id: 10,
    title: "SaaS Landing Page",
    category: "web",
    description: "Conversion-focused landing page for developer tools.",
    tags: ["Landing Page", "Conversion", "Design"],
    result: "12% signup rate",
    color: "from-sky-500/30 to-blue-500/30",
    featured: false,
  },
  {
    id: 11,
    title: "Fitness App Design",
    category: "product",
    description: "Mobile app design for fitness tracking and coaching.",
    tags: ["Mobile App", "Health", "Gamification"],
    result: "50K downloads in 3 months",
    color: "from-lime-500/30 to-green-500/30",
    featured: false,
  },
  {
    id: 12,
    title: "Agency Rebrand",
    category: "branding",
    description: "Complete rebrand for a creative marketing agency.",
    tags: ["Rebrand", "Identity", "Collateral"],
    result: "Premium market positioning",
    color: "from-fuchsia-500/30 to-purple-500/30",
    featured: false,
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Portfolio Grid */}
      <PortfolioGrid />
      
      {/* Process Section */}
      <ProcessPreview />
      
      {/* CTA */}
      <CTASection />
      
      <Footer />
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 gradient-mesh" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-border/50 mb-8"
          >
            <Palette className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Portfolio</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance"
          >
            Work That{" "}
            <span className="text-gradient">Speaks for Itself.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Explore our collection of brand identities, websites, social media campaigns, 
            and product designs that have helped businesses grow.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function PortfolioGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <category.icon className="w-4 h-4" />
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group ${project.featured ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="relative h-full glass rounded-2xl overflow-hidden border border-border/30 hover:border-primary/30 premium-card">
                {/* Project Image */}
                <div className={`aspect-[4/3] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                  {"image" in project && project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      {project.category === "branding" && <Palette className="w-20 h-20 text-foreground/20" />}
                      {project.category === "web" && <Code2 className="w-20 h-20 text-foreground/20" />}
                      {project.category === "social" && <Megaphone className="w-20 h-20 text-foreground/20" />}
                      {project.category === "product" && <Layers className="w-20 h-20 text-foreground/20" />}
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    {"href" in project && project.href ? (
                      <Link href={project.href}>
                        <Button variant="outline" className="rounded-full border-foreground/20 group/btn">
                          View Project
                          <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    ) : (
                      <Button variant="outline" className="rounded-full border-foreground/20 group/btn">
                        View Project
                        <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    )}
                  </div>
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-primary font-medium uppercase tracking-wider">
                      {categories.find((c) => c.id === project.category)?.label}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-secondary/50 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Result */}
                  <div className="pt-4 border-t border-border/30">
                    <span className="text-sm text-gradient font-medium">{project.result}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-14 glow-blue group"
            >
              Discuss Your Project
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ProcessPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    { num: "01", title: "Discovery", desc: "Understanding your goals" },
    { num: "02", title: "Strategy", desc: "Planning the approach" },
    { num: "03", title: "Creation", desc: "Bringing ideas to life" },
    { num: "04", title: "Launch", desc: "Delivering excellence" },
  ];

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-secondary/20" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            How We <span className="text-gradient">Deliver Results</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-8 glass rounded-2xl border border-border/30 premium-card"
            >
              <span className="text-4xl font-bold text-gradient mb-4 block">{step.num}</span>
              <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

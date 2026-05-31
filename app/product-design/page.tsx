"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/sections/cta-section";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Layers,
  Search,
  PenTool,
  Palette,
  TestTube,
  Package,
  CheckCircle2,
  Users,
  Target,
  Lightbulb,
  Figma,
} from "lucide-react";

// Product Design Services
const productServices = [
  {
    icon: Search,
    title: "UX Research",
    description: "Deep user insights that inform every design decision.",
    features: ["User interviews", "Surveys & analytics", "Competitive analysis", "User journey mapping"],
  },
  {
    icon: PenTool,
    title: "Wireframing",
    description: "Low-fidelity blueprints that establish structure and flow.",
    features: ["Information architecture", "User flows", "Wireframe prototypes", "Stakeholder reviews"],
  },
  {
    icon: Palette,
    title: "UI Design",
    description: "Beautiful, intuitive interfaces that users love.",
    features: ["Visual design", "Interaction design", "Responsive layouts", "Accessibility compliance"],
  },
  {
    icon: Package,
    title: "Design Systems",
    description: "Scalable component libraries for consistent experiences.",
    features: ["Component libraries", "Style guides", "Design tokens", "Documentation"],
  },
  {
    icon: TestTube,
    title: "Prototyping",
    description: "Interactive prototypes to validate concepts early.",
    features: ["Interactive demos", "User testing", "Iteration cycles", "Stakeholder presentations"],
  },
  {
    icon: Layers,
    title: "Product Strategy",
    description: "Strategic thinking that aligns design with business goals.",
    features: ["Product roadmaps", "Feature prioritization", "MVP definition", "Growth strategies"],
  },
];

// Design Principles
const designPrinciples = [
  {
    title: "User-Centered",
    description: "Every decision starts with understanding user needs and behaviors.",
    icon: Users,
  },
  {
    title: "Goal-Oriented",
    description: "Design that drives measurable business outcomes and user success.",
    icon: Target,
  },
  {
    title: "Innovation-Driven",
    description: "Creative solutions that push boundaries while maintaining usability.",
    icon: Lightbulb,
  },
];

// Tools
const tools = [
  { name: "Figma", description: "Primary design tool" },
  { name: "Framer", description: "Prototyping & motion" },
  { name: "Maze", description: "User testing" },
  { name: "Notion", description: "Documentation" },
  { name: "Miro", description: "Collaboration" },
  { name: "Loom", description: "Async communication" },
];

// Process Steps
const processSteps = [
  {
    phase: "Discover",
    duration: "Week 1-2",
    activities: ["Stakeholder interviews", "User research", "Competitive analysis", "Goal definition"],
  },
  {
    phase: "Define",
    duration: "Week 2-3",
    activities: ["User personas", "Journey mapping", "Problem statements", "Success metrics"],
  },
  {
    phase: "Design",
    duration: "Week 3-6",
    activities: ["Wireframing", "Visual design", "Prototyping", "Design system"],
  },
  {
    phase: "Deliver",
    duration: "Week 6-8",
    activities: ["Developer handoff", "Documentation", "QA support", "Iteration"],
  },
];

export default function ProductDesignPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Services */}
      <ServicesSection />
      
      {/* Design Principles */}
      <PrinciplesSection />
      
      {/* Process */}
      <ProcessSection />
      
      {/* Tools */}
      <ToolsSection />
      
      {/* CTA */}
      <CTASection />
      
      <Footer />
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 gradient-mesh" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full bg-accent/10 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/3 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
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
            <Layers className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Product Design</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance"
          >
            Product Design That{" "}
            <span className="text-gradient">Users Love</span> and{" "}
            <span className="text-gradient">Businesses Trust.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            We design digital products that solve real problems, delight users, 
            and drive business growth through research-driven UX and beautiful UI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-14 text-base glow-blue group">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="#services">
              <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base border-border/50 hover:bg-secondary/50">
                View Our Services
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-secondary/30" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Product Design <span className="text-gradient">Services</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-8 border border-border/30 hover:border-primary/30 premium-card group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrinciplesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Philosophy
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Design <span className="text-gradient">Principles</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {designPrinciples.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-8 glass rounded-3xl border border-border/30 premium-card"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
                <principle.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">{principle.title}</h3>
              <p className="text-muted-foreground">{principle.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
            Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Design <span className="text-gradient">Process</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.phase}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connection Line */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-border/50 -translate-x-1/2 z-0" />
              )}
              
              <div className="relative glass rounded-2xl p-6 border border-border/30 hover:border-primary/30 premium-card z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{step.phase}</h3>
                    <p className="text-xs text-muted-foreground">{step.duration}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {step.activities.map((activity) => (
                    <li key={activity} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Tools
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Design <span className="text-gradient">Toolkit</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass rounded-xl p-6 border border-border/30 hover:border-primary/30 text-center premium-card group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <Figma className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm">{tool.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{tool.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

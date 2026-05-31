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
  Palette,
  Sparkles,
  FileImage,
  Presentation,
  Video,
  Printer,
  Search,
  Lightbulb,
  PenTool,
  Layers,
  RefreshCw,
  Send,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import {
  fospiFoundationProject,
  fospiGalleryCategories,
  fospiGalleryItems,
  type FospiGalleryCategory,
} from "@/lib/portfolio/fospi-foundation";

// Design Services Grid
const designServices = [
  {
    icon: Sparkles,
    title: "Brand Identity Design",
    description: "Complete visual identity systems that define your brand.",
    features: ["Logo design", "Brand guidelines", "Visual systems", "Brand assets"],
    gradient: "from-primary/20 to-accent/20",
  },
  {
    icon: FileImage,
    title: "Social Media Design",
    description: "Scroll-stopping visuals for your social channels.",
    features: ["Campaign creatives", "Content templates", "Ads design", "Story templates"],
    gradient: "from-accent/20 to-primary/20",
  },
  {
    icon: Palette,
    title: "Marketing Design",
    description: "Collateral that converts across every touchpoint.",
    features: ["Flyers & posters", "Brochures", "Banners", "Event materials"],
    gradient: "from-primary/20 to-accent/20",
  },
  {
    icon: Presentation,
    title: "Presentation Design",
    description: "Persuasive decks that win audiences and close deals.",
    features: ["Pitch decks", "Business proposals", "Investor decks", "Keynote presentations"],
    gradient: "from-accent/20 to-primary/20",
  },
  {
    icon: Video,
    title: "Motion Design",
    description: "Animated content that brings your brand to life.",
    features: ["Animated ads", "Social content", "Logo animations", "Explainer videos"],
    gradient: "from-primary/20 to-accent/20",
  },
  {
    icon: Printer,
    title: "Print Design",
    description: "Tactile designs that make lasting impressions.",
    features: ["Business cards", "Packaging", "Stationery", "Merchandise"],
    gradient: "from-accent/20 to-primary/20",
  },
];

// Design Process
const designProcess = [
  {
    step: "01",
    title: "Discover",
    description: "Understanding your brand, goals, and target audience.",
    icon: Search,
  },
  {
    step: "02",
    title: "Research",
    description: "Analyzing competitors and market trends.",
    icon: Lightbulb,
  },
  {
    step: "03",
    title: "Concept",
    description: "Developing initial creative directions.",
    icon: PenTool,
  },
  {
    step: "04",
    title: "Design",
    description: "Crafting polished visual solutions.",
    icon: Layers,
  },
  {
    step: "05",
    title: "Refine",
    description: "Iterating based on feedback.",
    icon: RefreshCw,
  },
  {
    step: "06",
    title: "Deliver",
    description: "Final files and brand documentation.",
    icon: Send,
  },
];

function PortfolioGallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<FospiGalleryCategory>("All");

  const filteredItems =
    activeCategory === "All"
      ? fospiGalleryItems
      : fospiGalleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="showcase" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Design Showcase
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {fospiFoundationProject.title}
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            {fospiFoundationProject.description}
          </p>
          <p className="mt-4 text-sm text-gradient font-medium">
            {fospiFoundationProject.result}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {fospiGalleryCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="group glass rounded-2xl overflow-hidden border border-border/30 hover:border-primary/30 premium-card"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-secondary/20">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <span className="text-xs text-primary font-medium uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Link href="/contact">
            <Button
              size="lg"
              className="rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90 glow-blue group"
            >
              Start Your Brand Transformation
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function DesignServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Services Grid */}
      <ServicesGridSection />
      
      {/* Design Process */}
      <DesignProcessSection />
      
      {/* Portfolio Gallery */}
      <PortfolioGallerySection />
      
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
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-accent/10 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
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
            <span className="text-sm text-muted-foreground">Design Services</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance"
          >
            Design That{" "}
            <span className="text-gradient">Elevates Perception</span> and{" "}
            <span className="text-gradient">Drives Results.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Premium design solutions that transform how your audience perceives your brand 
            and motivate them to take action.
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
            <a href="#showcase">
              <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base border-border/50 hover:bg-secondary/50">
                View Our Work
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesGridSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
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
            Design <span className="text-gradient">Services</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative glass rounded-2xl p-8 border border-border/30 hover:border-primary/30 premium-card group overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative">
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DesignProcessSection() {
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
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Design <span className="text-gradient">Process</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border/50 hidden lg:block" />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {designProcess.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center"
              >
                {/* Step Circle */}
                <div className="relative z-10 mx-auto mb-4">
                  <div className="w-16 h-16 rounded-full bg-background border-2 border-primary/30 flex items-center justify-center mx-auto group hover:border-primary transition-colors">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                    {index + 1}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

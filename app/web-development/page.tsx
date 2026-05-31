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
  Code2,
  ExternalLink,
  Globe,
  Smartphone,
  Zap,
  Shield,
  Search,
  Rocket,
  CheckCircle2,
  Building,
  FileCode,
  ShoppingCart,
  Layers,
  Box,
} from "lucide-react";
import Image from "next/image";

// Web Development Services
const webServices = [
  {
    icon: Building,
    title: "Corporate Websites",
    description: "Professional websites that establish credibility and showcase your business.",
    features: ["Custom design", "CMS integration", "SEO optimization", "Analytics setup"],
  },
  {
    icon: FileCode,
    title: "Landing Pages",
    description: "High-converting pages designed to capture leads and drive action.",
    features: ["A/B testing ready", "Fast loading", "Mobile optimized", "Conversion tracking"],
  },
  {
    icon: Layers,
    title: "Portfolio Sites",
    description: "Showcase your work with stunning, interactive portfolio experiences.",
    features: ["Gallery systems", "Case study layouts", "Animation effects", "Easy updates"],
  },
  {
    icon: Box,
    title: "SaaS Websites",
    description: "Modern marketing sites for software products that drive signups.",
    features: ["Product demos", "Pricing tables", "Feature showcases", "Integration pages"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Online stores built for seamless shopping experiences and sales.",
    features: ["Product catalogs", "Payment integration", "Inventory management", "Order tracking"],
  },
  {
    icon: Smartphone,
    title: "Web Applications",
    description: "Custom web applications tailored to your business needs.",
    features: ["User authentication", "Database integration", "API development", "Admin dashboards"],
  },
];

// Technology Stack
const techStack = [
  { name: "Next.js", category: "Framework" },
  { name: "React", category: "Library" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Vercel", category: "Hosting" },
  { name: "Framer Motion", category: "Animation" },
];

// Development Process
const devProcess = [
  {
    step: "01",
    title: "Discovery",
    description: "Understanding your goals, audience, and technical requirements.",
  },
  {
    step: "02",
    title: "Planning",
    description: "Creating detailed specifications, sitemaps, and project timelines.",
  },
  {
    step: "03",
    title: "Design",
    description: "Crafting UI/UX designs and interactive prototypes for approval.",
  },
  {
    step: "04",
    title: "Development",
    description: "Building your site with clean, maintainable, performant code.",
  },
  {
    step: "05",
    title: "Testing",
    description: "Rigorous QA across devices, browsers, and performance metrics.",
  },
  {
    step: "06",
    title: "Launch",
    description: "Deployment, monitoring, and ongoing support and maintenance.",
  },
];

// Features
const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed with Core Web Vitals in mind.",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description: "Perfect experience on every device and screen size.",
  },
  {
    icon: Search,
    title: "SEO Optimized",
    description: "Built for search engines from the ground up.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security and 99.9% uptime.",
  },
];

// Websites we've built
const websitesBuilt = [
  {
    title: "Driven",
    url: "https://driven-eight.vercel.app/",
    category: "SaaS Platform",
    result: "Brand Communication OS",
    description:
      "A premium SaaS marketing site with product ecosystem pages, pricing, and an interactive brand intelligence dashboard.",
    image: "/portfolio/websites/driven.png",
  },
  {
    title: "FOSPI Foundation",
    url: "https://www.fospifoundation.org/",
    category: "Nonprofit Website",
    result: "400+ lives transformed",
    description:
      "A modern nonprofit website with impact reporting, volunteer sign-up, donation flows, and program showcase.",
    image: "/portfolio/websites/fospi-foundation.png",
  },
  {
    title: "InwangFoods",
    url: "https://www.inwangfoods.ng/",
    category: "Food Delivery",
    result: "Online ordering in Calabar",
    description:
      "An online food delivery platform built for local ordering, WhatsApp support, and a streamlined customer experience.",
    image: "/portfolio/websites/inwangfoods.png",
  },
];

export default function WebDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Services Grid */}
      <ServicesSection />
      
      {/* Features */}
      <FeaturesSection />
      
      {/* Tech Stack */}
      <TechStackSection />
      
      {/* Development Process */}
      <ProcessSection />
      
      {/* Websites Built */}
      <WebsitesBuiltSection />
      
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
          animate={{ y: [0, -20, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-primary/10 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
        />
      </div>

      {/* Code Pattern Background */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-border/50 mb-8"
          >
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Web Development</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance"
          >
            Websites Built for{" "}
            <span className="text-gradient">Credibility, Conversion,</span> and{" "}
            <span className="text-gradient">Growth.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            We build high-performance websites and web applications that look stunning, 
            load instantly, and convert visitors into customers.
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
            <a href="#websites">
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

function ServicesSection() {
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
            Web Development <span className="text-gradient">Solutions</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {webServices.map((service, index) => (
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

function FeaturesSection() {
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
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Built for <span className="text-gradient">Performance</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-8 glass rounded-2xl border border-border/30 hover:border-primary/30 premium-card group"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechStackSection() {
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
            Technology
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Modern <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            We use cutting-edge technologies to build fast, scalable, and maintainable solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass rounded-xl p-6 border border-border/30 hover:border-primary/30 transition-colors text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{tech.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{tech.category}</p>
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
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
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
            Development <span className="text-gradient">Process</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devProcess.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative glass rounded-2xl p-8 border border-border/30 hover:border-primary/30 premium-card group"
            >
              <span className="absolute top-6 right-6 text-5xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                {step.step}
              </span>
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Rocket className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WebsitesBuiltSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="websites" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-secondary/30" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Websites We&apos;ve <span className="text-gradient">Built</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Live projects we&apos;ve designed and developed for brands across SaaS, nonprofit, and e-commerce.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {websitesBuilt.map((site, index) => (
            <motion.div
              key={site.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass rounded-2xl overflow-hidden border border-border/30 hover:border-primary/30 premium-card h-full flex flex-col">
                <div className="aspect-video relative overflow-hidden bg-secondary/20">
                  <Image
                    src={site.image}
                    alt={`${site.title} website preview`}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs text-primary font-medium uppercase tracking-wider">
                    {site.category}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mt-2 mb-2">{site.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{site.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-border/30">
                    <span className="text-sm font-medium text-gradient">{site.result}</span>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary font-medium inline-flex items-center group/link"
                    >
                      Visit Site
                      <ExternalLink className="ml-1 w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

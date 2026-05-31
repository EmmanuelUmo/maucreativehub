"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Megaphone, 
  Palette, 
  Code2, 
  Layers, 
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Social Media Management",
    description: "Content strategy, content creation, planning, scheduling, community management, analytics, and growth.",
    href: "/social-media",
    gradient: "from-primary/20 to-accent/20",
  },
  {
    icon: Palette,
    title: "Design Services",
    description: "Brand identity, graphics, marketing materials, social media creatives, presentation design.",
    href: "/design-services",
    gradient: "from-accent/20 to-primary/20",
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Business websites, landing pages, portfolios, SaaS websites, e-commerce solutions.",
    href: "/web-development",
    gradient: "from-primary/20 to-accent/20",
  },
  {
    icon: Layers,
    title: "Product Design",
    description: "UX research, wireframes, UI design, design systems, prototyping.",
    href: "/product-design",
    gradient: "from-accent/20 to-primary/20",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <Link href={service.href} className="block h-full group">
        <div className="relative h-full glass rounded-3xl p-8 lg:p-10 border border-border/30 hover:border-primary/40 premium-card overflow-hidden">
          {/* Gradient Background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
          
          {/* Icon */}
          <div className="relative mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <service.icon className="w-7 h-7 text-primary" />
            </div>
          </div>

          {/* Content */}
          <div className="relative">
            <h3 className="text-xl lg:text-2xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
              {service.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {service.description}
            </p>
            
            {/* Learn More */}
            <div className="flex items-center text-primary font-medium">
              <span>Learn More</span>
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>

          {/* Corner Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </Link>
    </motion.div>
  );
}

export function ServicesSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance max-w-3xl mx-auto">
            Everything You Need to{" "}
            <span className="text-gradient">Build and Grow</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital solutions designed to transform your brand presence 
            and accelerate business growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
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

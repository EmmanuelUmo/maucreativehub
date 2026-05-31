"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/sections/cta-section";
import { FospiSocialCaseStudy } from "@/components/sections/fospi-social-case-study";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Search,
  Target,
  CalendarDays,
  Palette,
  BarChart3,
  MessageSquare,
  TrendingUp,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
  Video,
  PenTool,
  Hash,
  CheckCircle2,
  Sparkles,
  Users,
  Lightbulb,
  Award,
  Heart,
} from "lucide-react";

// Process Timeline
const processSteps = [
  {
    step: "01",
    title: "Discovery & Brand Audit",
    items: ["Brand review", "Competitor analysis", "Audience analysis", "Content performance review"],
    icon: Search,
  },
  {
    step: "02",
    title: "Strategy Development",
    items: ["Social media strategy", "Audience targeting", "Platform selection", "Growth objectives"],
    icon: Target,
  },
  {
    step: "03",
    title: "Content Planning",
    items: ["Monthly planning", "Campaign planning", "Content roadmap", "Publishing schedule"],
    icon: CalendarDays,
  },
  {
    step: "04",
    title: "Content Creation",
    items: ["Graphic design", "Video editing", "Copywriting", "Motion graphics"],
    icon: Palette,
  },
  {
    step: "05",
    title: "Publishing & Management",
    items: ["Scheduled posting", "Community management", "Engagement monitoring", "Crisis response"],
    icon: MessageSquare,
  },
  {
    step: "06",
    title: "Analytics & Optimization",
    items: ["Performance tracking", "ROI measurement", "Strategy refinement", "Monthly reporting"],
    icon: BarChart3,
  },
];

// Content Pillars
const contentPillars = [
  {
    title: "Educational",
    description: "Teach your audience valuable insights and position your brand as an authority.",
    icon: Lightbulb,
  },
  {
    title: "Promotional",
    description: "Showcase products and services in compelling, conversion-focused ways.",
    icon: TrendingUp,
  },
  {
    title: "Storytelling",
    description: "Share authentic brand stories that resonate and build emotional connections.",
    icon: Heart,
  },
  {
    title: "Community",
    description: "Build engagement through interactive content and meaningful conversations.",
    icon: Users,
  },
  {
    title: "Authority",
    description: "Position your brand as an industry leader with thought leadership content.",
    icon: Award,
  },
];

// Brand Voice Attributes
const brandVoiceAttributes = [
  { label: "Professional", value: 90 },
  { label: "Friendly", value: 85 },
  { label: "Premium", value: 95 },
  { label: "Innovative", value: 80 },
  { label: "Trusted", value: 92 },
];

// Platform Strategies
const platforms = [
  {
    name: "Instagram",
    icon: Instagram,
    features: ["Reels", "Carousel posts", "Stories", "Engagement campaigns"],
    color: "from-pink-500 to-purple-500",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    features: ["Thought leadership", "Professional storytelling", "Industry insights", "B2B networking"],
    color: "from-blue-600 to-blue-400",
  },
  {
    name: "Facebook",
    icon: Facebook,
    features: ["Community building", "Advertising support", "Groups management", "Event promotion"],
    color: "from-blue-500 to-blue-300",
  },
  {
    name: "TikTok",
    icon: Video,
    features: ["Trend-based content", "Short-form video", "Viral campaigns", "Gen-Z targeting"],
    color: "from-pink-400 to-cyan-400",
  },
  {
    name: "X (Twitter)",
    icon: Twitter,
    features: ["Real-time engagement", "Conversations", "Brand awareness", "Thread storytelling"],
    color: "from-gray-600 to-gray-400",
  },
];

// Content Services
const contentServices = [
  {
    title: "Graphic Design",
    description: "Custom visuals that capture attention and communicate your brand.",
    icon: Palette,
  },
  {
    title: "Video Editing",
    description: "Professional editing for reels, stories, and promotional content.",
    icon: Video,
  },
  {
    title: "Motion Graphics",
    description: "Animated content that brings your brand to life.",
    icon: Sparkles,
  },
  {
    title: "Copywriting",
    description: "Compelling captions, CTAs, and thought leadership content.",
    icon: PenTool,
  },
  {
    title: "Hashtag Strategy",
    description: "Research-driven hashtag optimization for maximum reach.",
    icon: Hash,
  },
];

// Analytics Metrics
const analyticsMetrics = [
  { label: "Reach", value: "2.4M+", change: "+127%" },
  { label: "Engagement", value: "340K", change: "+89%" },
  { label: "Followers", value: "156K", change: "+234%" },
  { label: "Content Views", value: "8.9M", change: "+156%" },
];

// Calendar Data
const calendarDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const calendarContent = [
  { type: "educational", label: "Tips" },
  { type: "promotional", label: "Product" },
  { type: "storytelling", label: "Story" },
  { type: "community", label: "Poll" },
  { type: "authority", label: "Insight" },
  { type: "rest", label: "-" },
  { type: "community", label: "UGC" },
];

export default function SocialMediaPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Process Timeline */}
      <ProcessSection />

      {/* Fospi Foundation Case Study */}
      <FospiSocialCaseStudy />
      
      {/* Content Calendar */}
      <ContentCalendarSection />
      
      {/* Content Pillars */}
      <ContentPillarsSection />
      
      {/* Brand Voice */}
      <BrandVoiceSection />
      
      {/* Platform Strategies */}
      <PlatformStrategiesSection />
      
      {/* Content Services */}
      <ContentServicesSection />
      
      {/* Analytics Dashboard */}
      <AnalyticsSection />
      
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
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Social Media Management</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance"
          >
            Social Media That Drives{" "}
            <span className="text-gradient">Visibility, Engagement,</span> and{" "}
            <span className="text-gradient">Revenue.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            We don&apos;t just post content. We build systems that align your brand, 
            audience, and business goals for sustainable social media growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-14 text-base glow-blue group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="#case-study">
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

function ProcessSection() {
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
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Social Media <span className="text-gradient">Process Timeline</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative glass rounded-2xl p-8 border border-border/30 hover:border-primary/30 premium-card group"
            >
              <div className="absolute top-6 right-6 text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                {step.step}
              </div>
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{step.title}</h3>
                <ul className="space-y-2">
                  {step.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-muted-foreground text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      {item}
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

function ContentCalendarSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const typeColors: Record<string, string> = {
    educational: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    promotional: "bg-green-500/20 text-green-400 border-green-500/30",
    storytelling: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    community: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    authority: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    rest: "bg-muted/50 text-muted-foreground border-border/30",
  };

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
            Content Planning
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Strategic <span className="text-gradient">Content Calendar</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Organized weekly content themes aligned with your brand goals and audience needs.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-8 border border-border/30"
        >
          <div className="grid grid-cols-7 gap-4">
            {calendarDays.map((day) => (
              <div key={day} className="text-center text-sm font-medium text-muted-foreground pb-4">
                {day}
              </div>
            ))}
            {calendarContent.map((content, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium border ${typeColors[content.type]}`}
              >
                {content.label}
              </motion.div>
            ))}
          </div>
          
          {/* Legend */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
            {Object.entries(typeColors).filter(([key]) => key !== "rest").map(([type, classes]) => (
              <div key={type} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded ${classes.split(" ")[0]}`} />
                <span className="text-muted-foreground capitalize">{type}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContentPillarsSection() {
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
            Content Strategy
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Content <span className="text-gradient">Pillars</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {contentPillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 border border-border/30 hover:border-primary/30 premium-card text-center group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <pillar.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandVoiceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
              Brand Voice
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Develop Your <span className="text-gradient">Brand Voice</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We create comprehensive brand voice guidelines that ensure consistent, 
              authentic communication across all platforms and touchpoints.
            </p>
            
            <div className="space-y-4">
              {["Tone of voice documentation", "Messaging guidelines", "Communication principles", "Brand personality framework"].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-3xl p-8 border border-border/30"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">Brand Voice Attributes</h3>
            <div className="space-y-6">
              {brandVoiceAttributes.map((attr, index) => (
                <motion.div
                  key={attr.label}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">{attr.label}</span>
                    <span className="text-sm text-muted-foreground">{attr.value}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${attr.value}%` } : {}}
                      transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PlatformStrategiesSection() {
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
            Platform Strategy
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Platform-Specific <span className="text-gradient">Content Strategy</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-8 border border-border/30 hover:border-primary/30 premium-card group"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${platform.color} flex items-center justify-center mb-6`}>
                <platform.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">{platform.name}</h3>
              <ul className="space-y-2">
                {platform.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-muted-foreground text-sm">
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

function ContentServicesSection() {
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
            Content Creation
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Content Creation <span className="text-gradient">Services</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {contentServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 border border-border/30 hover:border-primary/30 premium-card text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnalyticsSection() {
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
            Reporting & Analytics
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Data-Driven <span className="text-gradient">Insights</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive analytics and reporting to track ROI and optimize performance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-8 lg:p-12 border border-border/30"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {analyticsMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-secondary/30 border border-border/30"
              >
                <p className="text-3xl lg:text-4xl font-bold text-gradient mb-1">{metric.value}</p>
                <p className="text-sm text-muted-foreground mb-2">{metric.label}</p>
                <span className="inline-flex items-center gap-1 text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3" />
                  {metric.change}
                </span>
              </motion.div>
            ))}
          </div>
          
          {/* Simple Chart Visualization */}
          <div className="mt-8 p-6 rounded-2xl bg-secondary/30 border border-border/30">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-medium text-foreground">Engagement Over Time</h4>
              <span className="text-xs text-muted-foreground">Last 30 days</span>
            </div>
            <div className="flex items-end gap-1 h-32">
              {Array.from({ length: 30 }).map((_, i) => {
                const height = 20 + Math.random() * 80;
                return (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={isInView ? { height: `${height}%` } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.02 }}
                    className="flex-1 rounded-t bg-gradient-to-t from-primary/50 to-primary hover:from-primary/70 hover:to-primary transition-colors"
                  />
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

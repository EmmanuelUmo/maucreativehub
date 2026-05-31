"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is your pricing structure?",
    answer: "We offer flexible pricing options including project-based quotes, monthly retainers, and package deals. Pricing depends on scope, complexity, and timeline. Book a discovery call to receive a custom proposal tailored to your specific needs.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Timelines vary by project type. Brand identity projects typically take 4-6 weeks, websites 6-10 weeks, and ongoing social media management is month-to-month. We provide detailed timelines during our initial consultation.",
  },
  {
    question: "How many revisions are included?",
    answer: "All our projects include a reasonable number of revision rounds to ensure you&apos;re completely satisfied. Typically, this means 2-3 rounds per deliverable. Additional revisions can be accommodated at an hourly rate.",
  },
  {
    question: "What deliverables can I expect?",
    answer: "Deliverables are clearly outlined in your project proposal and may include brand guidelines, source files, website code, content calendars, design assets, analytics reports, and more depending on your service package.",
  },
  {
    question: "Do you offer monthly retainer packages?",
    answer: "Yes! Monthly retainers are ideal for ongoing social media management, content creation, and design support. Retainer clients receive priority scheduling, dedicated hours, and discounted rates compared to ad-hoc work.",
  },
  {
    question: "What is your process for getting started?",
    answer: "We begin with a free discovery call to understand your goals and challenges. From there, we provide a detailed proposal with scope, timeline, and pricing. Once approved, we kick off with a strategic workshop or brand audit.",
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-border/50"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors pr-4">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-muted-foreground leading-relaxed">
          {faq.answer}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function FAQSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Common <span className="text-gradient">Questions</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Everything you need to know about working with us.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="divide-y divide-border/50 border-t border-border/50">
          {faqs.map((faq, index) => (
            <FAQItem key={faq.question} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

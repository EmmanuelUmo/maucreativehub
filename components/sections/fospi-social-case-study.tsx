"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { fospiSocialSlides } from "@/lib/portfolio/fospi-social-media";

export function FospiSocialCaseStudy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <section id="case-study" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-secondary/20" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Case Study
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Fospi Foundation{" "}
            <span className="text-gradient">Social Media Transformation</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            A complete social media and digital brand overhaul — from platform
            profiles and content strategy to analytics growth and a revamped website.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: true }}
            className="w-full"
          >
            <CarouselContent>
              {fospiSocialSlides.map((slide) => (
                <CarouselItem key={slide.id}>
                  <div className="glass rounded-3xl border border-border/30 overflow-hidden">
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-secondary/20">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-contain p-2 sm:p-4"
                        sizes="(max-width: 768px) 100vw, 1200px"
                      />
                    </div>
                    <div className="px-6 py-4 border-t border-border/30 flex items-center justify-between gap-4">
                      <p className="text-sm sm:text-base font-medium text-foreground">
                        {slide.title}
                      </p>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {fospiSocialSlides.findIndex((s) => s.id === slide.id) + 1} /{" "}
                        {fospiSocialSlides.length}
                      </span>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <Button
              variant="outline"
              size="icon"
              onClick={() => api?.scrollPrev()}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 sm:h-12 sm:w-12 rounded-full border-border/50 bg-background/90 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/50 shadow-lg"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => api?.scrollNext()}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 sm:h-12 sm:w-12 rounded-full border-border/50 bg-background/90 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/50 shadow-lg"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </Carousel>

          <div className="mt-6 flex items-center justify-center gap-2">
            {fospiSocialSlides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => api?.scrollTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === current
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Use the arrows to scroll through the full case study
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/design-services#showcase">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 border-border/50 hover:bg-secondary/50 group"
            >
              View Design Work
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              size="lg"
              className="rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90 glow-blue group"
            >
              Start Your Transformation
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

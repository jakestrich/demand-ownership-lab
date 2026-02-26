import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SchedulingModal from "./SchedulingModal";
import LogoBar from "./LogoBar";
import ParticleField from "./ParticleField";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <section className="flex-1 flex flex-col justify-center section-padding pt-32 pb-8 relative overflow-hidden bg-hero-bg">
        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Base warm gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-hero-bg via-hero-bg-light to-hero-bg" />
          
          {/* Subtle radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,191,0,0.04)_0%,transparent_60%)]" />
          
          {/* Vignette for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(20,16,12,0.4)_100%)]" />
        </div>

        {/* Particle animation */}
        <ParticleField />

        <div className="container-narrow w-full text-center relative z-10">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] md:leading-[1.15] mb-8 text-hero-text tracking-tight"
          >
            Growth Marketing{" "}
            <br className="hidden sm:block" />
            <span className="text-gold">Built for Life Sciences</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-lg md:text-xl text-hero-text-muted mb-14 max-w-2xl mx-auto leading-relaxed"
          >
            We build measurable, enterprise-grade pipeline for biotech and life sciences companies navigating complex B2B sales cycles.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Button 
              variant="gold" 
              size="xl" 
              onClick={() => setIsModalOpen(true)}
              className="group rounded-full px-10"
            >
              Book an Intro
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Logo Bar */}
      <LogoBar />

      {/* Scheduling Modal */}
      <SchedulingModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
};

export default Hero;

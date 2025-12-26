import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SchedulingModal from "./SchedulingModal";
import LogoBar from "./LogoBar";

const credibilityItems = [
  "B2B Focused",
  "GTM Engineering",
  "ABM & Paid Media",
  "Founder-Led Engagements",
];

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="min-h-[85vh] flex flex-col justify-center section-padding pt-32 pb-8 relative overflow-hidden">
        {/* Subtle background texture */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,hsl(var(--gold)/0.03)_0%,transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,hsl(var(--gold)/0.02)_0%,transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--muted)/0.3)_0%,transparent_70%)]" />
          {/* Subtle particle dots */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.15]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="particles" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="1" fill="hsl(var(--gold))" />
                <circle cx="50" cy="30" r="0.5" fill="hsl(var(--muted-foreground))" />
                <circle cx="80" cy="60" r="0.75" fill="hsl(var(--gold))" />
                <circle cx="30" cy="80" r="0.5" fill="hsl(var(--muted-foreground))" />
                <circle cx="70" cy="90" r="1" fill="hsl(var(--gold))" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#particles)" />
          </svg>
        </div>

        <div className="container-narrow w-full text-center relative z-10">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Demand Ownership for{" "}
            <span className="text-gold">B2B Teams</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            We embed with lean teams to build and own demand systems tied directly to pipeline and revenue.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <Button 
              variant="gold" 
              size="xl" 
              onClick={() => setIsModalOpen(true)}
              className="group"
            >
              Book an Intro
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          {/* Credibility Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-3"
          >
            {credibilityItems.map((item) => (
              <span
                key={item}
                className="text-sm text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Logo Bar */}
      <LogoBar />

      {/* Scheduling Modal */}
      <SchedulingModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
};

export default Hero;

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
      <section className="min-h-[85vh] flex flex-col justify-center section-padding pt-32 pb-12 relative overflow-hidden">
        {/* Subtle molecular/particle background texture */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Soft radial glows */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,hsl(var(--gold)/0.04)_0%,transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_60%,hsl(var(--gold)/0.03)_0%,transparent_45%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,hsl(var(--muted)/0.15)_0%,transparent_60%)]" />
          
          {/* Molecular/particle network pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.12]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="molecular-grid" x="0" y="0" width="140" height="140" patternUnits="userSpaceOnUse">
                {/* Nodes (atoms) - using gold (#FFBF00) and gray (#6B7280) */}
                <circle cx="20" cy="20" r="3" fill="#FFBF00" />
                <circle cx="90" cy="35" r="2" fill="#9CA3AF" />
                <circle cx="55" cy="70" r="3.5" fill="#FFBF00" />
                <circle cx="120" cy="90" r="2" fill="#9CA3AF" />
                <circle cx="35" cy="115" r="3" fill="#FFBF00" />
                <circle cx="125" cy="20" r="1.5" fill="#9CA3AF" />
                
                {/* Connecting lines (bonds) */}
                <line x1="20" y1="20" x2="55" y2="70" stroke="#9CA3AF" strokeWidth="1" opacity="0.5" />
                <line x1="55" y1="70" x2="90" y2="35" stroke="#9CA3AF" strokeWidth="1" opacity="0.5" />
                <line x1="55" y1="70" x2="35" y2="115" stroke="#9CA3AF" strokeWidth="1" opacity="0.5" />
                <line x1="90" y1="35" x2="120" y2="90" stroke="#9CA3AF" strokeWidth="1" opacity="0.5" />
                <line x1="90" y1="35" x2="125" y2="20" stroke="#9CA3AF" strokeWidth="0.8" opacity="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#molecular-grid)" />
          </svg>
        </div>

        <div className="container-narrow w-full text-center relative z-10">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] md:leading-[1.2] mb-8"
          >
            Demand Ownership for{" "}
            <span className="text-gold">B2B Teams</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed"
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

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
      <section className="min-h-[85vh] flex flex-col justify-center section-padding pt-32 pb-12 relative overflow-hidden bg-[#FAFAF8]">
        {/* Layered textured background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Base noise/grain texture */}
          <div 
            className="absolute inset-0 opacity-[0.4]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
          
          {/* Soft warm gradient overlays */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_15%,rgba(255,191,0,0.08)_0%,transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_25%,rgba(255,191,0,0.05)_0%,transparent_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_80%,rgba(255,191,0,0.06)_0%,transparent_45%)]" />
          
          {/* Molecular/particle network pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.18]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="molecular-grid" x="0" y="0" width="160" height="160" patternUnits="userSpaceOnUse">
                {/* Nodes (atoms) - gold and gray */}
                <circle cx="20" cy="20" r="3" fill="#FFBF00" />
                <circle cx="100" cy="40" r="2" fill="#C9CDD3" />
                <circle cx="55" cy="80" r="4" fill="#FFBF00" />
                <circle cx="140" cy="100" r="2" fill="#C9CDD3" />
                <circle cx="35" cy="135" r="3" fill="#FFBF00" />
                <circle cx="145" cy="20" r="1.5" fill="#C9CDD3" />
                <circle cx="115" cy="145" r="2.5" fill="#FFBF00" />
                
                {/* Connecting lines (bonds) */}
                <line x1="20" y1="20" x2="55" y2="80" stroke="#C9CDD3" strokeWidth="1" opacity="0.5" />
                <line x1="55" y1="80" x2="100" y2="40" stroke="#C9CDD3" strokeWidth="1" opacity="0.5" />
                <line x1="55" y1="80" x2="35" y2="135" stroke="#C9CDD3" strokeWidth="1" opacity="0.5" />
                <line x1="100" y1="40" x2="140" y2="100" stroke="#C9CDD3" strokeWidth="1" opacity="0.5" />
                <line x1="100" y1="40" x2="145" y2="20" stroke="#C9CDD3" strokeWidth="0.8" opacity="0.4" />
                <line x1="140" y1="100" x2="115" y2="145" stroke="#C9CDD3" strokeWidth="0.8" opacity="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#molecular-grid)" />
          </svg>
          
          {/* Subtle vignette for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(250,250,248,0.7)_100%)]" />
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

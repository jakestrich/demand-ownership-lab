import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center section-padding pt-32">
      <div className="container-narrow w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Grow Revenue Without Growing Headcount
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
              Demand ownership for B2B teams that need sales to trust marketing again.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="gold" size="xl" asChild>
                <a href="#contact" className="group">
                  Book an Intro
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Trusted by B2B SaaS and life science teams
            </p>
          </motion.div>

          {/* Right: Abstract graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square relative">
              {/* Abstract system graphic */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full max-w-md">
                  {/* Central node */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gold rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-8 h-8 bg-brown rounded-full" />
                  </div>
                  
                  {/* Orbiting nodes */}
                  {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <div
                        className="w-4 h-4 bg-brown/20 rounded-full"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${deg}deg) translateX(120px)`,
                        }}
                      />
                    </motion.div>
                  ))}
                  
                  {/* Connection lines */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                    <circle
                      cx="200"
                      cy="200"
                      r="120"
                      fill="none"
                      stroke="hsl(var(--border))"
                      strokeWidth="1"
                      strokeDasharray="8 8"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="80"
                      fill="none"
                      stroke="hsl(var(--gold))"
                      strokeWidth="2"
                      opacity="0.3"
                    />
                  </svg>
                  
                  {/* Outer ring nodes */}
                  {[30, 90, 150, 210, 270, 330].map((deg, i) => (
                    <motion.div
                      key={`outer-${i}`}
                      className="absolute top-1/2 left-1/2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                    >
                      <div
                        className="w-3 h-3 bg-gold/40 rounded-full"
                        style={{
                          transform: `translate(-50%, -50%) rotate(${deg}deg) translateX(160px)`,
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

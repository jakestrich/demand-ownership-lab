import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const stats = [
  { value: "$50M+", label: "Pipeline Generated" },
  { value: "B2B", label: "SaaS Focus" },
  { value: "GTM", label: "Engineering" },
  { value: "ABM", label: "Specialists" },
];

const clientLogos = [
  "Client Logo 1",
  "Client Logo 2", 
  "Client Logo 3",
  "Client Logo 4",
  "Client Logo 5",
  "Client Logo 6",
];

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center section-padding pt-32 pb-12">
      <div className="container-narrow w-full text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-gold uppercase tracking-widest text-sm font-medium mb-6"
        >
          Growth Bio
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
        >
          Demand Ownership for{" "}
          <span className="text-gold gold-glow">B2B Teams</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
        >
          Grow revenue without growing headcount. We embed with lean teams and own outcomes tied to pipeline and revenue.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <Button variant="gold" size="xl" asChild>
            <a href="#contact" className="group">
              Start a Conversation
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-surface-elevated border border-border rounded-lg px-6 py-4"
            >
              <div className="text-2xl md:text-3xl font-bold text-gold mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Trusted By */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50">
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="h-8 px-4 bg-muted/30 rounded flex items-center justify-center text-xs text-muted-foreground"
              >
                {logo}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

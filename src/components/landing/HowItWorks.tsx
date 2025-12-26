import { motion } from "framer-motion";

const phases = [
  {
    name: "Architect",
    description: "We map your current state, define demand goals, and design the system.",
  },
  {
    name: "Instrument",
    description: "We build tracking, reporting, and data infrastructure for visibility.",
  },
  {
    name: "Activate",
    description: "We launch campaigns and begin generating qualified demand.",
  },
  {
    name: "Calibrate",
    description: "We analyze results and optimize based on real pipeline data.",
  },
  {
    name: "Compound",
    description: "We scale what works and build compounding growth over time.",
  },
];

const HowItWorks = () => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center"
        >
          How It Works
        </motion.h2>

        {/* Desktop: Horizontal timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-border" />
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-gold/30" style={{ width: '100%' }} />

            <div className="grid grid-cols-5 gap-4">
              {phases.map((phase, index) => (
                <motion.div
                  key={phase.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Node */}
                  <div className="w-12 h-12 bg-background border-2 border-gold rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
                    <span className="text-sm font-bold text-gold">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-center mb-2">{phase.name}</h3>
                  <p className="text-sm text-muted-foreground text-center leading-relaxed">
                    {phase.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Vertical timeline */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-border" />

            <div className="space-y-8">
              {phases.map((phase, index) => (
                <motion.div
                  key={phase.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-16"
                >
                  {/* Node */}
                  <div className="absolute left-0 w-12 h-12 bg-background border-2 border-gold rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-gold">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{phase.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {phase.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

import { motion } from "framer-motion";

const phases = [
  {
    name: "Align",
    description: "Define ICP, buying committee, and sales motion within scientific markets.",
  },
  {
    name: "Engineer",
    description: "Build systems that create attribution clarity and signal integrity.",
  },
  {
    name: "Activate",
    description: "Launch inbound and outbound programs tailored to technical buyers.",
  },
  {
    name: "Scale",
    description: "Optimize around pipeline velocity, deal quality, and revenue momentum.",
  },
];

const HowWeWork = () => {
  return (
    <section id="process" className="section-padding bg-gold/5">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            How It <span className="text-gold">Works</span>
          </h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground mb-16 max-w-xl mx-auto"
        >
          A repeatable process to turn biotech demand into trusted pipeline.
        </motion.p>

        {/* Timeline - Horizontal on desktop, vertical on mobile */}
        <div className="hidden lg:flex items-start justify-between relative">
          {/* Connecting line */}
          <div className="absolute top-5 left-0 right-0 h-px bg-border" />
          
          {phases.map((phase, index) => (
            <motion.div
              key={phase.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative flex-1 text-center px-4"
            >
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                <span className="text-sm font-semibold text-foreground">0{index + 1}</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{phase.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {phase.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden space-y-8 relative pl-8">
          {/* Vertical connecting line */}
          <div className="absolute top-0 bottom-0 left-4 w-px bg-border" />
          
          {phases.map((phase, index) => (
            <motion.div
              key={phase.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-8 top-0 w-8 h-8 bg-gold rounded-full flex items-center justify-center z-10">
                <span className="text-sm font-semibold text-foreground">0{index + 1}</span>
              </div>
              <h3 className="text-lg font-semibold mb-1">{phase.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {phase.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;

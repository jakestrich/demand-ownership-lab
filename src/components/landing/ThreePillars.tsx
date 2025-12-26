import { motion } from "framer-motion";
import { BarChart3, Send, Wrench } from "lucide-react";

const pillars = [
  {
    icon: BarChart3,
    title: "Demand Systems",
    description:
      "We own the strategy, channels, and execution that drive qualified pipeline.",
  },
  {
    icon: Send,
    title: "Distribution & Capture",
    description:
      "We build the infrastructure that gets your message in front of buyers and captures intent.",
  },
  {
    icon: Wrench,
    title: "Revenue Infrastructure",
    description:
      "We connect the data, automate the workflows, and enable sales to move faster.",
  },
];

const ThreePillars = () => {
  return (
    <section id="services" className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            What We <span className="text-gold">Own</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background rounded-lg p-8 text-center"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <pillar.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{pillar.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreePillars;

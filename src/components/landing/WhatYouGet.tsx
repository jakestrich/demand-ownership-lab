import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const benefits = [
  {
    title: "Strategic Leadership",
    description:
      "Not just campaign management. Advice across all growth initiatives. We connect to help define strategy.",
  },
  {
    title: "Full-Stack Marketing",
    description:
      "Marketing, engineering, data, and sales expertise all in one engagement.",
  },
  {
    title: "Technical Execution",
    description:
      "We write the scripts, build the workflows, and connect the data—beyond the surface layer.",
  },
  {
    title: "Founder-Level Partnership",
    description:
      "Senior operators at every step of your journey from seed to scale stage.",
  },
];

const WhatYouGet = () => {
  return (
    <section className="section-padding bg-surface-elevated">
      <div className="container-narrow">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center"
        >
          What You <span className="text-gold">Get</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              <CheckCircle className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;

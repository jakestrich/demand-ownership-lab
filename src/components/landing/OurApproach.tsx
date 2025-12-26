import { motion } from "framer-motion";
import { Check } from "lucide-react";

const principles = [
  "Strategy before scale",
  "Decisions made weekly",
  "Embedded with your team",
  "Measured by pipeline, not activity",
  "No vendor sprawl or bloated process",
];

const OurApproach = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center"
        >
          Our Approach
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-lg leading-relaxed text-muted-foreground">
              We do not believe in big bang launches or sprawling marketing programs. 
              We believe in starting with clarity, moving with discipline, and 
              compounding results over time. Our team embeds directly with yours. 
              We operate as an extension of your growth function, not a vendor 
              waiting for instructions.
            </p>
          </motion.div>

          {/* Right: Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <ul className="space-y-4">
              {principles.map((principle, index) => (
                <motion.li
                  key={principle}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-brown" strokeWidth={2.5} />
                  </div>
                  <span className="text-lg font-medium">{principle}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurApproach;

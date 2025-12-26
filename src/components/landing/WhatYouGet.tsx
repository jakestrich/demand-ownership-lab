import { motion } from "framer-motion";
import { Check } from "lucide-react";

const benefits = [
  {
    title: "Strategic Ownership",
    description: "One owner accountable for demand and pipeline momentum.",
  },
  {
    title: "Hands-On Execution",
    description: "Channels run, systems built, changes shipped. No junior handoffs.",
  },
  {
    title: "Sales Confidence",
    description: "Clean signals and clear attribution sales can trust.",
  },
  {
    title: "Founder-Level Partnership",
    description: "We operate as an extension of your leadership team.",
  },
  {
    title: "A Real Alternative to Hiring",
    description: "Senior execution without the cost or risk of hiring and stacking agencies.",
  },
];

const WhatYouGet = () => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            What You <span className="text-gold">Get</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-6 h-6 bg-gold/10 rounded-full flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;

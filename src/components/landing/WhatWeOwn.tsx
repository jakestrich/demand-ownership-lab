import { motion } from "framer-motion";
import { Globe, Megaphone, Settings } from "lucide-react";

const pillars = [
  {
    icon: Globe,
    title: "Web Design + SEO / AIO",
    description:
      "We own your digital presence. From conversion-focused design to organic visibility, we build the foundation that drives inbound demand.",
  },
  {
    icon: Megaphone,
    title: "Paid Media + ABM",
    description:
      "We own your paid acquisition. Multi-channel campaigns targeting your ideal accounts with messaging that converts to pipeline.",
  },
  {
    icon: Settings,
    title: "GTM Engineering",
    description:
      "We own your growth infrastructure. CRM workflows, data pipelines, and automation that connect marketing activity to revenue outcomes.",
  },
];

const WhatWeOwn = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6 text-center"
        >
          What We Own
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto"
        >
          These are not services. These are accountability boundaries. We take full ownership of outcomes in each domain.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <pillar.icon className="w-7 h-7 text-brown" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-4">{pillar.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeOwn;

import { motion } from "framer-motion";
import { Settings, Target, TrendingUp } from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Demand Generation",
    shortDescription: "Full-funnel growth programs built for scientific buyers and long enterprise cycles.",
    description:
      "We own demand execution end-to-end for life sciences companies. From paid acquisition to lifecycle and ABM, every program is optimized for pipeline quality, deal velocity, and revenue momentum.",
    capabilities: [
      "Paid media targeting niche scientific audiences",
      "ABM for lab and enterprise accounts",
      "Lifecycle programs for technical buyers",
      "Content amplification for thought leadership",
    ],
  },
  {
    icon: Settings,
    title: "GTM Systems & Attribution",
    shortDescription: "Clean systems that create sales trust in regulated environments.",
    description:
      "We build and own the technical foundation that connects marketing activity to sales outcomes in biotech. Clean data, reliable attribution, and systems commercial teams actually trust.",
    capabilities: [
      "CRM architecture for biotech sales cycles",
      "Attribution models tied to pipeline",
      "Lifecycle logic and lead routing",
      "Data enrichment and signal tracking",
    ],
  },
  {
    icon: TrendingUp,
    title: "Signal-Driven Outbound",
    shortDescription: "Outbound engineered for high-trust scientific markets.",
    description:
      "We design outbound motions for complex life sciences environments where timing, relevance, and scientific credibility matter. Powered by intent signals, enrichment, and tight alignment with sales.",
    capabilities: [
      "ICP development for life sciences verticals",
      "Intent-driven prospecting",
      "Scientific persona targeting",
      "Sales enablement alignment",
    ],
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Life Sciences <span className="text-gold">Growth Engine</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A focused system designed for complex scientific sales environments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background rounded-lg p-8 border border-transparent hover:border-gold hover:shadow-lg transition-all duration-300 ease-out"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-6">
                <pillar.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{pillar.title}</h3>
              <p className="text-gold text-sm font-medium mb-3">{pillar.shortDescription}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {pillar.description}
              </p>
              <ul className="space-y-2">
                {pillar.capabilities.map((capability) => (
                  <li key={capability} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    {capability}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
           <span className="text-foreground font-medium">Engineer the system</span>
          <span className="mx-2 text-gold">→</span>
          <span className="text-foreground font-medium">Reach the right scientists</span>
          <span className="mx-2 text-gold">→</span>
          <span className="text-foreground font-medium">Generate trusted pipeline</span>
        </motion.p>
      </div>
    </section>
  );
};

export default ThreePillars;

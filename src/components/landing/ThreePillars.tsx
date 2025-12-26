import { motion } from "framer-motion";
import { Globe, Settings, TrendingUp, Check } from "lucide-react";

const pillars = [
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    description:
      "Full-funnel performance marketing that drives pipeline. From demand generation and paid acquisition to lifecycle marketing and ABM campaigns.",
    items: [
      "Performance Marketing",
      "Paid Acquisition",
      "Lifecycle Campaigns",
      "ABM Strategy",
    ],
  },
  {
    icon: Settings,
    title: "GTM Engineering",
    description:
      "Building the technical infrastructure that powers modern go-to-market. Clay workflows, HubSpot automation, and sales-marketing alignment.",
    items: [
      "Clay Workflows",
      "HubSpot Automation",
      "Marketing & Sales Ops",
      "Data Enrichment",
    ],
  },
  {
    icon: Globe,
    title: "Product-Led Marketing",
    description:
      "Infusing PLG principles into your marketing strategy. Drive self-serve, reduce CAC, and create viral loops for organic growth.",
    items: [
      "PLG Strategy",
      "Activation Optimization",
      "Viral Mechanics",
      "Self-Serve Funnels",
    ],
  },
];

const ThreePillars = () => {
  return (
    <section id="services" className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Three Pillars of{" "}
            <span className="text-gold">Scalable Growth</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive approach that combines performance marketing, automation, and
            data-driven strategies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface-elevated border border-border rounded-xl p-8 card-glow"
            >
              <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                <pillar.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gold">{pillar.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {pillar.description}
              </p>
              <ul className="space-y-3">
                {pillar.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreePillars;

import { motion } from "framer-motion";
import { TrendingUp, Settings, Signal } from "lucide-react";

const pillars = [
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    shortDescription: "Full-funnel demand generation tied to pipeline.",
    description:
      "We own demand execution end to end, from paid acquisition to lifecycle and ABM campaigns, optimizing for pipeline quality and momentum.",
    focusAreas: [
      "Performance marketing",
      "Paid acquisition (Google, LinkedIn)",
      "Lifecycle campaigns",
      "ABM strategy",
    ],
  },
  {
    icon: Settings,
    title: "GTM Engineering",
    shortDescription: "The infrastructure that makes growth measurable and scalable.",
    description:
      "We build and maintain the systems that connect marketing activity to sales outcomes with clean data, reliable attribution, and clear visibility.",
    focusAreas: [
      "HubSpot automation",
      "Marketing and sales ops",
      "Attribution and reporting",
      "Data enrichment",
    ],
  },
  {
    icon: Signal,
    title: "Revenue Signals",
    shortDescription: "Turning marketing output into signals sales actually trusts.",
    description:
      "We focus on the quality and credibility of what marketing sends to sales so teams know what to act on and why.",
    focusAreas: [
      "Lead quality definition and scoring",
      "Funnel and pipeline diagnostics",
      "Marketing-to-sales handoff refinement",
      "Sales feedback loops",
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
            Three Pillars of <span className="text-gold">Demand Ownership</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive approach combining growth marketing, GTM engineering, and revenue signals to build pipeline sales actually trusts.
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
              className="bg-background rounded-lg p-8"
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
                {pillar.focusAreas.map((area) => (
                  <li key={area} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    {area}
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
          Generate demand → engineer the system → create trusted signals
        </motion.p>
      </div>
    </section>
  );
};

export default ThreePillars;

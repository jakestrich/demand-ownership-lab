import { motion } from "framer-motion";
import { Settings, Target, TrendingUp } from "lucide-react";

const pillars = [
  {
    icon: Settings,
    title: "GTM Engineering",
    shortDescription: "The infrastructure that makes demand measurable, trustworthy, and scalable.",
    description:
      "We build and own the technical foundation that connects marketing activity to sales outcomes. Clean data, reliable attribution, and systems sales teams actually trust.",
    capabilities: [
      "Clay & AI-powered GTM workflows",
      "CRM automation & integrations",
      "Marketing & sales operations alignment",
      "Data enrichment & routing logic",
    ],
  },
  {
    icon: Target,
    title: "Outbound Lead Generation",
    shortDescription: "Targeted outbound built on real signals, not generic lists.",
    description:
      "We design outbound motions that work in complex B2B environments where timing, relevance, and credibility matter. Outbound is powered by intent signals, enrichment, and tight alignment with sales — not volume-based outreach.",
    capabilities: [
      "ICP definition & account targeting",
      "Signal-based outbound (intent, activity, fit)",
      "SDR workflows & sequencing strategy",
      "Lead scoring, routing, and sales handoff",
      "Feedback loops between sales and demand",
    ],
  },
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    shortDescription: "Full-funnel performance marketing tied directly to pipeline.",
    description:
      "We own demand execution end-to-end — from paid acquisition to lifecycle and ABM — optimizing for pipeline quality, velocity, and revenue momentum.",
    capabilities: [
      "Performance & paid media management",
      "ABM strategy & execution",
      "Email & lifecycle workflows",
      "Forecasting, reporting, & analytics",
      "Landing pages and website design/development",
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
            A comprehensive approach that engineers the system, creates trusted signals, and generates demand sales actually trusts.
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
          <span className="text-foreground font-medium">Create trusted signals</span>
          <span className="mx-2 text-gold">→</span>
          <span className="text-foreground font-medium">Generate demand</span>
        </motion.p>
      </div>
    </section>
  );
};

export default ThreePillars;

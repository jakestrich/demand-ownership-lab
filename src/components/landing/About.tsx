import { motion } from "framer-motion";
import { Rocket, Users, Settings } from "lucide-react";

const icps = [
  {
    icon: Rocket,
    title: "Founder Scaling Without Adding Headcount",
    bullets: [
      "Post-PMF and growing fast",
      "Need demand without a marketing hire",
      "Want accountability, not advice",
    ],
  },
  {
    icon: Users,
    title: "Head of Marketing Who Needs Sales Trust",
    bullets: [
      "Inherited scattered demand efforts",
      "Sales team is skeptical",
      "Need pipeline, not activity metrics",
    ],
  },
  {
    icon: Settings,
    title: "GTM Leader Fixing a Fragmented Stack",
    bullets: [
      "Tools everywhere, systems nowhere",
      "Data silos blocking decisions",
      "Ready to consolidate and own",
    ],
  },
];

const About = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Is Growth Bio for You?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {icps.map((icp, index) => (
            <motion.div
              key={icp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background rounded-lg p-8"
            >
              <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center mb-5">
                <icp.icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold mb-4">{icp.title}</h3>
              <ul className="space-y-2">
                {icp.bullets.map((bullet) => (
                  <li key={bullet} className="text-sm text-muted-foreground">
                    {bullet}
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

export default About;

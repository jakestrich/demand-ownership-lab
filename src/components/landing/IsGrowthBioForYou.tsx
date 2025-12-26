import { motion } from "framer-motion";
import { Rocket, Target, TrendingUp } from "lucide-react";

const icps = [
  {
    icon: Rocket,
    title: "Founder-Led B2B Teams Post-PMF",
    description:
      "You have product-market fit but lack the internal capacity to build demand at scale. You need a partner who can own outcomes, not just execute tasks.",
  },
  {
    icon: Target,
    title: "Heads of Growth Inheriting Scattered Efforts",
    description:
      "You joined a team with fragmented campaigns and no clear demand strategy. You need someone to consolidate and systematize before you can scale.",
  },
  {
    icon: TrendingUp,
    title: "Revenue Leaders Needing Predictable Pipeline",
    description:
      "You need marketing to generate pipeline your sales team can trust. No more vanity metrics. No more guessing what works.",
  },
];

const IsGrowthBioForYou = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center"
        >
          Is Growth Bio for You?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {icps.map((icp, index) => (
            <motion.div
              key={icp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background p-8 rounded-lg"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-6">
                <icp.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-4">{icp.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {icp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IsGrowthBioForYou;

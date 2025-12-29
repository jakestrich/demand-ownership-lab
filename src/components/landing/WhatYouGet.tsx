import { motion } from "framer-motion";
import { Target, Wrench, TrendingUp, Users, Scale } from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "Strategic Ownership",
    description: "One owner accountable for demand and pipeline momentum.",
  },
  {
    icon: Wrench,
    title: "Hands-On Execution",
    description: "Channels run, systems built, changes shipped.",
  },
  {
    icon: TrendingUp,
    title: "Sales Confidence",
    description: "Clean signals and clear attribution sales can trust.",
  },
  {
    icon: Users,
    title: "Founder-Level Partnership",
    description: "We operate as an extension of your leadership team.",
  },
  {
    icon: Scale,
    title: "Alternative to Hiring",
    description: "Senior execution without the cost or risk of stacking agencies.",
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.slice(0, 3).map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-5 rounded-lg border border-border/50 bg-surface-light hover:border-gold/30 transition-colors"
            >
              <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-colors">
                <benefit.icon className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 max-w-2xl mx-auto">
          {benefits.slice(3).map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index + 3) * 0.1 }}
              className="group p-5 rounded-lg border border-border/50 bg-surface-light hover:border-gold/30 transition-colors"
            >
              <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-colors">
                <benefit.icon className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;

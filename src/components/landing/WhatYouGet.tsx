import { motion } from "framer-motion";

const checklist = [
  { icon: "✓", text: "Strategy before scale" },
  { icon: "⚙️", text: "Weekly decisions, not quarterly reviews" },
  { icon: "🤝", text: "Embedded with your team" },
  { icon: "📈", text: "Measured by pipeline, not activity" },
  { icon: "✓", text: "No vendor sprawl" },
];

const WhatYouGet = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-gold">Approach</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              We work as an extension of your team, not a vendor on the sidelines. 
              Every engagement is structured around weekly decisions and measurable outcomes. 
              No long discovery phases. No bloated process. Just focused execution 
              tied to pipeline and revenue.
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
              {checklist.map((item) => (
                <li key={item.text} className="flex items-center gap-4">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-foreground">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;

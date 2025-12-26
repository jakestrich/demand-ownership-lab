import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Deep dive into your business, ICP, and current growth metrics.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "Build a custom growth roadmap aligned to your goals and resources.",
  },
  {
    number: "03",
    title: "Execute",
    description: "Implement campaigns, workflows, and infrastructure together.",
  },
  {
    number: "04",
    title: "Scale",
    description: "Optimize, iterate, and build systems that compound over time.",
  },
];

const HowWeWork = () => {
  return (
    <section id="process" className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How We <span className="text-gold">Work Together</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A structured approach to driving predictable, scalable growth.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gold text-brown rounded-xl p-6 relative overflow-hidden"
            >
              <div className="text-5xl font-bold opacity-20 absolute top-4 right-4">
                {step.number}
              </div>
              <div className="relative z-10">
                <div className="text-lg font-bold mb-1">{step.number}</div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-brown-light text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;

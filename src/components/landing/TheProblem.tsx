import { motion } from "framer-motion";

const problems = [
  "No clear demand owner",
  "Decisions made without reliable data",
  "Activity without pipeline impact",
  "Small teams spread too thin",
];

const TheProblem = () => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center max-w-3xl mx-auto"
        >
          The Problem Is Not Effort. It Is Ownership.
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={problem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 border border-border rounded-lg text-center"
            >
              <p className="font-medium text-lg">{problem}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-block bg-gold/10 px-6 py-4 rounded-lg">
            <p className="text-muted-foreground italic">
              "Growth Bio brought clarity to our demand generation. For the first time, we know exactly what is working and why."
            </p>
            <p className="text-sm font-medium mt-3">Head of Marketing, B2B SaaS</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TheProblem;

import { motion } from "framer-motion";

const problems = [
  "Activity without accountability",
  "Tools without systems",
  "Reporting without decisions",
  "Marketing sales doesn't trust",
];

const TheProblem = () => {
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
            The problem isn't effort. It's <span className="text-gold">ownership</span>.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={problem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-secondary rounded-lg"
            >
              <p className="text-foreground font-medium">{problem}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TheProblem;

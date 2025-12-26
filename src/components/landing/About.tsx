import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="section-padding bg-neutral text-brown">
      <div className="container-narrow text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-brown"
        >
          Proven Experience.{" "}
          <span className="text-gold">Founder Focused.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-brown-light max-w-3xl mx-auto leading-relaxed"
        >
          We work exclusively with B2B teams ready to scale. Our expertise in demand generation, 
          ABM, and GTM engineering means we understand the meticulous execution required to win 
          in competitive markets. As operators, we bridge marketing, data, and sales to bring 
          a holistic approach to your growth challenges.
        </motion.p>
      </div>
    </section>
  );
};

export default About;

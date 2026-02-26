import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "They came in, built the system, and now we have pipeline we can actually trust.",
    author: "VP of Marketing",
    company: "Series B Biotech",
  },
  {
    quote: "For the first time, sales and marketing are working from the same playbook.",
    author: "Founder & CEO",
    company: "Life Science Tools Company",
  },
  {
    quote: "No fluff. No decks. Just execution that moved the needle.",
    author: "Head of Growth",
    company: "Biotech Platform",
  },
];

const Testimonials = () => {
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
            What Teams <span className="text-gold">Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-secondary rounded-lg p-8"
            >
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-medium text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

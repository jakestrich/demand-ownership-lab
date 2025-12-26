import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Growth Bio gave us the clarity we lacked. Within 90 days, our pipeline doubled and sales finally trusted our numbers.",
    author: "VP of Marketing",
    company: "Series B SaaS",
  },
  {
    quote: "No fluff, no wasted cycles. They understood our constraints and delivered outcomes that mattered.",
    author: "Founder & CEO",
    company: "Life Science Startup",
  },
  {
    quote: "They embedded with our team like a true partner. The results spoke for themselves.",
    author: "Head of Growth",
    company: "B2B Platform",
  },
  {
    quote: "Finally, a partner who cares about pipeline as much as we do. Measurable impact from month one.",
    author: "CRO",
    company: "Healthcare Tech",
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center"
        >
          What Our Partners Say
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-secondary p-8 rounded-lg"
            >
              <p className="text-lg leading-relaxed mb-6 italic text-muted-foreground">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-semibold">{testimonial.author}</p>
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

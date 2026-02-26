import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How are you incorporating AI?",
    answer:
      "We use AI where it meaningfully improves speed, signal quality, and decision-making across life sciences GTM. That includes enrichment, analysis, pattern detection, and workflow automation. AI supports the system, but human judgment owns the decisions.",
  },
  {
    question: "Do you require long-term contracts?",
    answer:
      "No. Engagements are month-to-month. Trust is earned through pipeline results, not locked in through contracts.",
  },
  {
    question: "What's your pricing structure?",
    answer:
      "Pricing is retainer-based and reflects ownership of your biotech growth engine, not hours. Most engagements fall between mid to high four figures depending on scope and complexity.",
  },
  {
    question: "Can you deliver on our creative or brand needs?",
    answer:
      "Yes, within the context of demand. We design and iterate on landing pages, ad creative, and scientific messaging needed to drive pipeline. Full brand overhauls are typically out of scope.",
  },
  {
    question: "I'm a head of growth. Will your team replace my job?",
    answer:
      "No. We partner with heads of growth, not replace them. Our role is to extend your capacity and own execution across your life sciences GTM without adding headcount.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Frequently Asked <span className="text-gold">Questions</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground hover:text-gold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;

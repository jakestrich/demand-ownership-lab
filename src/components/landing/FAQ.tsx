import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "How are you incorporating AI?",
    answer:
      "We use AI to accelerate research, personalize outreach at scale, and improve campaign optimization. AI enhances our process but does not replace strategic thinking or human judgment.",
  },
  {
    question: "Do you require long-term contracts?",
    answer:
      "We typically work on month-to-month engagements after an initial 90-day period. Our goal is to earn your trust through results, not lock you into lengthy agreements.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "Pricing varies based on scope and engagement tier. We offer full-funnel management, platform-specific execution, and strategic advisory. Contact us for a tailored proposal.",
  },
  {
    question: "Can you handle creative or brand work?",
    answer:
      "We focus on demand generation and GTM execution. For brand strategy or large creative projects, we partner with specialized agencies and ensure alignment with your demand goals.",
  },
  {
    question: "Will this replace my head of growth role?",
    answer:
      "No. We complement internal teams by providing execution capacity and specialized expertise. We work best alongside ambitious growth leaders who need a trusted partner to scale.",
  },
];

const FAQ = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center"
        >
          Frequently Asked Questions
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left text-lg font-medium hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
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

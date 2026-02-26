import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SchedulingModal from "./SchedulingModal";

const ContactCTA = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="contact" className="section-padding bg-hero-bg relative overflow-hidden">
        {/* Gradient overlay matching Hero */}
        <div className="absolute inset-0 bg-gradient-to-br from-hero-gradient-start via-hero-gradient-mid to-hero-gradient-end opacity-90" />
        
        <div className="container-narrow text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-hero-text">
              Let's Build Pipeline Your Commercial Team Can <span className="text-gold">Trust</span>
            </h2>
            <p className="text-lg text-hero-text-muted mb-10 max-w-xl mx-auto">
              No long contracts. No generic agencies. Just biotech growth, owned.
            </p>
            <Button 
              variant="gold" 
              size="xl" 
              onClick={() => setIsModalOpen(true)}
              className="group"
            >
              Book an Intro
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </section>

      <SchedulingModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
};

export default ContactCTA;

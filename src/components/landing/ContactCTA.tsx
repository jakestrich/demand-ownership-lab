import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Mail, Clock, ArrowRight } from "lucide-react";
import logo from "@/assets/growthbio-logo.png";
import { useState } from "react";
import { toast } from "sonner";

const ContactCTA = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll be in touch soon.");
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-surface border-t border-border">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img src={logo} alt="Growth Bio" className="h-10 mb-8" />
            <p className="text-gold uppercase tracking-widest text-sm font-medium mb-4">
              Get Started
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Build Your Growth Engine
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Ready to stop guessing and start growing? Tell us about your business, 
              and we'll show you exactly how we can help.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email us directly</p>
                  <p className="font-medium">hello@growth.bio</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Response time</p>
                  <p className="font-medium">Within 24 business hours</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Your Name
                </label>
                <Input
                  placeholder="John Davis"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-surface-elevated border-border"
                  required
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="john@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-surface-elevated border-border"
                  required
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Company Name
                </label>
                <Input
                  placeholder="Acme Inc."
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="bg-surface-elevated border-border"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Tell us about your goals
                </label>
                <Textarea
                  placeholder="What are you looking to achieve?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-surface-elevated border-border min-h-[120px]"
                  required
                />
              </div>
              <Button variant="gold" size="xl" className="w-full group">
                Send Message
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;

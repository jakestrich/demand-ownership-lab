import { useState } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/growthbio-logo.png";
import SchedulingModal from "./SchedulingModal";

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container-narrow section-padding !py-4 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <img src={logo} alt="Growth Bio" className="h-8 md:h-10" />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="#process" className="hover:text-foreground transition-colors">Process</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </nav>
          <Button variant="gold" size="lg" onClick={() => setIsModalOpen(true)}>
            Book an Intro
          </Button>
        </div>
      </header>

      <SchedulingModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
};

export default Header;

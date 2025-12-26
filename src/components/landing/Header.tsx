import { Button } from "@/components/ui/button";
import logo from "@/assets/growthbio-logo.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container-narrow section-padding !py-4 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <img src={logo} alt="Growth Bio" className="h-8 md:h-10" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#process" className="hover:text-foreground transition-colors">Process</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </nav>
        <Button variant="gold" size="lg" asChild>
          <a href="#contact">Get Started</a>
        </Button>
      </div>
    </header>
  );
};

export default Header;

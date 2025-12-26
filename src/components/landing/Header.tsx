import { Button } from "@/components/ui/button";
import logo from "@/assets/growthbio-logo.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-narrow section-padding !py-4 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <img src={logo} alt="Growth Bio" className="h-8 md:h-10" />
        </a>
        <Button variant="gold" size="lg" asChild>
          <a href="#contact">Book an Intro</a>
        </Button>
      </div>
    </header>
  );
};

export default Header;

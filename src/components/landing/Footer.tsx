import { Link } from "react-router-dom";
import logo from "@/assets/growthbio-logo.png";
import { Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-padding !py-8 border-t border-border">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <img src={logo} alt="Growth Bio" className="h-8" />

          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <a
              href="https://linkedin.com/company/growthbio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <span className="text-sm text-muted-foreground">
              © {currentYear} Growth Bio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { motion } from "framer-motion";
import benchlingLogo from "@/assets/logos/benchling-new.png";
import beehiivLogo from "@/assets/logos/beehiiv.svg";
import albertLogo from "@/assets/logos/albert.png";
import ganymedeLogo from "@/assets/logos/ganymede.png";
import flatironLogo from "@/assets/logos/flatiron.png";
import tukiHealthLogo from "@/assets/logos/tuki-health.png";
import cytenaLogo from "@/assets/logos/cytena.jpg";
import twistBioscienceLogo from "@/assets/logos/twist-bioscience.png";
import teamsenseLogo from "@/assets/logos/teamsense.jpg";

const logos = [
  { name: "Benchling", src: benchlingLogo },
  { name: "Beehiiv", src: beehiivLogo },
  { name: "Albert", src: albertLogo },
  { name: "Ganymede", src: ganymedeLogo },
  { name: "Flatiron", src: flatironLogo },
  { name: "Tuki Health", src: tukiHealthLogo },
  { name: "Cytena", src: cytenaLogo },
  { name: "Twist Bioscience", src: twistBioscienceLogo },
  { name: "TeamSense", src: teamsenseLogo },
];

const LogoBar = () => {
  return (
    <div className="w-full py-6 bg-secondary/30">
      <p className="text-xs text-muted-foreground uppercase tracking-widest text-center mb-4">
        Trusted by teams at:
      </p>
      <div className="overflow-hidden group">
        <motion.div
        className="flex gap-16 md:gap-20 items-center group-hover:[animation-play-state:paused]"
        animate={{
          x: [0, -1000],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 35,
            ease: "linear",
          },
        }}
      >
        {/* Duplicate the logos for seamless scrolling */}
        {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 grayscale opacity-[0.55] transition-opacity duration-300"
          >
            <img 
              src={logo.src} 
              alt={logo.name} 
              className={`h-5 md:h-7 w-auto object-contain ${logo.name === "Benchling" ? "max-w-[90px] md:max-w-[110px]" : ""}`}
            />
          </div>
        ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LogoBar;

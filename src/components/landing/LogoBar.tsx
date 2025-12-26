import { motion } from "framer-motion";
import benchlingLogo from "@/assets/logos/benchling.png";
import beehiivLogo from "@/assets/logos/beehiiv.svg";
import albertLogo from "@/assets/logos/albert.png";
import ganymedeLogo from "@/assets/logos/ganymede.png";
import flatironLogo from "@/assets/logos/flatiron.png";

const logos = [
  { name: "Benchling", src: benchlingLogo },
  { name: "Beehiiv", src: beehiivLogo },
  { name: "Albert", src: albertLogo },
  { name: "Ganymede", src: ganymedeLogo },
  { name: "Flatiron", src: flatironLogo },
];

const LogoBar = () => {
  return (
    <div className="w-full overflow-hidden py-8 bg-secondary/50">
      <motion.div
        className="flex gap-20 items-center"
        animate={{
          x: [0, -1200],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear",
          },
        }}
      >
        {/* Duplicate the logos for seamless scrolling */}
        {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
          >
            <img 
              src={logo.src} 
              alt={logo.name} 
              className={`h-6 md:h-8 w-auto object-contain ${logo.name === "Benchling" ? "max-w-[100px] md:max-w-[120px]" : ""}`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default LogoBar;

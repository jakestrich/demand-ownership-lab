
import benchlingLogo from "@/assets/logos/benchling.png";
import beehiivLogo from "@/assets/logos/beehiiv.png";
import albertLogo from "@/assets/logos/albert.png";
import ganymedeLogo from "@/assets/logos/ganymede.png";
import flatironLogo from "@/assets/logos/flatiron.png";
import cytenaLogo from "@/assets/logos/cytena.png";
import twistBioscienceLogo from "@/assets/logos/twist-bioscience.png";
import teamsenseLogo from "@/assets/logos/teamsense.png";

const logos = [
  { name: "Benchling", src: benchlingLogo },
  { name: "Beehiiv", src: beehiivLogo },
  { name: "Albert", src: albertLogo },
  { name: "Ganymede", src: ganymedeLogo },
  { name: "Flatiron", src: flatironLogo },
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
      <div className="overflow-hidden">
        <div className="flex gap-16 md:gap-20 items-center animate-marquee hover:[animation-play-state:paused]">
          {/* Duplicate the logos for seamless scrolling */}
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex-shrink-0 grayscale opacity-[0.55] transition-opacity duration-300"
            >
              <img 
                src={logo.src} 
                alt={logo.name} 
                className="h-5 md:h-7 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoBar;

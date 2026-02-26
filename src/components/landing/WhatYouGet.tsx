import { useState } from "react";
import { motion } from "framer-motion";
import { Target, Wrench, TrendingUp, Users, Scale } from "lucide-react";

type IconType = "target" | "wrench" | "trending" | "users" | "scale";

const benefits = [
  {
    icon: Target,
    iconType: "target" as IconType,
    title: "Strategic Ownership",
    description: "A senior-led growth partner accountable for pipeline outcomes.",
  },
  {
    icon: Wrench,
    iconType: "wrench" as IconType,
    title: "Scientific Market Fluency",
    description: "Deep understanding of life sciences buyers and lab procurement.",
  },
  {
    icon: TrendingUp,
    iconType: "trending" as IconType,
    title: "Systems That Sales Trust",
    description: "Attribution and signals that withstand executive scrutiny.",
  },
  {
    icon: Users,
    iconType: "users" as IconType,
    title: "Hands-On Execution",
    description: "No outsourcing. No junior handoffs.",
  },
  {
    icon: Scale,
    iconType: "scale" as IconType,
    title: "A True Growth Partner",
    description: "Long-term alignment with venture-backed growth goals.",
  },
];

interface IconWrapperProps {
  icon: typeof Target;
  iconType: IconType;
  isHovered: boolean;
}

const IconWrapper = ({ icon: Icon, iconType, isHovered }: IconWrapperProps) => {
  const getIconAnimation = () => {
    if (!isHovered) return "";
    
    switch (iconType) {
      case "target":
        return ""; // Target uses arrow overlay instead
      case "wrench":
        return "animate-tighten";
      case "trending":
        return "animate-draw-up";
      case "users":
        return "animate-shake";
      case "scale":
        return "animate-sway";
      default:
        return "";
    }
  };

  return (
    <div className="relative w-5 h-5">
      <Icon 
        className={`w-5 h-5 text-gold transition-transform duration-300 motion-reduce:transform-none ${getIconAnimation()}`} 
      />
      
      {/* Target: Arrow hitting bullseye */}
      {iconType === "target" && isHovered && (
        <div className="absolute -top-1 -left-1 w-2 h-2 animate-arrow-hit">
          <svg viewBox="0 0 24 24" className="w-full h-full text-gold fill-current">
            <path d="M12 2L8 6h3v6H5V9l-4 4 4 4v-3h6v6H8l4 4 4-4h-3v-6h6v3l4-4-4-4v3h-6V6h3l-4-4z" />
          </svg>
        </div>
      )}
      
      {/* Users: Hair on fire effect */}
      {iconType === "users" && isHovered && (
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-0.5">
          <div className="w-1 h-2 bg-gradient-to-t from-gold to-orange-400 rounded-full animate-flicker" style={{ animationDelay: "0ms" }} />
          <div className="w-1.5 h-3 bg-gradient-to-t from-gold to-orange-500 rounded-full animate-flicker" style={{ animationDelay: "100ms" }} />
          <div className="w-1 h-2 bg-gradient-to-t from-gold to-orange-400 rounded-full animate-flicker" style={{ animationDelay: "200ms" }} />
        </div>
      )}
    </div>
  );
};

const WhatYouGet = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            What You <span className="text-gold">Get</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.slice(0, 3).map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-5 rounded-lg border border-border/50 bg-surface-light hover:border-gold/30 transition-colors"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex(null)}
              tabIndex={0}
            >
              <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-colors">
                <IconWrapper 
                  icon={benefit.icon} 
                  iconType={benefit.iconType} 
                  isHovered={hoveredIndex === index} 
                />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 max-w-2xl mx-auto">
          {benefits.slice(3).map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index + 3) * 0.1 }}
              className="group p-5 rounded-lg border border-border/50 bg-surface-light hover:border-gold/30 transition-colors"
              onMouseEnter={() => setHoveredIndex(index + 3)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(index + 3)}
              onBlur={() => setHoveredIndex(null)}
              tabIndex={0}
            >
              <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-colors">
                <IconWrapper 
                  icon={benefit.icon} 
                  iconType={benefit.iconType} 
                  isHovered={hoveredIndex === index + 3} 
                />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;

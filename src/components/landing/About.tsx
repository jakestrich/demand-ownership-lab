import { motion } from "framer-motion";
import { Rocket, Users, Settings } from "lucide-react";
import { useState } from "react";

const icps = [
  {
    icon: Rocket,
    title: "Biotech Founder Scaling Commercial Operations",
    bullets: [
      "Post-Series A and ready to grow commercially",
      "Need demand without a full marketing hire",
      "Want pipeline accountability, not activity reports",
    ],
    iconType: "rocket" as const,
  },
  {
    icon: Users,
    title: "Marketing Lead Bridging Science and Sales",
    bullets: [
      "Inherited scattered demand in a regulated market",
      "Commercial team is skeptical of marketing",
      "Need pipeline that withstands executive scrutiny",
    ],
    iconType: "users" as const,
  },
  {
    icon: Settings,
    title: "Commercial Leader Unifying a Fragmented Stack",
    bullets: [
      "Tools everywhere, systems nowhere",
      "Data silos blocking go-to-market decisions",
      "Ready to consolidate and own the growth engine",
    ],
    iconType: "gear" as const,
  },
];

const IconWrapper = ({ 
  icon: Icon, 
  iconType, 
  isHovered 
}: { 
  icon: typeof Rocket; 
  iconType: "rocket" | "users" | "gear";
  isHovered: boolean;
}) => {
  const getIconClasses = () => {
    const base = "w-5 h-5 text-gold transition-transform duration-200 motion-reduce:transform-none";
    
    if (!isHovered) return base;
    
    switch (iconType) {
      case "rocket":
        return `${base} -translate-y-3 rotate-[8deg]`;
      case "users":
        return `${base} animate-[shake_0.4s_ease-in-out]`;
      case "gear":
        return `${base} animate-[spin_3s_linear_infinite]`;
      default:
        return base;
    }
  };

  return (
    <div className="relative">
      <Icon className={getIconClasses()} strokeWidth={1.5} />
      {/* Rocket exhaust effect */}
      {iconType === "rocket" && isHovered && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-2 bg-gold/40 rounded-full animate-pulse motion-reduce:hidden" />
      )}
      {/* Stress lines for users icon */}
      {iconType === "users" && isHovered && (
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-0.5 motion-reduce:hidden">
          <div className="w-0.5 h-1.5 bg-gold/50 rounded-full animate-fade-in" style={{ transform: 'rotate(-15deg)' }} />
          <div className="w-0.5 h-1.5 bg-gold/50 rounded-full animate-fade-in" style={{ transform: 'rotate(15deg)' }} />
        </div>
      )}
    </div>
  );
};

const About = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Is Growth Bio for You?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {icps.map((icp, index) => (
            <motion.div
              key={icp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background rounded-lg p-8 border-2 border-transparent hover:border-gold hover:shadow-lg hover:-translate-y-1 transition-all duration-200 ease-out focus-within:border-gold focus-within:shadow-lg focus-within:-translate-y-1 motion-reduce:transform-none"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex(null)}
              tabIndex={0}
            >
              <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center mb-5">
                <IconWrapper 
                  icon={icp.icon} 
                  iconType={icp.iconType} 
                  isHovered={hoveredIndex === index} 
                />
              </div>
              <h3 className="text-lg font-semibold mb-4">{icp.title}</h3>
              <ul className="space-y-2">
                {icp.bullets.map((bullet) => (
                  <li key={bullet} className="text-sm text-muted-foreground">
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

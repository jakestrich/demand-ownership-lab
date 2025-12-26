import { motion } from "framer-motion";

// Placeholder company names - these would be replaced with actual client logos
const companies = [
  "TechCorp",
  "DataFlow",
  "CloudBase",
  "Innovate",
  "ScaleUp",
  "GrowthLab",
  "PipelineHQ",
  "RevenueOS",
];

const LogoBar = () => {
  return (
    <div className="w-full overflow-hidden py-8 bg-secondary/50">
      <motion.div
        className="flex gap-16 items-center"
        animate={{
          x: [0, -1920],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {/* Duplicate the logos for seamless scrolling */}
        {[...companies, ...companies, ...companies].map((company, index) => (
          <div
            key={`${company}-${index}`}
            className="flex-shrink-0 text-muted-foreground/50 font-semibold text-lg tracking-wide grayscale opacity-60 hover:opacity-100 transition-opacity"
          >
            {company}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default LogoBar;

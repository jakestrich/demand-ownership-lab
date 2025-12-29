import { motion } from "framer-motion";
import { Settings, Target, TrendingUp } from "lucide-react";

import hubspotLogo from "@/assets/logos/hubspot.svg";
import googleadsLogo from "@/assets/logos/googleads.svg";
import redditLogo from "@/assets/logos/reddit.svg";
import metaLogo from "@/assets/logos/meta.svg";

// Inline SVG components for logos that couldn't be downloaded
const SalesforceLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 grayscale opacity-60">
    <path fill="currentColor" d="M10.006 5.415a4.195 4.195 0 0 1 3.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.16 5.22c-.45 0-.884-.06-1.305-.165a3.975 3.975 0 0 1-3.45 2.01c-.6 0-1.17-.135-1.68-.375a4.665 4.665 0 0 1-4.26 2.775 4.674 4.674 0 0 1-4.26-2.775 3.885 3.885 0 0 1-1.68.375 3.975 3.975 0 0 1-3.45-2.01c-.42.105-.855.165-1.305.165C.001 16.304 0 13.964 0 11.084s2.31-5.22 5.16-5.22c.75 0 1.47.15 2.1.45a4.2 4.2 0 0 1 2.746-1.305Z"/>
  </svg>
);

const ClayLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 grayscale opacity-60">
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
    <text x="12" y="16" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="bold">C</text>
  </svg>
);

const LinkedInLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 grayscale opacity-60">
    <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const pillars = [
  {
    icon: Settings,
    title: "GTM Engineering",
    shortDescription: "The infrastructure that makes demand measurable, trustworthy, and scalable.",
    description:
      "We build and own the technical foundation that connects marketing activity to sales outcomes. Clean data, reliable attribution, and systems sales teams actually trust.",
    capabilities: [
      "Clay & AI-powered GTM workflows",
      "CRM automation & integrations",
      "Marketing & sales operations alignment",
      "Data enrichment & routing logic",
    ],
    logos: [
      { src: hubspotLogo, alt: "HubSpot", name: "HubSpot" },
      { component: SalesforceLogo, alt: "Salesforce", name: "Salesforce" },
      { component: ClayLogo, alt: "Clay", name: "Clay" },
    ],
  },
  {
    icon: Target,
    title: "Outbound Lead Generation",
    shortDescription: "Targeted outbound built on real signals, not generic lists.",
    description:
      "We design outbound motions that work in complex B2B environments where timing, relevance, and credibility matter. Outbound is powered by intent signals, enrichment, and tight alignment with sales — not volume-based outreach.",
    capabilities: [
      "ICP definition & account targeting",
      "Signal-based outbound (intent, activity, fit)",
      "SDR workflows & sequencing strategy",
      "Lead scoring, routing, and sales handoff",
      "Feedback loops between sales and demand",
    ],
    logos: [],
  },
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    shortDescription: "Full-funnel performance marketing tied directly to pipeline.",
    description:
      "We own demand execution end-to-end — from paid acquisition to lifecycle and ABM — optimizing for pipeline quality, velocity, and revenue momentum.",
    capabilities: [
      "Performance & paid media management",
      "ABM strategy & execution",
      "Email & lifecycle workflows",
      "Forecasting, reporting, & analytics",
      "Landing pages and website design/development",
    ],
    logos: [
      { src: googleadsLogo, alt: "Google Ads", name: "Google Ads" },
      { component: LinkedInLogo, alt: "LinkedIn", name: "LinkedIn" },
      { src: redditLogo, alt: "Reddit", name: "Reddit" },
      { src: metaLogo, alt: "Meta", name: "Meta" },
    ],
  },
];

const ThreePillars = () => {
  return (
    <section id="services" className="section-padding bg-secondary">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Three Pillars of <span className="text-gold">Demand Ownership</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive approach that engineers the system, creates trusted signals, and generates demand sales actually trusts.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background rounded-lg p-8 border border-transparent hover:border-gold hover:shadow-lg transition-all duration-300 ease-out"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-6">
                <pillar.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{pillar.title}</h3>
              <p className="text-gold text-sm font-medium mb-3">{pillar.shortDescription}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {pillar.description}
              </p>
              <ul className="space-y-2 mb-6">
                {pillar.capabilities.map((capability) => (
                  <li key={capability} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    {capability}
                  </li>
                ))}
              </ul>
              
              {pillar.logos.length > 0 && (
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  {pillar.logos.map((logo) => (
                    <div key={logo.name} className="flex items-center gap-1.5" title={logo.name}>
                      {logo.component ? (
                        <logo.component />
                      ) : (
                        <img 
                          src={logo.src} 
                          alt={logo.alt} 
                          className="w-5 h-5 grayscale opacity-60"
                        />
                      )}
                      <span className="text-xs text-muted-foreground/70">{logo.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          <span className="text-foreground font-medium">Engineer the system</span>
          <span className="mx-2 text-gold">→</span>
          <span className="text-foreground font-medium">Create trusted signals</span>
          <span className="mx-2 text-gold">→</span>
          <span className="text-foreground font-medium">Generate demand</span>
        </motion.p>
      </div>
    </section>
  );
};

export default ThreePillars;

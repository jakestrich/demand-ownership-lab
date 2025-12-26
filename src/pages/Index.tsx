import { Helmet } from "react-helmet-async";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import IsGrowthBioForYou from "@/components/landing/IsGrowthBioForYou";
import TheProblem from "@/components/landing/TheProblem";
import WhatWeOwn from "@/components/landing/WhatWeOwn";
import HowItWorks from "@/components/landing/HowItWorks";
import OurApproach from "@/components/landing/OurApproach";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Growth Bio | Demand Ownership for B2B Teams</title>
        <meta
          name="description"
          content="Grow revenue without growing headcount. Growth Bio is the demand ownership partner for B2B teams that need sales to trust marketing again."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://growth.bio" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <IsGrowthBioForYou />
          <TheProblem />
          <WhatWeOwn />
          <HowItWorks />
          <OurApproach />
          <Testimonials />
          <FAQ />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;

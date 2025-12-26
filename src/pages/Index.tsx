import { Helmet } from "react-helmet-async";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import ThreePillars from "@/components/landing/ThreePillars";
import WhatYouGet from "@/components/landing/WhatYouGet";
import HowWeWork from "@/components/landing/HowWeWork";
import ContactCTA from "@/components/landing/ContactCTA";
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
          <About />
          <ThreePillars />
          <WhatYouGet />
          <HowWeWork />
          <ContactCTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;

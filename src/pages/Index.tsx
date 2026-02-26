import { Helmet } from "react-helmet-async";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import TheProblem from "@/components/landing/TheProblem";
import ThreePillars from "@/components/landing/ThreePillars";
import HowWeWork from "@/components/landing/HowWeWork";
import WhatYouGet from "@/components/landing/WhatYouGet";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import ContactCTA from "@/components/landing/ContactCTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Growth Bio | Growth Marketing for Life Sciences</title>
        <meta
          name="description"
          content="Growth marketing and go-to-market execution for biotech and life sciences companies navigating complex B2B sales cycles."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://growth.bio" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <About />
          <TheProblem />
          <ThreePillars />
          <HowWeWork />
          <WhatYouGet />
          <Testimonials />
          <FAQ />
          <ContactCTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;

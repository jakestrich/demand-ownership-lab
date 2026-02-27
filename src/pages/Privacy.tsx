import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import logo from "@/assets/growthbio-logo.png";

const Privacy = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <Helmet>
        <title>Privacy Policy | Growth Bio</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        {/* Header */}
        <header className="border-b border-border">
          <div className="container-narrow section-padding !py-4 flex items-center gap-4">
            <Link to="/">
              <img src={logo} alt="Growth Bio" className="h-8" />
            </Link>
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              ← Back to Home
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 section-padding !py-12">
          <div className="container-narrow max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-semibold mb-2">Privacy Policy</h1>
            <p className="text-muted-foreground mb-10">Last updated: February {currentYear}</p>

            <div className="space-y-8 text-foreground/90 leading-relaxed">
              <section>
                <h2 className="text-xl font-semibold mb-3">1. Introduction</h2>
                <p>
                  Growth Bio ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at growth.bio or engage with our services.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">2. Information We Collect</h2>
                <p className="mb-3">We may collect the following types of information:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Personal Information:</strong> Name, email address, phone number, company name, and job title when you fill out forms, schedule a call, or contact us.</li>
                  <li><strong>Usage Data:</strong> IP address, browser type, operating system, referring URLs, pages viewed, and time spent on our site.</li>
                  <li><strong>Cookies &amp; Tracking:</strong> We use cookies and similar technologies to analyze site traffic and improve your experience.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">3. How We Use Your Information</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To provide, operate, and maintain our services</li>
                  <li>To communicate with you, including responding to inquiries and scheduling meetings</li>
                  <li>To send marketing communications (with your consent)</li>
                  <li>To analyze website usage and improve our content and offerings</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">4. Cookies</h2>
                <p>
                  Our website uses cookies to enhance your browsing experience. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some parts of our site may not function properly.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">5. Third-Party Services</h2>
                <p>
                  We may use third-party service providers to assist with analytics, scheduling, email marketing, and advertising. These providers may collect information about your interactions with our website. We do not sell your personal information to third parties.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">6. Data Security</h2>
                <p>
                  We implement commercially reasonable security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">7. Data Retention</h2>
                <p>
                  We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">8. Your Rights</h2>
                <p>
                  Depending on your jurisdiction, you may have the right to access, correct, delete, or restrict the processing of your personal data. To exercise these rights, please contact us using the information below.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">9. Children's Privacy</h2>
                <p>
                  Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">10. Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-3">11. Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at:{" "}
                  <a href="mailto:hello@growth.bio" className="text-foreground underline hover:text-muted-foreground transition-colors">
                    hello@growth.bio
                  </a>
                </p>
              </section>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border">
          <div className="container-narrow section-padding !py-6 text-center">
            <span className="text-sm text-muted-foreground">© {currentYear} Growth Bio. All rights reserved.</span>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Privacy;

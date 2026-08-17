import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Nexora collects, uses, and protects your personal information. Our privacy practices are designed to keep your data safe and give you control over your information.",
  openGraph: {
    title: "Privacy Policy | Nexora",
    description:
      "Nexora's privacy practices — how we collect, use, and protect your data.",
  },
};

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use-information", label: "How We Use Information" },
  { id: "cookies", label: "Cookies" },
  { id: "data-security", label: "Data Security" },
  { id: "third-party-services", label: "Third-Party Services" },
  { id: "data-retention", label: "Data Retention" },
  { id: "user-rights", label: "User Rights" },
  { id: "childrens-privacy", label: "Children's Privacy" },
  { id: "changes-to-this-policy", label: "Changes to This Policy" },
  { id: "contact-us", label: "Contact Us" },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 md:py-24 bg-grid-pattern">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Last updated: January 1, 2026
          </p>
        </header>

        {/* Table of Contents */}
        <nav className="mb-12 rounded-xl border border-border bg-card p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            Table of Contents
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm text-nexora-blue hover:text-nexora-blue-dark transition-colors"
                >
                  {index + 1}. {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Content */}
        <article className="prose-custom space-y-10">
          {/* 1. Introduction */}
          <section>
            <h2
              id="introduction"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              1. Introduction
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nexora Inc. (&ldquo;Nexora,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
                &ldquo;our&rdquo;) is committed to protecting the privacy and security of
                your personal information. This Privacy Policy describes how we collect,
                use, disclose, and safeguard your information when you visit our website,
                use our platform, or interact with our services. We believe in transparency
                and want you to understand exactly what happens with your data.
              </p>
              <p>
                By accessing or using Nexora&rsquo;s services, you agree to the collection
                and use of information in accordance with this Privacy Policy. If you do not
                agree with the terms of this policy, please do not access or use our
                services. We encourage you to read this policy carefully and to check this
                page periodically for any changes.
              </p>
              <p>
                This policy applies to all users of Nexora&rsquo;s services, including
                visitors to our website, registered account holders, and individuals who
                interact with our customer support team. It does not apply to the practices
                of third parties that we do not own or control, including any third-party
                websites or services that may be linked to our platform.
              </p>
            </div>
          </section>

          {/* 2. Information We Collect */}
          <section>
            <h2
              id="information-we-collect"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              2. Information We Collect
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                We collect several types of information to provide and improve our
                services. This includes personal information that you voluntarily provide to
                us, such as your name, email address, phone number, company name, and job
                title when you create an account, subscribe to our newsletter, or contact
                our support team. We also collect billing information, including payment
                method details, which is processed securely through our payment partners.
              </p>
              <p>
                In addition to information you provide directly, we automatically collect
                certain usage data when you interact with our services. This includes your
                IP address, browser type, operating system, pages visited, time spent on
                each page, referring URLs, and device identifiers. We use cookies, web
                beacons, and similar tracking technologies to gather this data, which helps
                us understand how users engage with our platform.
              </p>
              <p>
                We may also collect information about the content you create and store
                within Nexora, such as project data, workflow configurations, and team
                communications. This information is stored securely and is used solely to
                provide the services you have requested. We do not sell your personal
                information to third parties for their marketing purposes.
              </p>
            </div>
          </section>

          {/* 3. How We Use Information */}
          <section>
            <h2
              id="how-we-use-information"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              3. How We Use Information
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                We use the information we collect to provide, maintain, and improve
                Nexora&rsquo;s services. This includes processing your transactions,
                managing your account, delivering customer support, and sending you
                important notifications about your account or our services. Without this
                information, we would not be able to deliver the core functionality that you
                expect from our platform.
              </p>
              <p>
                We also use your information to communicate with you about product updates,
                new features, promotional offers, and events that may interest you. You can
                opt out of non-essential communications at any time by updating your
                notification preferences in your account settings or by clicking the
                unsubscribe link in any marketing email we send.
              </p>
              <p>
                Additionally, we use aggregated and anonymized usage data for analytics
                purposes. This helps us identify trends, understand user behavior, measure
                the effectiveness of our features, and make data-driven decisions to
                improve the overall user experience. This analytics data does not personally
                identify individual users.
              </p>
            </div>
          </section>

          {/* 4. Cookies */}
          <section>
            <h2
              id="cookies"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              4. Cookies
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nexora uses cookies and similar tracking technologies to enhance your
                experience on our platform. Cookies are small text files stored on your
                device that help us remember your preferences, maintain your session, and
                understand how you interact with our services. We use both session cookies,
                which expire when you close your browser, and persistent cookies, which
                remain on your device for a set period of time.
              </p>
              <p>
                We use several categories of cookies: essential cookies that are necessary
                for the basic functioning of our platform, performance cookies that help us
                monitor and improve service performance, and functionality cookies that
                remember your preferences and settings. We may also use advertising cookies
                from trusted third-party partners to deliver relevant content and measure
                the effectiveness of our marketing campaigns.
              </p>
              <p>
                You have the right to manage your cookie preferences at any time. Most web
                browsers allow you to control cookies through their settings. You can also
                use our cookie consent tool, which appears when you first visit our website,
                to customize which types of cookies you accept. Please note that disabling
                certain cookies may affect the functionality of our services.
              </p>
            </div>
          </section>

          {/* 5. Data Security */}
          <section>
            <h2
              id="data-security"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              5. Data Security
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                We take the security of your personal information seriously and implement
                industry-standard measures to protect it. All data transmitted between your
                browser and our servers is encrypted using TLS (Transport Layer Security)
                1.2 or higher. Sensitive data, including payment information and personal
                details, is encrypted at rest using AES-256 encryption, one of the
                strongest encryption standards available.
              </p>
              <p>
                Access to personal information is restricted to authorized employees,
                contractors, and agents who need to know that information in order to
                process it on our behalf. These individuals are bound by confidentiality
                obligations and may face disciplinary action if they fail to meet these
                obligations. We regularly audit our access controls and security practices
                to ensure compliance with our internal policies.
              </p>
              <p>
                Despite our best efforts, no method of transmission over the internet or
                electronic storage is 100% secure. We cannot guarantee absolute security. If
                you become aware of any security vulnerability or have reason to believe
                your account has been compromised, please contact us immediately at
                privacy@nexora.com so we can take appropriate action.
              </p>
            </div>
          </section>

          {/* 6. Third-Party Services */}
          <section>
            <h2
              id="third-party-services"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              6. Third-Party Services
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nexora may share your information with carefully selected third-party
                service providers who assist us in operating our platform, processing
                payments, sending communications, and performing analytics. These partners
                are contractually obligated to handle your data only as instructed by us
                and in compliance with applicable data protection laws.
              </p>
              <p>
                We use analytics services such as Google Analytics to understand how users
                interact with our platform. These services may collect information about your
                use of our website using cookies and similar technologies. The information
                generated is typically transmitted to and stored on servers operated by these
                service providers. We have configured these services to anonymize IP
                addresses where possible.
              </p>
              <p>
                For payment processing, we partner with reputable payment providers such as
                Stripe. Your payment card information is handled directly by these
                processors and is not stored on our servers. We also integrate with certain
                productivity and communication tools at your discretion; any data shared
                through these integrations is subject to the privacy policies of those
                respective third-party services.
              </p>
            </div>
          </section>

          {/* 7. Data Retention */}
          <section>
            <h2
              id="data-retention"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              7. Data Retention
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                We retain your personal information for as long as your account is active
                or as needed to provide you with our services. If you choose to delete your
                account, we will initiate the deletion of your personal data within 30
                days, except where we are required by law to retain certain information for
                a longer period.
              </p>
              <p>
                Usage data, logs, and analytics information are typically retained for up to
                24 months after collection, after which they are anonymized or deleted. We
                may retain certain information for legitimate business purposes, such as to
                resolve disputes, enforce our agreements, and comply with our legal
                obligations, even after your account has been closed.
              </p>
              <p>
                When determining retention periods, we consider the nature and sensitivity
                of the data, the potential risk of harm from unauthorized disclosure, our
                legal obligations, and the purposes for which we process the data. We
                regularly review and update our data retention practices to ensure they
                remain appropriate and compliant with evolving regulations.
              </p>
            </div>
          </section>

          {/* 8. User Rights */}
          <section>
            <h2
              id="user-rights"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              8. User Rights
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Depending on your location, you may have certain rights regarding your
                personal information. These rights may include the right to access the
                personal data we hold about you, the right to request correction of
                inaccurate or incomplete data, and the right to request deletion of your
                data, subject to certain exceptions as permitted by law.
              </p>
              <p>
                You also have the right to request a copy of your personal data in a
                structured, commonly used, and machine-readable format (data portability),
                as well as the right to object to or restrict the processing of your
                personal information in certain circumstances. If you have provided consent
                for data processing, you may withdraw that consent at any time without
                affecting the lawfulness of processing based on consent before its withdrawal.
              </p>
              <p>
                To exercise any of these rights, please contact us at privacy@nexora.com.
                We will respond to your request within 30 days. We may ask for verification
                of your identity before processing your request. In some cases, we may not
                be able to fully accommodate your request, for example, when we are legally
                required to retain certain information or when the request is manifestly
                unfounded or excessive.
              </p>
            </div>
          </section>

          {/* 9. Children's Privacy */}
          <section>
            <h2
              id="childrens-privacy"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              9. Children&rsquo;s Privacy
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nexora&rsquo;s services are not directed to individuals under the age of
                13. We do not knowingly collect personal information from children under 13.
                If we discover that we have inadvertently collected personal information
                from a child under 13, we will take immediate steps to delete that
                information from our servers and records.
              </p>
              <p>
                If you are a parent or guardian and believe that your child has provided us
                with personal information without your consent, please contact us at
                privacy@nexora.com. We will work with you to promptly remove the relevant
                information and take appropriate steps to prevent future unauthorized
                collections.
              </p>
            </div>
          </section>

          {/* 10. Changes to This Policy */}
          <section>
            <h2
              id="changes-to-this-policy"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              10. Changes to This Policy
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nexora reserves the right to update or modify this Privacy Policy at any
                time. When we make changes, we will update the &ldquo;Last updated&rdquo;
                date at the top of this page and, for material changes, we will provide
                additional notice such as a prominent announcement on our website or an
                email notification to registered users.
              </p>
              <p>
                We encourage you to review this Privacy Policy periodically to stay
                informed about how we protect your information. Your continued use of our
                services after any changes to this policy constitutes your acceptance of the
                updated terms. If you disagree with any changes, you should discontinue use
                of our services and contact us to request deletion of your account.
              </p>
            </div>
          </section>

          {/* 11. Contact Us */}
          <section>
            <h2
              id="contact-us"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              11. Contact Us
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                If you have any questions, concerns, or requests regarding this Privacy
                Policy or our data practices, we encourage you to reach out to us. We are
                committed to addressing your inquiries promptly and thoroughly.
              </p>
              <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2 text-sm">
                <p className="font-medium text-foreground">Nexora Inc. — Privacy Team</p>
                <p>
                  <span className="font-medium text-foreground">Email:</span>{" "}
                  <a
                    href="mailto:privacy@nexora.com"
                    className="text-nexora-blue hover:text-nexora-blue-dark transition-colors underline underline-offset-4"
                  >
                    privacy@nexora.com
                  </a>
                </p>
              </div>
            </div>
          </section>
        </article>
      </div>
    </section>
  );
}

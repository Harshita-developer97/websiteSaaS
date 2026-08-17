import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions governing your use of Nexora's platform and services. Understand your rights, responsibilities, and the agreements that bind our relationship.",
  openGraph: {
    title: "Terms & Conditions | Nexora",
    description:
      "The terms and conditions that govern your use of Nexora's platform and services.",
  },
};

const sections = [
  { id: "acceptance-of-terms", label: "Acceptance of Terms" },
  { id: "use-of-service", label: "Use of Service" },
  { id: "user-accounts", label: "User Accounts" },
  { id: "subscriptions-and-payments", label: "Subscriptions & Payments" },
  { id: "intellectual-property", label: "Intellectual Property" },
  { id: "user-content", label: "User Content" },
  { id: "termination", label: "Termination" },
  { id: "limitation-of-liability", label: "Limitation of Liability" },
  { id: "indemnification", label: "Indemnification" },
  { id: "governing-law", label: "Governing Law" },
  { id: "changes-to-terms", label: "Changes to Terms" },
  { id: "contact-us", label: "Contact Us" },
];

export default function TermsPage() {
  return (
    <section className="py-16 md:py-24 bg-grid-pattern">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Terms &amp; Conditions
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
          {/* 1. Acceptance of Terms */}
          <section>
            <h2
              id="acceptance-of-terms"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              1. Acceptance of Terms
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                These Terms and Conditions (&ldquo;Terms&rdquo;) constitute a legally
                binding agreement between you (&ldquo;User,&rdquo; &ldquo;you,&rdquo; or
                &ldquo;your&rdquo;) and Nexora Inc. (&ldquo;Nexora,&rdquo;
                &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) governing
                your access to and use of the Nexora platform, website, and all related
                services (collectively, the &ldquo;Service&rdquo;). By accessing or using
                the Service, you acknowledge that you have read, understood, and agree to
                be bound by these Terms.
              </p>
              <p>
                If you are using the Service on behalf of an organization, you represent
                and warrant that you have the authority to bind that organization to these
                Terms, and the terms &ldquo;you&rdquo; and &ldquo;your&rdquo; will refer
                to that organization. If you do not agree to these Terms, you must not
                access or use the Service. We reserve the right to refuse service to anyone
                for any reason at any time.
              </p>
              <p>
                These Terms are supplemented by our Privacy Policy, which describes how we
                collect, use, and protect your personal information. By using the Service,
                you also agree to the terms of our Privacy Policy. In the event of any
                conflict between these Terms and the Privacy Policy, these Terms shall
                prevail to the extent of the conflict.
              </p>
            </div>
          </section>

          {/* 2. Use of Service */}
          <section>
            <h2
              id="use-of-service"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              2. Use of Service
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Subject to your compliance with these Terms, Nexora grants you a limited,
                non-exclusive, non-transferable, revocable license to access and use the
                Service for your internal business purposes. You may use the Service to
                manage workflows, collaborate with team members, store and organize business
                data, and utilize the features and functionalities made available through
                the platform.
              </p>
              <p>
                You agree not to engage in any of the following prohibited activities: (a)
                using the Service for any unlawful purpose or in any way that could damage,
                disable, or impair the Service; (b) attempting to gain unauthorized access
                to any part of the Service, other accounts, or computer systems; (c)
                using automated means, including bots, scrapers, or scripts, to access the
                Service without our express written permission; (d) transmitting any
                malware, viruses, or other harmful code; or (e) interfering with or
                disrupting the integrity or performance of the Service.
              </p>
              <p>
                We reserve the right to investigate and take appropriate action against
                anyone who, in our sole discretion, violates these provisions, including
                removing offending content, suspending or terminating the accounts of such
                violators, and reporting violations to law enforcement authorities.
              </p>
            </div>
          </section>

          {/* 3. User Accounts */}
          <section>
            <h2
              id="user-accounts"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              3. User Accounts
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                To access certain features of the Service, you must create a user account.
                When registering, you agree to provide accurate, current, and complete
                information and to keep this information up to date. You are responsible
                for maintaining the confidentiality of your account credentials, including
                your password, and for all activities that occur under your account.
              </p>
              <p>
                You must notify Nexora immediately of any unauthorized use of your account
                or any other breach of security. Nexora will not be liable for any loss or
                damage arising from your failure to comply with this section. You may not
                transfer your account to another person or use another person&rsquo;s
                account without permission. You must be at least 18 years of age to create
                an account and use the Service.
              </p>
              <p>
                Nexora reserves the right to suspend or terminate your account if any
                information provided proves to be inaccurate, not current, or incomplete, or
                if we have reasonable grounds to suspect fraud, abuse, or violation of
                these Terms. We may also require you to update your authentication
                credentials for security purposes from time to time.
              </p>
            </div>
          </section>

          {/* 4. Subscriptions & Payments */}
          <section>
            <h2
              id="subscriptions-and-payments"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              4. Subscriptions &amp; Payments
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Certain features of the Service require a paid subscription. By
                subscribing to a paid plan, you agree to pay the applicable subscription
                fees as described on our pricing page at the time of purchase. All fees are
                quoted in US dollars and are billed in advance on a monthly or annual basis,
                depending on the plan you select. Taxes may apply and will be calculated
                during the checkout process.
              </p>
              <p>
                Your subscription will automatically renew at the end of each billing
                period unless you cancel it before the renewal date. You may upgrade or
                downgrade your plan at any time through your account settings. Plan changes
                will take effect at the start of your next billing cycle. If you downgrade
                to a plan with fewer features, you may lose access to certain data or
                functionality associated with your previous plan.
              </p>
              <p>
                We offer a 14-day money-back guarantee on all new subscriptions. If you are
                not satisfied with the Service within the first 14 days, you may request a
                full refund by contacting our support team. After the 14-day period, refunds
                are issued at our sole discretion and are prorated based on the remaining
                time in your billing cycle. We reserve the right to change our pricing at
                any time, with at least 30 days&rsquo; advance notice to existing
                subscribers.
              </p>
            </div>
          </section>

          {/* 5. Intellectual Property */}
          <section>
            <h2
              id="intellectual-property"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              5. Intellectual Property
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The Service and all of its contents, features, and functionality — including
                but not limited to software, text, graphics, logos, icons, images, audio,
                video, data compilations, and the design, selection, and arrangement thereof
                — are owned by Nexora, its licensors, or other providers of such material
                and are protected by United States and international copyright, trademark,
                patent, trade secret, and other intellectual property laws.
              </p>
              <p>
                You are granted no rights in or to the Service other than the limited
                license to use the Service as described in these Terms. You may not
                reproduce, distribute, modify, create derivative works of, publicly display,
                publicly perform, or otherwise exploit any portion of the Service without
                our express prior written consent. The Nexora name, logo, and all related
                names, logos, product and service names, designs, and slogans are
                trademarks of Nexora and may not be used without our prior written
                permission.
              </p>
              <p>
                You retain all rights to any data, content, and materials you upload or
                create within the Service (&ldquo;User Content&rdquo;). By using the
                Service, you do not transfer ownership of your User Content to Nexora. We
                will not use your User Content for purposes other than providing the
                Service, except as described in the User Content section below or as you
                expressly authorize.
              </p>
            </div>
          </section>

          {/* 6. User Content */}
          <section>
            <h2
              id="user-content"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              6. User Content
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                As part of using the Service, you may upload, submit, store, send, or
                receive content, including text, documents, images, and other materials
                (&ldquo;User Content&rdquo;). You retain ownership of your User Content.
                By submitting User Content to the Service, you grant Nexora a worldwide,
                non-exclusive, royalty-free license to use, host, store, reproduce, modify,
                create derivative works of, communicate, publish, and distribute your User
                Content solely for the purpose of providing the Service to you and as
                permitted by the Service&rsquo;s features.
              </p>
              <p>
                You are solely responsible for your User Content and represent and warrant
                that you own or control all rights in and to your User Content and that
                your User Content is accurate, not misleading, and does not violate any
                applicable law, regulation, or the rights of any third party. You agree
                not to upload or transmit any content that is unlawful, defamatory,
                harassing, abusive, threatening, or otherwise objectionable.
              </p>
              <p>
                Nexora does not pre-screen User Content but reserves the right, but not
                the obligation, to monitor, review, and remove any User Content that we
                determine, in our sole discretion, violates these Terms or is otherwise
                harmful to other users or the integrity of the Service. We may also
                disclose User Content if required to do so by law or in good faith belief
                that such disclosure is necessary to protect our rights or the safety of
                others.
              </p>
            </div>
          </section>

          {/* 7. Termination */}
          <section>
            <h2
              id="termination"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              7. Termination
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                You may terminate your account at any time by contacting our support team
                or by using the account deletion feature in your account settings. Upon
                termination, your right to use the Service will immediately cease. We will
                retain your account data for 30 days following termination to allow you to
                export your content, after which your data will be permanently deleted in
                accordance with our data retention practices.
              </p>
              <p>
                Nexora reserves the right to suspend or terminate your account and access
                to the Service immediately, without prior notice or liability, for any
                reason, including but not limited to a breach of these Terms, fraudulent,
                abusive, or unlawful activity, or any conduct that we determine, in our
                sole discretion, is harmful to other users, the Service, or Nexora&rsquo;s
                interests.
              </p>
              <p>
              </p>
              <p>
                Upon termination, all provisions of these Terms that by their nature should
                survive termination shall survive, including but not limited to ownership
                provisions, warranty disclaimers, indemnification clauses, and limitations
                of liability. Any fees paid prior to termination are non-refundable except
                as expressly stated in the Subscriptions &amp; Payments section or required
                by applicable law.
              </p>
            </div>
          </section>

          {/* 8. Limitation of Liability */}
          <section>
            <h2
              id="limitation-of-liability"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              8. Limitation of Liability
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The Service is provided on an &ldquo;as is&rdquo; and &ldquo;as
                available&rdquo; basis, without warranties of any kind, whether express,
                implied, statutory, or otherwise. To the fullest extent permitted by law,
                Nexora disclaims all warranties, including but not limited to implied
                warranties of merchantability, fitness for a particular purpose, title, and
                non-infringement. We do not warrant that the Service will be uninterrupted,
                error-free, or free of viruses or other harmful components.
              </p>
              <p>
                In no event shall Nexora, its directors, employees, partners, agents,
                suppliers, or affiliates be liable for any indirect, incidental, special,
                consequential, or punitive damages, including but not limited to loss of
                profits, data, use, goodwill, or other intangible losses, resulting from
                your access to or use of or inability to access or use the Service, any
                conduct or content of any third party on the Service, or any unauthorized
                access, use, or alteration of your transmissions or content.
              </p>
              <p>
                In any event, Nexora&rsquo;s total aggregate liability arising out of or
                related to these Terms or the Service shall not exceed the total amount
                paid by you to Nexora during the twelve (12) months immediately preceding
                the event giving rise to the claim, or one hundred US dollars ($100),
                whichever is greater. Some jurisdictions do not allow the exclusion of
                certain warranties or limitation of liability, so some of the above
                limitations may not apply to you.
              </p>
            </div>
          </section>

          {/* 9. Indemnification */}
          <section>
            <h2
              id="indemnification"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              9. Indemnification
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                You agree to defend, indemnify, and hold harmless Nexora and its officers,
                directors, employees, agents, licensors, and suppliers from and against any
                claims, actions, demands, liabilities, and settlements, including
                reasonable attorneys&rsquo; fees and costs, arising out of or relating to
                your use of the Service, your violation of these Terms, or your violation
                of any rights of a third party.
              </p>
              <p>
                This indemnification obligation will survive the termination of your
                account and these Terms. Nexora reserves the right, at its own expense, to
                assume the exclusive defense and control of any matter otherwise subject to
                indemnification by you, and in such case, you agree to cooperate with
                Nexora&rsquo;s defense of such claim.
              </p>
            </div>
          </section>

          {/* 10. Governing Law */}
          <section>
            <h2
              id="governing-law"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              10. Governing Law
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                These Terms shall be governed by and construed in accordance with the laws
                of the State of Delaware, United States, without regard to its conflict of
                law provisions. Any disputes arising out of or relating to these Terms or
                the Service shall be resolved exclusively in the state or federal courts
                located in Delaware, and you consent to the personal jurisdiction of such
                courts.
              </p>
              <p>
                You agree to waive any right to a jury trial in connection with any action
                or litigation arising under or related to these Terms. Any claim or cause of
                action arising out of or related to your use of the Service or these Terms
                must be filed within one (1) year after such claim or cause of action arose
                or be forever barred. Notwithstanding the foregoing, if applicable mandatory
                consumer protection laws in your jurisdiction provide for a longer
                limitation period, that longer period will apply.
              </p>
            </div>
          </section>

          {/* 11. Changes to Terms */}
          <section>
            <h2
              id="changes-to-terms"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              11. Changes to Terms
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nexora reserves the right to revise and update these Terms at any time at
                our sole discretion. All changes are effective immediately when posted and
                apply to all access to and use of the Service thereafter. For material
                changes, we will provide at least 30 days&rsquo; advance notice by posting
                the updated Terms on our website and sending an email notification to
                registered users.
              </p>
              <p>
                Your continued use of the Service following the posting of revised Terms
                means that you accept and agree to the changes. You are expected to check
                this page periodically so you are aware of any changes, as they are binding
                on you. If you do not agree to the revised Terms, you must stop using the
                Service and may request the deletion of your account by contacting our
                support team.
              </p>
            </div>
          </section>

          {/* 12. Contact Us */}
          <section>
            <h2
              id="contact-us"
              className="text-xl sm:text-2xl font-semibold text-foreground mb-4 scroll-mt-24"
            >
              12. Contact Us
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                If you have any questions or concerns about these Terms and Conditions, or
                if you need assistance with your account, please do not hesitate to contact
                our legal team. We are here to help and will respond to your inquiry as
                promptly as possible.
              </p>
              <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2 text-sm">
                <p className="font-medium text-foreground">Nexora Inc. — Legal Team</p>
                <p>
                  <span className="font-medium text-foreground">Email:</span>{" "}
                  <a
                    href="mailto:legal@nexora.com"
                    className="text-nexora-blue hover:text-nexora-blue-dark transition-colors underline underline-offset-4"
                  >
                    legal@nexora.com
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

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const updated = "December 8, 2026";

type Section = { title: string; paragraphs?: string[]; bullets?: string[] };
type Policy = {
  title: string;
  intro: string;
  sections: Section[];
  note?: string;
};

const policies: Record<string, Policy> = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro:
      'This Privacy Policy explains how QuickCash ("QuickCash," "we," "us," or "our") may collect, use, disclose, and protect information when you visit this website or submit a request through it. QuickCash is a marketing and lead-generation service, not a lender. Please read this policy before using the website.',
    sections: [
      {
        title: "1. Who operates this website",
        paragraphs: [
          'This website is operated by [INSERT FULL LEGAL BUSINESS NAME], doing business as QuickCash ("Company"). Our mailing address is [INSERT BUSINESS ADDRESS]. Privacy questions may be sent to [INSERT PRIVACY EMAIL]. These company details must be completed before publication.',
        ],
      },
      {
        title: "2. Information we collect",
        paragraphs: [
          "Depending on how you use the website, we may collect information you provide, such as your name, email address, telephone number, ZIP code, date of birth, housing or employment details, income range, requested loan purpose, and information included in a message to us.",
          "We may also collect technical and usage information, such as IP address, browser and device characteristics, pages viewed, referring URLs, timestamps, and advertising or campaign identifiers. Cookies and similar technologies may be used for site operation, analytics, fraud prevention, and advertising measurement.",
        ],
      },
      {
        title: "3. How we use information",
        bullets: [
          "Operate, maintain, and improve the website and application experience.",
          "Process and review the request you choose to submit.",
          "Route or share a request with service providers, marketing partners, or potential lending partners as described below and as permitted by your choices and applicable law.",
          "Communicate about your request, respond to questions, and provide requested information.",
          "Detect fraud, protect the website, troubleshoot issues, and maintain security.",
          "Measure advertising performance, analyze website use, and comply with legal obligations.",
        ],
      },
      {
        title: "4. How information may be shared",
        paragraphs: [
          "QuickCash is not a lender and does not make credit decisions. If you submit a request, information may be disclosed to service providers that support website hosting, analytics, security, customer support, and request processing; and, where permitted and consistent with the disclosures and choices presented to you, to marketing partners, lead buyers, lending networks, or potential lenders so they may evaluate or respond to your request.",
          "We may also disclose information when required by law, to protect rights and safety, in connection with a business transaction, or at your direction. We do not authorize service providers to use personal information for purposes outside the services they perform for us, subject to applicable law and contract terms.",
          'The actual recipients, partner categories, and whether any disclosure constitutes a "sale" or "sharing" under a particular state privacy law must be confirmed by the Company and accurately disclosed before launch.',
        ],
      },
      {
        title: "5. Cookies and analytics",
        paragraphs: [
          "We and our providers may use cookies, pixels, tags, and similar technologies to remember preferences, understand website traffic, prevent abuse, and measure campaigns. You can manage cookies through your browser settings. Blocking certain cookies may affect website functionality. Where legally required, we will provide appropriate consent and preference tools.",
        ],
      },
      {
        title: "6. Data retention and security",
        paragraphs: [
          "We retain information for as long as reasonably necessary for the purposes described in this policy, including processing requests, maintaining business records, resolving disputes, preventing fraud, and meeting legal obligations. Retention periods depend on the type of information and applicable requirements.",
          "We use reasonable administrative, technical, and organizational safeguards designed to protect information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
        ],
      },
      {
        title: "7. Your privacy choices and rights",
        paragraphs: [
          "Depending on where you live, you may have rights to request access to, correction of, deletion of, or a copy of certain personal information, and to opt out of certain sales, sharing, targeted advertising, or profiling. You may also have the right to appeal a decision about a privacy request. These rights are subject to identity verification, exceptions, and limitations under applicable law.",
          "To submit a request, use our Do Not Sell or Share page or contact [INSERT PRIVACY EMAIL]. We will not unlawfully discriminate against you for exercising a privacy right. If an authorized agent submits a request, we may require proof of authorization and verification.",
        ],
      },
      {
        title: "8. Children's privacy",
        paragraphs: [
          "This website is intended for adults and is not directed to children under 18. We do not knowingly collect personal information from children under 18. If you believe a child has provided information, contact us so we can review and take appropriate action.",
        ],
      },
      {
        title: "9. Third-party websites",
        paragraphs: [
          "The website may link to websites or services operated by others. Their privacy practices are governed by their own policies, and we are not responsible for their content or practices. Review those policies before providing information.",
        ],
      },
      {
        title: "10. Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The revised version will be posted on this page with an updated effective date. Material changes will be handled in accordance with applicable law.",
        ],
      },
      {
        title: "11. Contact us",
        paragraphs: [
          "For privacy questions or requests, contact [INSERT FULL LEGAL BUSINESS NAME], [INSERT BUSINESS ADDRESS], at [INSERT PRIVACY EMAIL] or [INSERT PHONE NUMBER].",
        ],
      },
    ],
    note: "This draft is a starting point, not a representation that QuickCash meets every privacy-law requirement. Complete all bracketed fields, confirm actual data flows and partner disclosures, and obtain legal review before publishing.",
  },
  "terms-of-use": {
    title: "Terms of Use",
    intro:
      'These Terms of Use ("Terms") govern your access to and use of the QuickCash website. By accessing or using the website, you agree to these Terms. If you do not agree, do not use the website.',
    sections: [
      {
        title: "1. Website operator and service",
        paragraphs: [
          "QuickCash is operated by [INSERT FULL LEGAL BUSINESS NAME], [INSERT BUSINESS ADDRESS]. QuickCash is a marketing and lead-generation service, not a bank, lender, broker, or creditor unless expressly stated otherwise in a separate written agreement. We do not make credit decisions, extend credit, set loan terms, or guarantee that a lender will make an offer.",
        ],
      },
      {
        title: "2. No guarantee of an offer or funding",
        paragraphs: [
          "Submitting information does not constitute a loan application to any particular lender, does not guarantee that you will receive an offer, and does not guarantee approval, a particular APR, loan amount, or funding date. Any potential lender or provider is responsible for its own eligibility review, underwriting, disclosures, and decision. Review all terms and disclosures directly from the provider before accepting an offer.",
        ],
      },
      {
        title: "3. Eligibility and accurate information",
        paragraphs: [
          "You must be at least 18 years old and legally able to use the website. You agree that information you submit is accurate, current, and complete to the best of your knowledge, and that you will update it if it changes. Do not submit information on behalf of another person without their authority.",
        ],
      },
      {
        title: "4. Permitted use",
        bullets: [
          "Use the website only for lawful purposes and in compliance with these Terms.",
          "Do not interfere with website operation, security, or availability.",
          "Do not attempt unauthorized access, introduce malicious code, scrape or harvest information, or misuse another person's information.",
          "Do not submit false, misleading, fraudulent, or infringing content.",
        ],
      },
      {
        title: "5. Communications and consent",
        paragraphs: [
          "Any consent to receive calls, texts, or emails is governed by the specific disclosure presented to you when you provide your information, together with our Calling & Text Policy and Email Policy. Marketing consent is not a condition of purchasing goods or services where prohibited by law. You may withdraw consent as described in those policies. These Terms do not create or expand consent beyond what you expressly provide.",
        ],
      },
      {
        title: "6. Third-party providers",
        paragraphs: [
          "The website may connect you with or provide links to third-party service providers, marketing partners, or potential lenders. Those parties operate independently and may have separate terms and privacy policies. QuickCash is not responsible for their products, services, decisions, content, or practices. Your dealings with them are between you and the applicable third party.",
        ],
      },
      {
        title: "7. Intellectual property",
        paragraphs: [
          "The website and its content, branding, design, text, graphics, and software are owned by or licensed to the Company and are protected by applicable intellectual-property laws. You may use the website for personal, non-commercial purposes only. No rights are granted except as expressly stated in these Terms.",
        ],
      },
      {
        title: "8. Disclaimers",
        paragraphs: [
          'THE WEBSITE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS TO THE MAXIMUM EXTENT PERMITTED BY LAW. WE DISCLAIM WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. We do not warrant uninterrupted, error-free, or secure operation, or that information on the website is complete or current.',
        ],
      },
      {
        title: "9. Limitation of liability",
        paragraphs: [
          "TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE COMPANY AND ITS AFFILIATES, OFFICERS, EMPLOYEES, AND SERVICE PROVIDERS WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR LOST PROFITS, DATA, OR GOODWILL ARISING FROM YOUR USE OF THE WEBSITE. Nothing in these Terms excludes liability that cannot legally be excluded. Any additional limitation must be reviewed for enforceability under applicable law.",
        ],
      },
      {
        title: "10. Indemnification",
        paragraphs: [
          "To the extent permitted by law, you agree to be responsible for claims and reasonable costs arising from your unlawful use of the website, your material breach of these Terms, or your infringement of another person's rights. This provision does not apply where prohibited by law.",
        ],
      },
      {
        title: "11. Changes, suspension, and governing law",
        paragraphs: [
          "We may modify or discontinue website features and may update these Terms by posting a revised version. The updated Terms apply from the stated effective date, subject to applicable law. These Terms are governed by the laws of [INSERT STATE], without regard to conflict-of-law principles, except where consumer-protection law requires otherwise. Any venue or dispute-resolution clause must be separately reviewed and completed by counsel.",
        ],
      },
      {
        title: "12. Contact",
        paragraphs: [
          "Questions about these Terms may be sent to [INSERT SUPPORT EMAIL] or [INSERT MAILING ADDRESS].",
        ],
      },
    ],
    note: "Complete the legal entity, state, address, and contact details and have counsel review these Terms, especially liability, indemnity, and governing-law provisions, before publication.",
  },
  "email-policy": {
    title: "Email Policy",
    intro:
      "This Email Policy explains how QuickCash may use email to communicate with people who visit our website or submit a request.",
    sections: [
      {
        title: "1. Types of email",
        paragraphs: [
          "Depending on your interaction and choices, we may send service-related messages about a request you submitted, responses to inquiries, account or security notices, and marketing or promotional messages where permitted by law and supported by the required consent.",
        ],
      },
      {
        title: "2. Marketing email choices",
        paragraphs: [
          "You can opt out of marketing emails by using the unsubscribe link included in the message or by contacting [INSERT SUPPORT EMAIL]. We will process opt-out requests within the period required by applicable law. An opt-out from marketing messages does not necessarily stop non-promotional messages needed to respond to a request, provide a service you asked for, or meet legal obligations.",
        ],
      },
      {
        title: "3. Accurate sender information",
        paragraphs: [
          "Our commercial emails should identify the sender accurately, use non-deceptive subject lines, include the Company's valid postal address, and provide a working unsubscribe method as required by applicable law. Company identity and mailing-address placeholders must be completed before any email campaign is sent.",
        ],
      },
      {
        title: "4. Sharing and service providers",
        paragraphs: [
          "We may use email service providers to deliver and manage communications. Any sharing of information with marketing partners is described in our Privacy Policy and must be consistent with applicable law and the choices and consent you provided.",
        ],
      },
      {
        title: "5. Contact",
        paragraphs: [
          "For email preferences or questions, contact [INSERT SUPPORT EMAIL] or write to [INSERT COMPANY MAILING ADDRESS].",
        ],
      },
    ],
    note: "Configure a real unsubscribe and suppression process before sending campaigns. A mailto link alone is not a substitute for a compliant unsubscribe mechanism where one is legally required.",
  },
  "calling-text-policy": {
    title: "Calling & Text Policy",
    intro:
      "This policy describes calls and text messages that may be associated with QuickCash. The exact consent language shown at the point of collection controls; this policy does not create consent where you have not provided it.",
    sections: [
      {
        title: "1. Who may contact you",
        paragraphs: [
          "QuickCash and, where you have provided the required consent and applicable law permits, service providers, marketing partners, or potential lending partners may contact you about a request or related products and services. The identity and role of any partner should be disclosed in the consent language presented when you submit information.",
        ],
      },
      {
        title: "2. Calls and text messages",
        paragraphs: [
          "Calls may be made using manual or automated technologies, and text messages may be sent using automated technology, only where permitted by law and where any required consent has been obtained. The scope of consent depends on the actual disclosure presented to you. Message and data rates may apply. Message frequency varies.",
        ],
      },
      {
        title: "3. Consent is not a condition",
        paragraphs: [
          "Where required by law, your consent to receive marketing calls or texts is not a condition of purchasing goods or services or obtaining a loan. You may submit a request without agreeing to optional marketing communications if the form provides that choice.",
        ],
      },
      {
        title: "4. How to stop messages",
        paragraphs: [
          "For text messages, reply STOP to a message to request that marketing texts to that number stop. You may receive a final confirmation message. For assistance, reply HELP or contact [INSERT SUPPORT PHONE/EMAIL]. Opt-out requests will be handled as required by applicable law. If multiple companies contact you, you may need to opt out separately with each sender unless the applicable consent or law provides otherwise.",
        ],
      },
      {
        title: "5. Revoking consent and do-not-call requests",
        paragraphs: [
          "You may revoke consent or request no further marketing calls by using a reasonable method described in the communication or by contacting [INSERT SUPPORT EMAIL/PHONE]. We will honor valid requests within legally required timeframes. You may also use applicable national, state, or company-specific do-not-call mechanisms.",
        ],
      },
      {
        title: "6. Contact details",
        paragraphs: [
          "For questions about calls or texts, contact [INSERT FULL LEGAL BUSINESS NAME] at [INSERT PHONE], [INSERT EMAIL], or [INSERT POSTAL ADDRESS].",
        ],
      },
    ],
    note: "This page does not replace the required point-of-collection consent disclosure. Have counsel review the exact form language, partner names, dialing technology, recordkeeping, revocation handling, and federal/state calling and texting rules before launch.",
  },
  "advertiser-disclosure": {
    title: "Advertiser Disclosure",
    intro:
      "QuickCash is an advertising and lead-generation website. This disclosure explains our role and the commercial relationships that may affect how the website operates.",
    sections: [
      {
        title: "1. We are not a lender",
        paragraphs: [
          "QuickCash is not a lender, bank, or creditor and does not make loans or credit decisions. We do not set the rates, fees, repayment terms, or approval criteria of third-party providers. Submitting a request through this website does not guarantee that you will be matched with a provider, receive an offer, be approved, or obtain funding.",
        ],
      },
      {
        title: "2. How we may be compensated",
        paragraphs: [
          "We may receive compensation from advertising partners, lead purchasers, marketing networks, or other third parties when a visitor submits information, is referred, or takes another action. Compensation may influence which products, providers, or advertisements appear and the order in which they are presented. Not every provider or product in the market is necessarily represented.",
          "[COMPANY: INSERT THE ACTUAL COMPENSATION MODEL, PARTNER CATEGORIES, AND ANY MATERIAL RELATIONSHIPS. DO NOT PUBLISH THIS PAGE UNTIL VERIFIED.] ",
        ],
      },
      {
        title: "3. No endorsement or guarantee",
        paragraphs: [
          "A listing, advertisement, referral, or link is not a guarantee, endorsement, or recommendation that a provider is suitable for you. Third-party providers are responsible for their own products, eligibility requirements, rates, fees, disclosures, and decisions. Compare available terms and read the provider's documents carefully before proceeding.",
        ],
      },
      {
        title: "4. Review provider terms",
        paragraphs: [
          "If you are connected with a potential lender or other provider, review its identity, licensing where applicable, privacy practices, and complete terms directly. Consider the total cost of credit, including APR, fees, repayment schedule, and consequences of late or missed payments.",
        ],
      },
      {
        title: "5. Contact",
        paragraphs: [
          "Questions about advertising or partner relationships may be sent to [INSERT COMPLIANCE EMAIL] or [INSERT COMPANY MAILING ADDRESS].",
        ],
      },
    ],
    note: "The actual advertiser identity, compensation arrangements, lead recipients, and any material ranking or placement factors must be accurately disclosed. Obtain compliance/legal approval before publication.",
  },
  unsubscribe: {
    title: "Unsubscribe",
    intro:
      "You can use this page to learn how to stop promotional communications from QuickCash. Please use the opt-out method in the message you received for the fastest and most reliable processing.",
    sections: [
      {
        title: "1. Unsubscribe from marketing email",
        paragraphs: [
          'Open a marketing email from QuickCash and select its unsubscribe link, then follow the instructions. You may also email [INSERT SUPPORT EMAIL] with the subject "Unsubscribe" and include the email address receiving the messages. Do not include sensitive financial information.',
        ],
      },
      {
        title: "2. Stop text messages",
        paragraphs: [
          "Reply STOP to the text message to request that messages to that number stop. If you need help, reply HELP or contact [INSERT SUPPORT PHONE/EMAIL]. Message and data rates may apply. If a message was sent by a third-party partner, contact that sender directly as well.",
        ],
      },
      {
        title: "3. Stop marketing calls",
        paragraphs: [
          "Tell the caller you do not wish to receive further marketing calls, or contact [INSERT SUPPORT PHONE/EMAIL] with the telephone number you want suppressed. You may also use applicable do-not-call registration or complaint channels.",
        ],
      },
      {
        title: "4. Processing and service messages",
        paragraphs: [
          "We process valid opt-out requests within the time required by applicable law. You may still receive non-marketing messages that are necessary to respond to a request, confirm an opt-out, protect security, or meet legal obligations. Allow reasonable time for systems and service providers to update suppression lists.",
        ],
      },
      {
        title: "5. Partner communications",
        paragraphs: [
          "QuickCash may share information with partners as described in the Privacy Policy and as permitted by your choices and applicable law. Opting out of QuickCash messages may not automatically unsubscribe you from communications sent independently by a third party. Use that sender's opt-out instructions as well.",
        ],
      },
      {
        title: "6. Need help?",
        paragraphs: [
          "Contact [INSERT FULL LEGAL BUSINESS NAME] at [INSERT SUPPORT EMAIL], [INSERT PHONE], or [INSERT MAILING ADDRESS].",
        ],
      },
    ],
    note: "The Company must implement and test working unsubscribe links, text suppression, internal do-not-call handling, and partner suppression workflows. Replace all contact placeholders before publication.",
  },
  "do-not-sell-or-share": {
    title: "Do Not Sell or Share My Personal Information",
    intro:
      "Some U.S. state privacy laws provide residents with the right to opt out of certain processing of personal information, including a sale or sharing for targeted advertising. This page explains how to submit a request to QuickCash.",
    sections: [
      {
        title: "1. Submit an opt-out request",
        paragraphs: [
          'To request that [INSERT FULL LEGAL BUSINESS NAME] not sell or share your personal information as those terms are defined by applicable law, contact [INSERT PRIVACY EMAIL] with the subject "Do Not Sell or Share My Personal Information". Include enough information for us to locate the relevant record, such as the email address or telephone number you used on the website. Do not send Social Security numbers, bank account details, or other sensitive information.',
        ],
      },
      {
        title: "2. Global Privacy Control",
        paragraphs: [
          "Where required by applicable law, we will process a recognized browser-based opt-out preference signal, such as Global Privacy Control (GPC), as a request to opt out of applicable sale or sharing for the browser or device and, where legally required, the associated account or profile. Our technical implementation must be configured and tested before this statement is relied upon.",
        ],
      },
      {
        title: "3. Verification and authorized agents",
        paragraphs: [
          "We may need to verify your identity or request before acting, using a process proportionate to the sensitivity of the information and the risk of unauthorized access. An authorized agent may submit a request where permitted by law; we may request proof of authorization and may ask you to verify your identity directly.",
        ],
      },
      {
        title: "4. Scope and exceptions",
        paragraphs: [
          "This opt-out applies to processing covered by the applicable law and does not require deletion of information or stop every use or disclosure. Certain disclosures may be permitted or exempt, such as disclosures necessary to provide a service you requested, comply with law, or protect security. We will explain the outcome of a request as required by law.",
        ],
      },
      {
        title: "5. No discrimination",
        paragraphs: [
          'We will not unlawfully discriminate against you for exercising a privacy right. If a law provides a right to appeal our decision, you may do so by replying to our response or contacting [INSERT PRIVACY EMAIL] with the subject "Privacy Request Appeal".',
        ],
      },
      {
        title: "6. Contact",
        paragraphs: [
          "Privacy requests may be sent to [INSERT PRIVACY EMAIL] or [INSERT COMPANY MAILING ADDRESS].",
        ],
      },
    ],
    note: "Do not claim that GPC or other opt-out signals are honored until the site and all relevant vendors are technically configured and tested. Confirm which state laws apply and document the Company's actual sale/sharing practices with counsel.",
  },
  "contact-complaints": {
    title: "Contact & Complaints",
    intro:
      "We welcome questions about the QuickCash website, privacy practices, advertising disclosures, and communications. Use the contact details below once the Company information has been completed.",
    sections: [
      {
        title: "1. General support",
        paragraphs: [
          "Company: [INSERT FULL LEGAL BUSINESS NAME] (doing business as QuickCash)",
          "Mailing address: [INSERT COMPLETE BUSINESS MAILING ADDRESS]",
          "Phone: [INSERT SUPPORT PHONE NUMBER]",
          "Email: [INSERT SUPPORT EMAIL]",
          "Support hours: [INSERT DAYS AND HOURS, INCLUDING TIME ZONE]",
        ],
      },
      {
        title: "2. Privacy requests",
        paragraphs: [
          "For requests to access, correct, delete, or obtain a copy of personal information, or to opt out of certain sale or sharing, contact [INSERT PRIVACY EMAIL]. See our Privacy Policy and Do Not Sell or Share page for more information. We may need to verify your identity before responding.",
        ],
      },
      {
        title: "3. Complaints",
        paragraphs: [
          "If you have a concern about the website, an email, a call, or a text message, contact us with a description of the issue, the date it occurred, and the best way to reach you. Please do not include Social Security numbers, passwords, bank account details, or other sensitive financial information in your message.",
        ],
      },
      {
        title: "4. Third-party lenders and providers",
        paragraphs: [
          "QuickCash does not make lending decisions or provide loans directly. If your concern relates to a loan offer, loan agreement, payment, servicing, or a lender's conduct, contact the lender or provider identified in its documents. We can help identify the appropriate partner only to the extent we have that information.",
        ],
      },
      {
        title: "5. Response times",
        paragraphs: [
          "We aim to acknowledge general inquiries within [INSERT TARGET RESPONSE TIME]. Statutory privacy requests and communication opt-outs will be handled within the timeframes required by applicable law. Response times may vary when identity verification or additional information is needed.",
        ],
      },
    ],
    note: "Replace all contact and response-time placeholders with monitored, operational details before launch. Add any required regulator or complaint escalation information after legal review.",
  },
};

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = policies[slug];
  return policy
    ? {
        title: `${policy.title} | QuickCash`,
        description: policy.intro.slice(0, 155),
        robots: { index: false, follow: false },
      }
    : {};
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();

  return (
    <main className="legal-page">
      <header className="site-header legal-header">
        <Link className="brand" href="/">
          <span className="brand-mark">q</span> quickcash
        </Link>
        <Link className="legal-home-link" href="/">
          ← Back to QuickCash
        </Link>
      </header>
      <div className="legal-shell">
        <div className="legal-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Legal</span>
        </div>
        <div className="legal-heading">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> QUICKCASH · LEGAL
          </span>
          <h1>{policy.title}</h1>
          <p className="legal-updated">Last updated: {updated}</p>
        </div>
        <article className="legal-document">
          <p className="legal-intro">{policy.intro}</p>
          {policy.sections.map((section) => (
            <section className="legal-section" key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {policy.note && (
            <aside className="legal-review-note">
              <strong>Publication note</strong>
              <p>{policy.note}</p>
            </aside>
          )}
        </article>
        <div className="legal-bottom">
          <Link href="/">← Return to QuickCash</Link>
          <span>© {new Date().getFullYear()} QuickCash</span>
        </div>
      </div>
      <footer className="legal-footer">
        <span>
          QuickCash is not a lender and does not make credit decisions.
        </span>
        <nav>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-of-use">Terms</Link>
          <Link href="/contact-complaints">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}

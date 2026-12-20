import type { Metadata } from "next"
import { LegalPage, type LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy | Browntrail",
  description: "Learn what information Browntrail's marketing website handles, how analytics are used, and how to contact us about privacy.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | Browntrail",
    description: "Privacy information for the Browntrail marketing website.",
    type: "website",
  },
}

const sections: LegalSection[] = [
  {
    id: "privacy-introduction",
    title: "Introduction",
    content: <p>Welcome to Browntrail. This policy explains how information may be handled when you visit the Browntrail marketing website, contact us, or use its enquiry form. It applies to <a href="https://browntrail.com">browntrail.com</a>, not to any future product or third-party service with separate terms.</p>,
  },
  {
    id: "privacy-information",
    title: "Information We Collect",
    content: <>
      <h3>Information you provide</h3>
      <p>If you submit the enquiry form, Browntrail receives your name, email address, optional company, inquiry type, message, and contact consent. The enquiry is stored in Airtable and a transactional notification containing the enquiry is sent through Brevo to Browntrail's designated business recipients. Your email address is used as the reply-to address so the team can respond to you.</p>
      <p>If you contact us by email or telephone, we may receive the contact details and information you choose to share in that communication. The website does not ask for payment-card, passport, or government identification details.</p>
      <h3>Technical and usage information</h3>
      <p>The production website includes Vercel Analytics. Analytics and website-delivery infrastructure may process technical or page-usage information. The exact data fields, settings, and retention depend on the deployed provider configuration and should be confirmed before publication.</p>
    </>,
  },
  {
    id: "privacy-use",
    title: "How We Use Information",
    content: <>
      <p>If you contact Browntrail directly, we may use the information you provide to:</p>
      <ul>
        <li>Respond to your question or inquiry.</li>
        <li>Discuss Browntrail and the product concepts described on this website.</li>
        <li>Understand production website usage through the analytics integration.</li>
        <li>Protect the website and meet applicable legal obligations.</li>
      </ul>
      <p>Enquiry form information is used to respond to your inquiry and is not used to subscribe you to promotional messages. This website has no booking, payment, or account workflow.</p>
    </>,
  },
  {
    id: "privacy-cookies",
    title: "Cookies and Analytics",
    content: <>
      <p>The production website includes Vercel Analytics. This codebase does not include a cookie-consent banner or cookie-preference settings. We have not verified the current deployment's analytics, cookie, or browser-storage behavior; that configuration and any consent requirements should be checked before publication.</p>
      <p>You can manage or disable cookies through your browser settings. This does not replace any consent controls required by applicable law.</p>
    </>,
  },
  {
    id: "privacy-third-parties",
    title: "Third-Party Services",
    content: <>
      <p>Enquiry form submissions are processed by Airtable for storage and Brevo for transactional email notifications. Vercel provides website hosting and analytics. Each provider may process information under its own terms, privacy notices, and configured retention settings.</p>
      <p>The marketing website does not include a booking or payment workflow. It also provides email and telephone links; choosing either opens the communication application configured on your device.</p>
    </>,
  },
  {
    id: "privacy-sharing",
    title: "Information Sharing",
    content: <>
      <p>Enquiry form information is shared with Airtable to store and manage the enquiry and with Brevo to deliver a notification to Browntrail's designated business recipients. The notification includes the submitted details and uses your email address as its reply-to address. The providers involved may process information in accordance with their own terms and privacy practices.</p>
      <p>If you contact us by email or telephone, your communication will pass through the providers involved in sending and receiving it.</p>
      <p>Information may also be disclosed where required by law or where necessary to address a security or legal issue, subject to applicable law.</p>
    </>,
  },
  {
    id: "privacy-security",
    title: "Data Security",
    content: <>
      <p>The website configuration includes transport-security and other HTTP security headers. These website-level measures do not guarantee the security of internet communications or of messages handled by external email and telephone providers.</p>
      <p>Please do not send passwords, payment details, government identification, or other sensitive information through general inquiries.</p>
    </>,
  },
  {
    id: "privacy-retention",
    title: "Data Retention",
    content: <>
      <p>Enquiry records are retained in Airtable, and notification data may be retained by Brevo, according to the account settings and retention practices configured with those providers. Browntrail has not specified a retention period on this page; the applicable retention settings should be confirmed and reviewed. Messages received through direct email or telephone may also be retained by the providers involved. Analytics retention depends on the deployed provider configuration.</p>
    </>,
  },
  {
    id: "privacy-rights",
    title: "Your Privacy Rights",
    content: <>
      <p>Privacy rights depend on the laws that apply to you and to Browntrail. Where available under applicable law, these may include the right to request access to, correction of, or deletion of personal information, to withdraw consent, or to object to or restrict certain processing.</p>
      <p>To make a privacy request, contact us using the details below. We may need to verify your identity before responding. The relevant legal jurisdiction and request-handling process should be confirmed before publication.</p>
    </>,
  },
  {
    id: "privacy-marketing",
    title: "Marketing Communications",
    content: <p>This website does not currently provide a newsletter signup or marketing subscription. The enquiry form's contact checkbox relates to the inquiry and does not subscribe you to promotional messages.</p>,
  },
  {
    id: "privacy-children",
    title: "Children's Privacy",
    content: <p>The marketing website is for a general audience and is not specifically directed at children. We do not knowingly seek personal information from children through this website. If you believe a child has sent us information, please contact us so we can review the matter.</p>,
  },
  {
    id: "privacy-changes",
    title: "Changes to This Policy",
    content: <p>We may update this policy if the website, its analytics configuration, or our practices change. The latest version and its revision date will appear on this page. Any legally required notice or consent will be handled as required by applicable law.</p>,
  },
  {
    id: "privacy-contact",
    title: "Contact Information",
    content: <>
      <p>For questions or requests about this policy or privacy, contact Browntrail:</p>
      <address><strong>Browntrail</strong><br /><a href="mailto:contact@browntrail.com">contact@browntrail.com</a><br /><a href="tel:+911234567889">+91 1234567889</a><br /><a href="https://browntrail.com">browntrail.com</a></address>
    </>,
  },
]

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" summary="How information is handled when you visit Browntrail's marketing website or contact us." sections={sections} />
}

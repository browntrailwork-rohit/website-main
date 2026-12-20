import type { Metadata } from "next"
import { LegalPage, type LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Terms & Conditions | Browntrail",
  description: "Read the terms for using Browntrail's marketing website and the travel information and product concepts shown on it.",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: "Terms & Conditions | Browntrail",
    description: "Terms for the Browntrail marketing website.",
    type: "website",
  },
}

const sections: LegalSection[] = [
  {
    id: "terms-introduction",
    title: "Introduction and Acceptance",
    content: <p>These Terms &amp; Conditions apply to your use of the Browntrail marketing website at <a href="https://browntrail.com">browntrail.com</a>. By using the website, you agree to these terms to the extent permitted by applicable law. If you do not agree, please stop using the website.</p>,
  },
  {
    id: "terms-about",
    title: "About Browntrail",
    content: <p>Browntrail is a travel technology brand focused on helping travellers and travel professionals make more informed decisions about experiences, where to stay, hotel fit, and price. This website describes Browntrail's approach and product concepts; it is not a live travel-planning or booking service. Features described may be conceptual, under development, or dependent on future integrations.</p>,
  },
  {
    id: "terms-website-use",
    title: "Website Use",
    content: <p>This website is provided for information, product awareness, and business inquiries. It does not create an account, accept payment, or make hotel or travel reservations. The contact form is currently not connected to a submission service and displays a notice that submissions have not been sent. You can instead contact Browntrail using the email or telephone details on the site.</p>,
  },
  {
    id: "terms-responsibilities",
    title: "User Responsibilities",
    content: <>
      <p>You agree to use the website lawfully and responsibly. You must not:</p>
      <ul>
        <li>Use the website for unlawful, fraudulent, or unauthorized activity.</li>
        <li>Attempt to gain unauthorized access to the website or its infrastructure.</li>
        <li>Introduce malicious software or interfere with the website's operation.</li>
        <li>Submit information you are not authorized to share, or knowingly provide false or misleading information.</li>
        <li>Copy or extract website content in a way that infringes rights or violates applicable law.</li>
      </ul>
      <p>We may take reasonable steps to protect the website from misuse, subject to applicable law.</p>
    </>,
  },
  {
    id: "terms-travel-information",
    title: "Travel Recommendations and Information",
    content: <p>Destination descriptions, attraction suggestions, hotel examples, itinerary previews, maps, and other travel material on this marketing website are informational and may be illustrative. They are not a guarantee that a recommendation is suitable, available, current, or complete. Conditions can vary with dates, preferences, local rules, weather, transportation, and provider policies. Verify important details independently before making travel arrangements.</p>,
  },
  {
    id: "terms-pricing",
    title: "Hotel Pricing and Availability",
    content: <p>Prices, discounts, offers, comparisons, and hotel examples shown on this marketing website are illustrative, not live quotes or confirmed availability. Actual totals can depend on travel dates, inventory, taxes, fees, currency changes, offer eligibility, and provider terms. Confirm the final price, availability, cancellation terms, and other conditions directly with the relevant provider before booking.</p>,
  },
  {
    id: "terms-third-parties",
    title: "Third-Party Booking Platforms",
    content: <p>This marketing website does not currently process bookings or provide a live booking-platform integration. Any third-party services discussed as part of a product concept are not a statement of an existing partnership or endorsement. If you later use an independent provider, that provider's terms, privacy policy, prices, and service conditions will apply to your interaction with it.</p>,
  },
  {
    id: "terms-business-solutions",
    title: "Travel Agent and Business Concepts",
    content: <p>Descriptions of possible travel-agent, agency, and partner workflows on this website are informational product concepts. A contact inquiry or demonstration request does not create a commercial relationship, promise a service, or establish pricing or other contractual terms. Any future commercial arrangement would require separate agreed terms.</p>,
  },
  {
    id: "terms-submissions",
    title: "User Submissions and Communications",
    content: <p>Do not send confidential third-party information, passwords, payment details, or other sensitive information through general communications. The website's enquiry form currently does not transmit submissions. If you contact Browntrail directly, only send information you are authorized to share. See the <a href="/privacy-policy">Privacy Policy</a> for information about privacy and contact handling.</p>,
  },
  {
    id: "terms-intellectual-property",
    title: "Intellectual Property",
    content: <p>The Browntrail name, logo, original website text, design, and product illustrations are protected by applicable intellectual-property laws and are owned by Browntrail or used with permission, as applicable. Photographs and third-party marks remain subject to the rights of their respective owners. Except where permitted by law or authorized by the rights holder, you may not reproduce, distribute, modify, or commercially exploit protected materials.</p>,
  },
  {
    id: "terms-availability",
    title: "Website Availability",
    content: <p>We may update or change website content and functionality. Access may occasionally be interrupted by maintenance, technical issues, or circumstances beyond our control. We do not guarantee uninterrupted or error-free availability.</p>,
  },
  {
    id: "terms-disclaimer",
    title: "Disclaimer of Warranties",
    content: <p>To the extent permitted by applicable law, the website and its content are provided on an as-available basis. We aim to keep information useful, but do not guarantee that it is always complete, accurate, current, or suitable for a particular decision. Nothing in these terms excludes a warranty or consumer protection that cannot lawfully be excluded.</p>,
  },
  {
    id: "terms-liability",
    title: "Limitation of Liability",
    content: <p>To the extent permitted by applicable law, Browntrail is not responsible for indirect or consequential loss arising from use of or inability to use this informational website, reliance on illustrative travel material, changes in third-party prices or availability, or independent provider conduct. Nothing in these terms limits liability where such a limit is prohibited by applicable law.</p>,
  },
  {
    id: "terms-privacy",
    title: "Privacy",
    content: <p>Your use of this website is also covered by our <a href="/privacy-policy">Privacy Policy</a>, which describes the site's current contact form and analytics behavior.</p>,
  },
  {
    id: "terms-changes",
    title: "Changes to These Terms",
    content: <p>We may revise these terms when the website, product concepts, or applicable requirements change. The current version and its revision date will be published on this page. Any legally required notice or consent will be provided as required by applicable law.</p>,
  },
  {
    id: "terms-governing-law",
    title: "Governing Law and Dispute Resolution",
    content: <p>These terms do not specify a governing law or court jurisdiction because that business information has not been provided for this draft. Applicable mandatory legal protections remain unaffected. Browntrail should confirm the appropriate governing law, forum, and dispute process before publication.</p>,
  },
  {
    id: "terms-severability",
    title: "Severability",
    content: <p>If a provision of these terms is found unenforceable, the remaining provisions continue to apply to the extent permitted by applicable law.</p>,
  },
  {
    id: "terms-contact",
    title: "Contact Information",
    content: <>
      <p>For questions about these terms, contact Browntrail:</p>
      <address><strong>Browntrail</strong><br /><a href="mailto:contact@browntrail.com">contact@browntrail.com</a><br /><a href="tel:+911234567889">+91 1234567889</a><br /><a href="https://browntrail.com">browntrail.com</a></address>
    </>,
  },
]

export default function TermsAndConditionsPage() {
  return <LegalPage title="Terms & Conditions" summary="The terms for using Browntrail's marketing website and the travel information and concepts it presents." sections={sections} />
}

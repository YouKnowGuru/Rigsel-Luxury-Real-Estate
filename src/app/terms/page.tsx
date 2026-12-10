"use client";

import {
  FileText,
  Scale,
  ShieldCheck,
  Anchor,
  Gavel,
  AlertCircle,
  UserCheck,
  Home,
  Ban,
  Link2,
  RefreshCw,
  Landmark,
  CreditCard,
  Mail,
} from "lucide-react";
import {
  LegalDocument,
  type LegalSection,
} from "@/components/layout/LegalDocument";

const sections: LegalSection[] = [
  {
    icon: FileText,
    title: "Acceptance of terms.",
    content:
      "By accessing or using this website, its enquiry forms, chat features, or any related service operated by PHOJAA95 Real Estate, you agree to be bound by these Terms and Conditions and by all applicable laws of the Kingdom of Bhutan. If you do not agree, please discontinue use of the site.",
  },
  {
    icon: UserCheck,
    title: "Eligibility.",
    content:
      "You must be at least 18 years old and legally capable of entering into a contract to use our services. By submitting an enquiry you confirm that the information you provide is your own and that you are authorised to share it.",
  },
  {
    icon: Home,
    title: "Our role as facilitator.",
    content:
      "PHOJAA95 Real Estate acts as a facilitator connecting prospective buyers, sellers, tenants, and landlords. Unless explicitly stated in writing, we are not the legal owner of a listed property, nor do we provide legal, financial, tax, or valuation advice.",
  },
  {
    icon: ShieldCheck,
    title: "Listing accuracy.",
    content:
      "We take reasonable care to present listings accurately, but property details are supplied by third parties and can change. Listings are provided for informational purposes only and do not constitute an offer or a warranty.",
    bullets: [
      "Independently verify thram records, area, boundaries, ownership, and approvals before paying any deposit.",
      "Photographs, dimensions, and amenity descriptions are indicative and should be confirmed during a site visit.",
      "Prices, availability, and status may change without notice; confirm current details with our team.",
    ],
  },
  {
    icon: Scale,
    title: "Property transactions.",
    content:
      "Any transaction must comply with the Land Act of Bhutan, local thromde or gewog regulations, and other relevant property laws. We strongly recommend engaging a qualified lawyer and completing due diligence before signing any agreement or transferring funds.",
  },
  {
    icon: Landmark,
    title: "Documents and approvals.",
    content:
      "Buyers and sellers are responsible for obtaining the documents, consents, and approvals required for their transaction. We can coordinate paperwork and introductions, but we cannot guarantee the outcome of any application, transfer, or registration process.",
  },
  {
    icon: CreditCard,
    title: "Fees and payments.",
    content:
      "Where a service fee applies, it will be disclosed to you before you commit. Any commission, stamp duty, registration charges, taxes, or bank costs are handled in accordance with the agreement between the parties and applicable law.",
    bullets: [
      "Do not transfer money to an individual account without first confirming the recipient and purpose in writing.",
      "We will never ask you to pay an undisclosed fee by phone or through an unverified link.",
    ],
  },
  {
    icon: Anchor,
    title: "User obligations.",
    content:
      "You agree to provide accurate contact details, respond honestly to follow-up questions, and use the site only for lawful purposes. You are responsible for maintaining the confidentiality of any account credentials issued to you.",
  },
  {
    icon: Ban,
    title: "Prohibited use.",
    content:
      "You may not misuse the website or interfere with its operation. Prohibited activity includes, but is not limited to, the examples below.",
    bullets: [
      "Submitting false enquiries, impersonating another person, or publishing misleading listing information.",
      "Scraping, scraping-adjacent bulk extraction, or automated access that overloads our servers.",
      "Attempting to gain unauthorised access to admin areas, user data, or third-party accounts.",
      "Using the site to advertise unrelated goods, distribute malware, or breach any applicable law.",
    ],
  },
  {
    icon: Link2,
    title: "Third-party websites.",
    content:
      "Our pages may link to external sites, including mapping, payment, or partner services. Those sites operate under their own terms and privacy practices. We do not control and are not responsible for their content or availability.",
  },
  {
    icon: Gavel,
    title: "Intellectual property.",
    content:
      "All site content — including text, images, logos, design, and software — is owned by or licensed to PHOJAA95 Real Estate. You may view and share links for personal use, but may not copy, reproduce, modify, or distribute it commercially without our express written permission.",
  },
  {
    icon: AlertCircle,
    title: "Limitation of liability.",
    content:
      "To the fullest extent permitted by law, PHOJAA95 Real Estate is not liable for indirect, incidental, or consequential damages arising from use of this site, from information provided by third parties, or from any property transaction between other parties.",
  },
  {
    icon: RefreshCw,
    title: "Changes to these terms.",
    content:
      "We may update these terms to reflect changes to our services or legal requirements. Revised terms take effect when published on this page, and the 'last updated' date below will be changed accordingly.",
  },
  {
    icon: Mail,
    title: "Governing law and contact.",
    content:
      "These terms are governed by the laws of the Kingdom of Bhutan, and disputes shall be subject to the courts of Bhutan. If you have a question about any clause, contact us and we will be happy to clarify it before you proceed.",
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Terms & conditions."
      subtitle="Please read these terms carefully before using the PHOJAA95 Real Estate website or services."
      breadcrumbLabel="Terms"
      sections={sections}
      lastUpdated="10 December 2026"
      relatedHref="/privacy"
      relatedLabel="Read our privacy policy"
      contactIntro="Questions about these terms? Reach out — we're happy to clarify."
    />
  );
}

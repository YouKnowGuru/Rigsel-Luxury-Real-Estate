"use client";

import {
  Eye,
  Database,
  SlidersHorizontal,
  Cookie,
  Share2,
  Bot,
  Clock3,
  Lock,
  ShieldCheck,
  Link2,
  Baby,
  RefreshCw,
  Mail,
} from "lucide-react";
import {
  LegalDocument,
  type LegalSection,
} from "@/components/layout/LegalDocument";

const sections: LegalSection[] = [
  {
    icon: Eye,
    title: "About this policy.",
    content:
      "This Privacy Policy explains what information PHOJAA95 Real Estate collects when you visit our website, submit an enquiry, use our chat features, or contact us, and how that information is used, stored, and shared. It applies to this website and the services linked from it, but not to third-party sites we link to.",
  },
  {
    icon: Database,
    title: "Information we collect.",
    content:
      "We collect only the information we need to respond to you and operate the site. Depending on how you use it, that may include the following.",
    bullets: [
      "Details you provide in contact, property, or project enquiry forms — such as your name, email address, phone number, location, budget, and the content of your message.",
      "Property preferences or project briefs you submit, including documents or images you choose to upload.",
      "Messages you send through the property chat widget or the Phojaa A1 assistant.",
      "Administrator account details issued to authorised staff, which are protected by authentication controls.",
      "Technical information gathered automatically, such as IP address, browser type, device type, pages viewed, referring page, and timestamps.",
    ],
  },
  {
    icon: SlidersHorizontal,
    title: "How we use your information.",
    content:
      "We use your information to provide the service you asked for and to keep the site reliable. Specifically, we may use it to:",
    bullets: [
      "Answer your enquiry, arrange viewings, and connect you with the right person on our team.",
      "Match you with relevant listings or share your enquiry with the seller or landlord where needed to facilitate a transaction.",
      "Respond to support requests and maintain conversation history so you can resume a chat.",
      "Protect the site against spam, misuse, and unauthorised access, and to diagnose technical issues.",
      "Send you information you requested, or occasional updates where you have agreed to receive them.",
      "Comply with legal obligations and enforce our Terms & conditions.",
    ],
  },
  {
    icon: Cookie,
    title: "Cookies and browser storage.",
    content:
      "We use a small number of essential cookies and browser storage features to make the site work. We do not currently use third-party advertising or analytics cookies.",
    bullets: [
      "Authentication cookies are used to keep authorised administrators signed in and to protect forms against cross-site request forgery.",
      "Your light or dark theme choice is stored locally in your browser.",
      "Chat identifiers and conversation history are stored in your browser so an in-progress conversation survives a refresh; you can clear them at any time through your browser settings.",
    ],
  },
  {
    icon: Share2,
    title: "How we share information.",
    content:
      "We do not sell your personal information. We share it only in the limited circumstances described below.",
    bullets: [
      "With the other party to an inquiry — for example, passing a buyer's enquiry to a seller so they can respond — where this is needed to facilitate the property discussion.",
      "With service providers that host our database, store images, deliver email, or help us operate the website; they may use the data only to provide those services to us.",
      "When required by law, court order, or a lawful request from a competent authority.",
      "To protect the rights, safety, and property of our users, our team, or the public.",
      "In connection with a merger, acquisition, or transfer of business assets, subject to appropriate confidentiality safeguards.",
    ],
  },
  {
    icon: Bot,
    title: "AI assistant and chat messages.",
    content:
      "The Phojaa A1 assistant and the property chat widget process the messages you send in order to generate helpful replies and to allow our team to follow up. Please do not include sensitive personal, financial, or identity-document details in a chat message. Chat content is treated as confidential within our team and is not used for advertising.",
  },
  {
    icon: Clock3,
    title: "How long we keep information.",
    content:
      "We keep enquiry and correspondence records for as long as needed to answer you, maintain a business record, and meet any legal or regulatory requirement. Conversation history stored in your browser remains there until you clear it. Technical logs are retained only for a reasonable period for security and troubleshooting, after which they are removed or anonymised.",
  },
  {
    icon: Lock,
    title: "Data security.",
    content:
      "We use reasonable technical and organisational safeguards, including encrypted connections, restricted staff access, and authentication controls. However, no method of transmission or storage is completely secure, so we cannot guarantee absolute security. Please protect your device and contact details, and let us know promptly if you suspect unauthorised use of your information.",
  },
  {
    icon: ShieldCheck,
    title: "Your choices and rights.",
    content:
      "You can ask us about the information we hold about you and request that it be corrected or removed. You may also withdraw any consent you have given or object to a particular use of your data.",
    bullets: [
      "Request access to, or a copy of, the personal information you have provided to us.",
      "Ask us to correct inaccurate details or delete information that is no longer needed.",
      "Opt out of non-essential communications by telling us or using any unsubscribe option provided.",
      "Clear cookies and browser storage through your browser settings at any time.",
    ],
  },
  {
    icon: Link2,
    title: "Links to other websites.",
    content:
      "Our website may link to external services such as maps, payment providers, or partner sites. Those services are governed by their own privacy policies, and we are not responsible for their practices. Please review their policies before submitting personal information.",
  },
  {
    icon: Baby,
    title: "Children's privacy.",
    content:
      "Our property services are intended for adults. We do not knowingly collect personal information from anyone under 18 years of age. If you believe a child has provided us with information, contact us and we will delete it promptly.",
  },
  {
    icon: RefreshCw,
    title: "Changes to this policy.",
    content:
      "We may revise this Privacy Policy as our practices or legal obligations change. Updates will be published on this page with a revised 'last updated' date, and we will take reasonable steps to notify you of significant changes.",
  },
  {
    icon: Mail,
    title: "Contact us.",
    content:
      "For any privacy question, request, or complaint, contact PHOJAA95 Real Estate using the details on our Contact page. We aim to respond to verified requests within a reasonable time.",
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Privacy policy."
      subtitle="Learn what information we collect, why we collect it, and the choices you have."
      breadcrumbLabel="Privacy"
      sections={sections}
      lastUpdated="10 December 2026"
      relatedHref="/terms"
      relatedLabel="Read our terms & conditions"
      contactIntro="Questions about how we handle your data? Reach out — we're happy to help."
    />
  );
}

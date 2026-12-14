import { Link } from 'react-router-dom'
import LegalLayout from '../components/shared/LegalLayout'

export default function Terms() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      docTitle="Terms & Conditions — IRA Estates"
      updated="14 December 2026"
    >
      <p>
        These terms govern your use of www.iraestates.in (the "Website"), operated by IRA Estates
        ("IRA Estates", "we", "us" or "our"). By using the Website you agree to these terms. If you
        do not agree, please do not use the Website.
      </p>

      <h2>1. Information only, not an offer</h2>
      <p>
        The Website gives general information about IRA Estates and its projects. Nothing on it is
        an offer, invitation to offer, or agreement of sale, and nothing on it forms part of any
        contract. A sale is binding only when both parties sign a written agreement for sale, and
        the terms of that agreement will prevail over anything on the Website.
      </p>

      <h2>2. Images, plans and specifications</h2>
      <p>
        All renders, photographs, walkthroughs, floor plans, layouts, areas, specifications,
        amenities and furnishings shown are artistic impressions and indicative only. Furniture,
        fittings, landscaping and décor shown are for illustration and are not part of the offering
        unless stated in the agreement for sale. Areas, layouts and specifications may change at
        the sole discretion of IRA Estates or as required by the authorities.
      </p>

      <h2>3. Prices and availability</h2>
      <p>
        Prices, payment plans, offers and availability mentioned on the Website or in our messages
        are indicative, may change without notice, and are confirmed only in writing. Prices
        usually exclude stamp duty, registration charges, GST, maintenance deposits and other
        statutory or one-time charges unless stated otherwise.
      </p>

      <h2>4. Approvals and registration</h2>
      <p>
        Project approvals and, where applicable, registration details under the Real Estate
        (Regulation and Development) Act, 2016 are shared on request and in the agreement for sale.
        Please verify all approvals, title documents and project details independently before
        making any purchase decision.
      </p>

      <h2>5. Do your own due diligence</h2>
      <p>
        Statements about locations, connectivity, nearby developments, rental income, returns or
        capital appreciation, including in our blog articles, are general opinions and not
        investment, legal or tax advice. Property values can fall as well as rise. Please seek
        independent professional advice before you buy.
      </p>

      <h2>6. Contacting you</h2>
      <p>
        When you submit an enquiry, call us or message us, you authorise IRA Estates and its
        authorised representatives to contact you by phone, WhatsApp, SMS or email about your
        enquiry and our projects, even if your number is on the DND registry. You can withdraw
        this at any time. How we handle your data is set out in our{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>7. Intellectual property</h2>
      <p>
        The IRA Estates name and logo, and all text, images, renders, videos, designs and other
        content on the Website belong to IRA Estates or its licensors. You may view and share pages
        for personal, non-commercial use. You may not copy, reproduce, modify or use them
        commercially without our written permission.
      </p>

      <h2>8. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>submit false information or another person's details through our forms;</li>
        <li>use the Website for anything unlawful, misleading or harmful;</li>
        <li>try to gain unauthorised access to, disrupt or damage the Website or its systems;</li>
        <li>scrape, copy or harvest content or data from the Website by automated means.</li>
      </ul>

      <h2>9. Third-party links and services</h2>
      <p>
        The Website links to and uses third-party services such as WhatsApp, Google Maps,
        Instagram, Facebook and HubSpot. We are not responsible for their content, availability or
        practices, and your use of them is governed by their own terms.
      </p>

      <h2>10. No warranty</h2>
      <p>
        We try to keep the Website accurate and available, but it is provided "as is". We do not
        guarantee that the information on it is complete, current or error-free, or that the
        Website will always be available or free of viruses.
      </p>

      <h2>11. Limitation of liability</h2>
      <p>
        To the extent the law allows, IRA Estates, its directors, employees and partners are not
        liable for any loss or damage, direct or indirect, arising from your use of the Website or
        your reliance on its content.
      </p>

      <h2>12. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The date at the top shows when they were last
        changed. Continued use of the Website after a change means you accept the updated terms.
      </p>

      <h2>13. Governing law and jurisdiction</h2>
      <p>
        These terms are governed by the laws of India. Courts in Goa have exclusive jurisdiction
        over any dispute arising from them or from your use of the Website.
      </p>

      <h2>14. Contact</h2>
      <address>
        IRA Estates<br />
        Benaulim, South Goa — 403716, Goa, India<br />
        Phone / WhatsApp: <a href="tel:+919310485687">+91 93104 85687</a>
      </address>
    </LegalLayout>
  )
}

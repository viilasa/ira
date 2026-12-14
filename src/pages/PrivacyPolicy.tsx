import { Link } from 'react-router-dom'
import LegalLayout from '../components/shared/LegalLayout'

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      docTitle="Privacy Policy — IRA Estates"
      updated="14 December 2026"
    >
      <p>
        IRA Estates ("IRA Estates", "we", "us" or "our") respects your privacy. This policy explains
        what personal data we collect when you visit www.iraestates.in (the "Website") or contact us,
        how we use it, and the choices you have. It is written to meet the Digital Personal Data
        Protection Act, 2023 and the Information Technology Act, 2000 and the rules made under them.
      </p>

      <h2>1. Information we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li>Your name, phone number, email address and city, when you fill in an enquiry form.</li>
        <li>
          Your messages and any details you share when you write to us, call us or chat with us on
          WhatsApp, such as your budget, the villa you are interested in or when you would like to
          visit.
        </li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>
          Device and usage data: your IP address, browser type, device type, pages visited, time
          spent on pages and the website or advertisement that brought you here.
        </li>
        <li>Cookies and similar technologies, described in section 4.</li>
      </ul>
      <p>
        We do not knowingly collect personal data from anyone under 18, and we do not collect
        sensitive personal data such as financial account details or passwords through this
        Website.
      </p>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and share prices, floor plans, brochures and availability.</li>
        <li>To arrange site visits and follow up on your interest in our projects.</li>
        <li>
          To send you updates about our current and upcoming projects by phone, WhatsApp, SMS or
          email. You can opt out at any time.
        </li>
        <li>To measure and improve the Website and our advertising.</li>
        <li>To meet legal, tax and regulatory requirements and to protect our rights.</li>
      </ul>
      <p>
        By submitting an enquiry you consent to being contacted by IRA Estates about your enquiry,
        even if your number is registered on the National Do Not Call (DND) registry.
      </p>

      <h2>3. Who we share it with</h2>
      <p>We do not sell your personal data. We share it only with:</p>
      <ul>
        <li>
          Service providers who help us run the Website and our sales process, such as HubSpot
          (enquiry forms and customer records), Google (analytics, Tag Manager and Google Ads),
          Meta (WhatsApp and advertising), Cloudinary (image hosting) and our hosting provider.
          They may process data outside India under their own safeguards.
        </li>
        <li>
          Our authorised sales partners, channel partners and legal advisors, where needed to
          handle your enquiry or purchase.
        </li>
        <li>
          Government or law-enforcement bodies, when the law requires it.
        </li>
      </ul>

      <h2>4. Cookies and tracking</h2>
      <p>
        We use cookies and tags from Google Tag Manager, Google Analytics, Google Ads and HubSpot to
        understand how visitors use the Website and to show our advertisements to people who may be
        interested in them, including people who have visited the Website before. You can block or
        delete cookies in your browser settings, and you can manage ad personalisation at{' '}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
          adssettings.google.com
        </a>
        . Some parts of the Website, such as the enquiry form, may not work properly without
        cookies.
      </p>

      <h2>5. How long we keep it</h2>
      <p>
        We keep enquiry data for as long as needed to respond to you and pursue a possible sale,
        and for up to three years after our last contact with you, unless you ask us to delete it
        sooner or the law requires us to keep it longer (for example, records of a completed sale).
      </p>

      <h2>6. How we protect it</h2>
      <p>
        We use reasonable security practices, including encrypted (HTTPS) connections and access
        controls on the tools that store your data. No method of transmission over the internet is
        completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>7. Your rights</h2>
      <p>Under Indian data-protection law you can:</p>
      <ul>
        <li>ask what personal data we hold about you and how it is used;</li>
        <li>ask us to correct, complete, update or erase it;</li>
        <li>withdraw your consent to further processing or marketing messages;</li>
        <li>nominate another person to exercise these rights if you die or become incapacitated;</li>
        <li>raise a grievance with us, and then with the Data Protection Board of India.</li>
      </ul>
      <p>
        To use any of these rights, contact us using the details below. We will respond within 30
        days. To stop WhatsApp messages, you can also simply reply "STOP".
      </p>

      <h2>8. Links to other websites</h2>
      <p>
        The Website links to third-party sites such as WhatsApp, Instagram and Facebook. Their
        privacy practices are governed by their own policies, not this one.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows when it was last
        changed. Continued use of the Website after a change means you accept the updated policy.
      </p>

      <h2>10. Contact and grievance officer</h2>
      <p>
        For questions, requests or complaints about your personal data, contact:
      </p>
      <address>
        Grievance Officer, IRA Estates<br />
        Benaulim, South Goa — 403716, Goa, India<br />
        Phone / WhatsApp: <a href="tel:+919310485687">+91 93104 85687</a>
      </address>
      <p>
        See also our <Link to="/terms">Terms &amp; Conditions</Link>.
      </p>
    </LegalLayout>
  )
}

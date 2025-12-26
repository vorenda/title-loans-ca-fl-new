import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy | Direct Title Loans',
  description: 'Read our comprehensive privacy policy to understand how Direct Title Loans collects, uses, and protects your personal information.',
  robots: 'index, follow',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="January 1, 2025">
      <p className="lead text-xl text-gray-700 mb-6">
        This Privacy Policy describes how Direct Title Loans ("we," "us," or "our") collects, uses, discloses,
        and protects your personal information when you use our website and services.
      </p>

      <h2 id="section-1" className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
      <p className="mb-4">We collect several types of information from and about users of our services, including:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Personal Information:</strong> Name, address, email, phone number, Social Security number, driver's license number</li>
        <li><strong>Financial Information:</strong> Income, employment details, bank account information</li>
        <li><strong>Vehicle Information:</strong> Make, model, year, VIN, title details, vehicle photos</li>
        <li><strong>Technical Information:</strong> IP address, browser type, device information, cookies</li>
      </ul>

      <h2 id="section-2" className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
      <p className="mb-4">We use the information we collect to:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>Process your loan application and determine eligibility</li>
        <li>Verify your identity and prevent fraud</li>
        <li>Communicate with you about your application and loan</li>
        <li>Comply with legal and regulatory requirements</li>
        <li>Improve our website and services</li>
        <li>Send marketing communications (with your consent)</li>
      </ul>

      <h2 id="section-3" className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Information Sharing and Disclosure</h2>
      <p className="mb-4">We may share your information with:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Service Providers:</strong> Third parties who perform services on our behalf</li>
        <li><strong>Lenders and Financial Institutions:</strong> To facilitate your loan</li>
        <li><strong>Credit Bureaus:</strong> To verify your credit and report payment history</li>
        <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
        <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
      </ul>
      <p className="mb-4">
        <strong>We do not sell your personal information to third parties for marketing purposes.</strong>
      </p>

      <h2 id="section-4" className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Cookies and Tracking Technologies</h2>
      <p className="mb-4">
        We use cookies, web beacons, and similar technologies to enhance your experience, analyze usage, and deliver
        personalized content. You can control cookies through your browser settings, but disabling cookies may limit
        your ability to use certain features of our website.
      </p>

      <h2 id="section-5" className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Data Security</h2>
      <p className="mb-4">
        We implement industry-standard security measures to protect your personal information from unauthorized access,
        disclosure, alteration, and destruction. These measures include encryption, secure servers, firewalls, and
        regular security audits. However, no method of transmission over the Internet is 100% secure.
      </p>

      <h2 id="section-6" className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Your Rights and Choices</h2>
      <p className="mb-4">Depending on your location, you may have the following rights:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
        <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
        <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal requirements)</li>
        <li><strong>Opt-Out:</strong> Opt out of marketing communications at any time</li>
        <li><strong>Do Not Sell:</strong> California residents can opt out of the sale of personal information</li>
      </ul>
      <p className="mb-4">
        To exercise your rights, contact us at{' '}
        <a href="mailto:privacy@directtitleloans.com" className="text-primary hover:text-primary-dark underline">
          privacy@directtitleloans.com
        </a>{' '}
        or call <a href="tel:+18005551234" className="text-primary hover:text-primary-dark underline">(800) 555-1234</a>.
      </p>

      <h2 id="section-7" className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Data Retention</h2>
      <p className="mb-4">
        We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy,
        comply with legal obligations, resolve disputes, and enforce our agreements. Typically, we retain loan application
        and account information for 7 years after account closure.
      </p>

      <h2 id="section-8" className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Children's Privacy</h2>
      <p className="mb-4">
        Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information
        from children. If we learn that we have collected information from a child under 18, we will delete it promptly.
      </p>

      <h2 id="section-9" className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Third-Party Links</h2>
      <p className="mb-4">
        Our website may contain links to third-party websites. We are not responsible for the privacy practices of these
        external sites. We encourage you to review the privacy policies of any third-party sites you visit.
      </p>

      <h2 id="section-10" className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. California Privacy Rights</h2>
      <p className="mb-4">
        California residents have additional rights under the California Consumer Privacy Act (CCPA). See our{' '}
        <Link href="/ccpa" className="text-primary hover:text-primary-dark underline">
          CCPA Privacy Rights page
        </Link>{' '}
        for detailed information about California-specific rights and how to exercise them.
      </p>

      <h2 id="section-11" className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Virginia Privacy Rights</h2>
      <p className="mb-4">
        Virginia residents have rights under the Virginia Consumer Data Protection Act (VCDPA), including the right to
        access, correct, delete, and obtain a copy of personal data, as well as the right to opt out of targeted advertising
        and the sale of personal data.
      </p>

      <h2 id="section-12" className="text-2xl font-bold text-gray-900 mt-8 mb-4">12. Changes to This Privacy Policy</h2>
      <p className="mb-4">
        We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the
        updated policy on our website and updating the "Last Updated" date. Your continued use of our services after
        changes are posted constitutes your acceptance of the updated policy.
      </p>

      <h2 id="section-13" className="text-2xl font-bold text-gray-900 mt-8 mb-4">13. Contact Us</h2>
      <p className="mb-4">
        If you have questions or concerns about this Privacy Policy or our privacy practices, please contact us:
      </p>
      <div className="bg-gray-100 rounded-lg p-6 mb-6">
        <p className="font-semibold mb-2">Direct Title Loans</p>
        <p>Privacy Department</p>
        <p>1234 Main Street, Suite 100</p>
        <p>Los Angeles, CA 90001</p>
        <p className="mt-2">
          Email:{' '}
          <a href="mailto:privacy@directtitleloans.com" className="text-primary hover:text-primary-dark underline">
            privacy@directtitleloans.com
          </a>
        </p>
        <p>
          Phone:{' '}
          <a href="tel:+18005551234" className="text-primary hover:text-primary-dark underline">
            (800) 555-1234
          </a>
        </p>
      </div>
    </LegalPageLayout>
  );
}

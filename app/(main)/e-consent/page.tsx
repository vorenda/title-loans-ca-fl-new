import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'E-Consent Agreement | Direct Title Loans',
  description: 'Electronic consent agreement for receiving documents and communications electronically from Direct Title Loans.',
};

export default function EConsentPage() {
  return (
    <LegalPageLayout title="Electronic Consent Agreement (E-Consent)" lastUpdated="January 1, 2025">
      <p className="lead text-xl text-gray-700 mb-6">
        This Electronic Consent Agreement explains your rights and responsibilities when you choose to receive documents
        and communications from Direct Title Loans electronically.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Scope of Consent</h2>
      <p className="mb-4">
        By providing your electronic consent, you agree to receive the following documents and communications electronically:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>Loan agreements and disclosures</li>
        <li>Truth in Lending Act (TILA) disclosures</li>
        <li>Privacy policies and notices</li>
        <li>Payment schedules and billing statements</li>
        <li>Account notifications and updates</li>
        <li>Marketing materials (if you opt in)</li>
      </ul>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Hardware and Software Requirements</h2>
      <p className="mb-4">To access electronic documents, you must have:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>A device with internet access (computer, tablet, or smartphone)</li>
        <li>A current web browser (Chrome, Firefox, Safari, or Edge)</li>
        <li>Adobe Acrobat Reader or similar PDF viewer</li>
        <li>A valid email address</li>
        <li>Sufficient storage space to save documents</li>
      </ul>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. How to Withdraw Consent</h2>
      <p className="mb-4">
        You may withdraw your consent to receive electronic communications at any time by contacting us at{' '}
        <a href="mailto:support@directtitleloans.com" className="text-primary hover:text-primary-dark underline">
          support@directtitleloans.com
        </a>{' '}
        or calling <a href="tel:+18005551234" className="text-primary hover:text-primary-dark underline">(800) 555-1234</a>.
        If you withdraw consent, we will provide documents in paper form, which may delay processing and incur additional fees.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Requesting Paper Copies</h2>
      <p className="mb-4">
        You may request paper copies of electronic documents free of charge by contacting us. We will mail paper copies
        to the address on file within 5 business days of your request.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Updating Your Contact Information</h2>
      <p className="mb-4">
        You must keep your email address and contact information current. Notify us immediately of any changes to ensure
        you receive important communications. You can update your information by logging into your account or contacting
        customer service.
      </p>
    </LegalPageLayout>
  );
}

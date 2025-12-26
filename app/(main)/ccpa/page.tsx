import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';
import PrivacyRequestForm from './PrivacyRequestForm';

export const metadata: Metadata = {
  title: 'CCPA Privacy Rights | California Residents | Direct Title Loans',
  description: 'California Consumer Privacy Act (CCPA) rights and how to submit privacy requests.',
};

export default function CCPAPage() {
  return (
    <LegalPageLayout title="California Consumer Privacy Act (CCPA) Rights" lastUpdated="January 1, 2025">
      <p className="lead text-xl text-gray-700 mb-6">
        If you are a California or Virginia resident, you have specific privacy rights under state law.
        This page explains those rights and how to exercise them.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Your Privacy Rights</h2>

      <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1. Right to Know</h3>
      <p className="mb-4">
        You have the right to request that we disclose what personal information we collect, use, disclose, and sell
        about you. This includes the categories and specific pieces of personal information we have collected.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2. Right to Delete</h3>
      <p className="mb-4">
        You have the right to request that we delete personal information we have collected from you, subject to
        certain exceptions (e.g., legal requirements, fraud prevention, completing transactions).
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3. Right to Opt-Out of Sale</h3>
      <p className="mb-4">
        <strong>We do not sell your personal information.</strong> If this changes in the future, we will update
        this notice and provide a mechanism for you to opt out of such sales.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">4. Right to Non-Discrimination</h3>
      <p className="mb-4">
        You have the right to not be discriminated against for exercising any of your CCPA or VCDPA rights. We will
        not deny you services, charge different prices, or provide a different level of service for exercising your rights.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">5. Right to Correct</h3>
      <p className="mb-4">
        You have the right to request correction of inaccurate personal information we maintain about you.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Categories of Personal Information We Collect</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Identifiers:</strong> Name, address, email, phone number, SSN, driver's license number</li>
        <li><strong>Financial Information:</strong> Bank account details, income, employment information</li>
        <li><strong>Vehicle Information:</strong> VIN, make, model, title information, photos</li>
        <li><strong>Internet Activity:</strong> Browsing history, search history, interaction with our website</li>
        <li><strong>Geolocation Data:</strong> Physical location from your device</li>
      </ul>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How to Submit a Privacy Request</h2>
      <p className="mb-6">
        Complete the form below to submit a privacy request. We will verify your identity before processing your request.
        You may also submit requests by calling us at{' '}
        <a href="tel:+18005551234" className="text-primary hover:text-primary-dark underline">(800) 555-1234</a> or
        emailing{' '}
        <a href="mailto:privacy@directtitleloans.com" className="text-primary hover:text-primary-dark underline">
          privacy@directtitleloans.com
        </a>.
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 my-8">
        <PrivacyRequestForm />
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Response Timeline</h2>
      <p className="mb-4">
        We will respond to your verified request within 45 days of receipt. If we need more time (up to 90 days total),
        we will notify you of the reason and extension period.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Authorized Agent</h2>
      <p className="mb-4">
        You may designate an authorized agent to submit requests on your behalf. The agent must provide proof of
        authorization, and we may require you to verify your identity directly with us.
      </p>
    </LegalPageLayout>
  );
}

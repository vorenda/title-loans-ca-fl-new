'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FormConsent() {
  const [consented, setConsented] = useState(false);

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Electronic Consent</h3>
      <p className="text-sm text-gray-700 mb-4">
        By submitting this form, you consent to receive communications electronically and agree to our{' '}
        <Link href="/privacy-policy" className="text-primary hover:text-primary-dark underline">
          Privacy Policy
        </Link>
        ,{' '}
        <Link href="/terms-and-conditions" className="text-primary hover:text-primary-dark underline">
          Terms & Conditions
        </Link>
        , and{' '}
        <Link href="/e-consent" className="text-primary hover:text-primary-dark underline">
          E-Consent Agreement
        </Link>
        .
      </p>
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={consented}
          onChange={(e) => setConsented(e.target.checked)}
          className="mt-1 w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
          required
        />
        <span className="text-sm text-gray-700">
          I acknowledge that I have read and agree to the Privacy Policy, Terms & Conditions, and E-Consent Agreement.
          I consent to receive electronic communications from Direct Title Loans.
        </span>
      </label>
    </div>
  );
}

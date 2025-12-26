'use client';

import { useState, FormEvent } from 'react';

export default function PrivacyRequestForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/privacy-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setError('Failed to submit request. Please try again or contact us directly.');
      }
    } catch (err) {
      setError('Network error. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <svg className="w-16 h-16 text-green-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Request Submitted Successfully</h3>
        <p className="text-gray-600">
          We have received your privacy request and will respond within 45 days. A confirmation email has been sent to your address.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Privacy Request Form</h3>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      )}

      {/* Resident Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          I am a resident of: <span className="text-red-600">*</span>
        </label>
        <div className="space-y-2">
          <label className="flex items-center">
            <input type="radio" name="residentType" value="california" required className="mr-2" />
            <span>California</span>
          </label>
          <label className="flex items-center">
            <input type="radio" name="residentType" value="virginia" required className="mr-2" />
            <span>Virginia</span>
          </label>
          <label className="flex items-center">
            <input type="radio" name="residentType" value="other" required className="mr-2" />
            <span>Other State</span>
          </label>
        </div>
      </div>

      {/* Request Types */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          I am requesting: <span className="text-red-600">*</span>
        </label>
        <div className="space-y-2">
          <label className="flex items-start">
            <input type="checkbox" name="requestKnow" className="mr-2 mt-1" />
            <span>The right to know what personal information is collected, used, shared, or sold</span>
          </label>
          <label className="flex items-start">
            <input type="checkbox" name="requestDelete" className="mr-2 mt-1" />
            <span>The right to delete personal information</span>
          </label>
          <label className="flex items-start">
            <input type="checkbox" name="requestCorrect" className="mr-2 mt-1" />
            <span>The right to correct inaccurate personal information</span>
          </label>
          <label className="flex items-start">
            <input type="checkbox" name="requestOptOut" className="mr-2 mt-1" />
            <span>The right to opt out of the sale of personal information</span>
          </label>
          <label className="flex items-start">
            <input type="checkbox" name="requestOptOutTargeted" className="mr-2 mt-1" />
            <span>The right to opt out of targeted advertising (VA residents)</span>
          </label>
          <label className="flex items-start">
            <input type="checkbox" name="requestDataPortability" className="mr-2 mt-1" />
            <span>The right to data portability (obtain a copy in portable format)</span>
          </label>
        </div>
      </div>

      {/* Personal Information */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address <span className="text-red-600">*</span>
        </label>
        <input
          type="email"
          name="email"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number <span className="text-red-600">*</span>
        </label>
        <input
          type="tel"
          name="phone"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Additional Details (Optional)
        </label>
        <textarea
          name="details"
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Provide any additional information to help us process your request..."
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full btn btn-primary btn-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? 'Submitting...' : 'Submit Privacy Request'}
      </button>

      <p className="text-xs text-gray-500 text-center">
        We will verify your identity before processing your request. You may be contacted for additional verification.
      </p>
    </form>
  );
}

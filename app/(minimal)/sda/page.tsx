import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dealer Application | Direct Title Loans',
  description: 'Submit a dealer application for Direct Title Loans',
  robots: 'noindex, nofollow',
};

export default function SDAPage() {
  return (
    <div className="py-12">
      <div className="container max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Dealer Application
          </h1>
          <p className="text-lg text-gray-600">
            Complete the form below to submit your dealer application
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8">
          {/* Placeholder for LMS iframe or form */}
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">LMS Form Placeholder</h3>
            <p className="text-gray-600 mb-6">
              In production, this area would contain an embedded LMS (Lead Management System) form
              from your provider (e.g., Salesforce, Velocify, LeadsPedia).
            </p>
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-left max-w-2xl mx-auto">
              <p className="text-sm text-gray-700 mb-4">
                <strong>Integration Notes:</strong>
              </p>
              <ul className="text-sm text-gray-600 space-y-2 list-disc pl-5">
                <li>Replace this placeholder with your LMS iframe embed code</li>
                <li>Ensure the iframe is responsive and HTTPS secure</li>
                <li>Add appropriate CORS headers if using API integration</li>
                <li>Include tracking pixels for conversion monitoring</li>
                <li>Test form submissions in staging before deploying to production</li>
              </ul>
            </div>
          </div>

          {/* Alternative: Simple Form */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Or Use Our Simple Form:</h3>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dealership Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>

              <button type="submit" className="w-full btn btn-primary btn-lg">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

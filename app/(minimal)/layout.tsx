import Link from 'next/link';

export default function MinimalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Minimal Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2L2 7v10c0 5.5 3.8 10.3 9 11.6 5.2-1.3 9-6.1 9-11.6V7l-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">Direct Title Loans</span>
          </Link>
        </div>
      </header>

      <main>{children}</main>

      {/* Minimal Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container py-8 text-center text-sm text-gray-600">
          <p className="mb-2">
            <Link href="/privacy-policy" className="text-primary hover:text-primary-dark mx-2">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="text-primary hover:text-primary-dark mx-2">Terms & Conditions</Link>
            <Link href="/e-consent" className="text-primary hover:text-primary-dark mx-2">E-Consent</Link>
          </p>
          <p>&copy; {new Date().getFullYear()} Direct Title Loans. All rights reserved.</p>
          <p className="mt-4 text-xs text-gray-500 max-w-3xl mx-auto">
            Licensed by the California DFPI and Florida OFR. High interest rates apply.
            Failure to repay may result in vehicle repossession. Not available in all states.
          </p>
        </div>
      </footer>
    </div>
  );
}

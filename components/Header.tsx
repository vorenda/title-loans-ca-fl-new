import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2L2 7v10c0 5.5 3.8 10.3 9 11.6 5.2-1.3 9-6.1 9-11.6V7l-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">Direct Title Loans</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-gray-600 hover:text-primary font-medium transition-colors">
              Services
            </Link>
            <Link href="/locations" className="text-gray-600 hover:text-primary font-medium transition-colors">
              Locations
            </Link>
            <Link href="/#how-it-works" className="text-gray-600 hover:text-primary font-medium transition-colors">
              How It Works
            </Link>
            <Link href="/#faq" className="text-gray-600 hover:text-primary font-medium transition-colors">
              FAQ
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <a href="tel:+18005551234" className="hidden md:inline-flex text-primary font-semibold">
              (800) 555-1234
            </a>
            <Link href="/apply" className="btn btn-primary">
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

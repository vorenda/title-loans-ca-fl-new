import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Direct Title Loans</h3>
            <p className="text-sm mb-4">
              Licensed lender providing fast title loans in California and Florida. 15+ years of trusted service.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Licensed & Regulated
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/car-title-loans" className="hover:text-white transition-colors">Car Title Loans</Link></li>
              <li><Link href="/services/motorcycle-title-loans" className="hover:text-white transition-colors">Motorcycle Title Loans</Link></li>
              <li><Link href="/services/rv-title-loans" className="hover:text-white transition-colors">RV Title Loans</Link></li>
              <li><Link href="/services/truck-title-loans" className="hover:text-white transition-colors">Truck Title Loans</Link></li>
              <li><Link href="/services/bad-credit-title-loans" className="hover:text-white transition-colors">Bad Credit Title Loans</Link></li>
              <li><Link href="/services/same-day-title-loans" className="hover:text-white transition-colors">Same Day Title Loans</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-white font-semibold mb-4">Locations</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/locations/california" className="hover:text-white transition-colors">California</Link></li>
              <li><Link href="/locations/california/los-angeles" className="hover:text-white transition-colors">Los Angeles, CA</Link></li>
              <li><Link href="/locations/california/san-diego" className="hover:text-white transition-colors">San Diego, CA</Link></li>
              <li><Link href="/locations/florida" className="hover:text-white transition-colors">Florida</Link></li>
              <li><Link href="/locations/florida/miami" className="hover:text-white transition-colors">Miami, FL</Link></li>
              <li><Link href="/locations/florida/tampa" className="hover:text-white transition-colors">Tampa, FL</Link></li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal & Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/e-consent" className="hover:text-white transition-colors">E-Consent</Link></li>
              <li><Link href="/ccpa" className="hover:text-white transition-colors">CCPA Privacy Rights</Link></li>
            </ul>
            <div className="mt-4">
              <a href="tel:+18005551234" className="text-accent hover:text-accent-light font-semibold">
                (800) 555-1234
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p className="mb-4">
            &copy; {currentYear} Direct Title Loans. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 max-w-4xl mx-auto">
            <strong>Important Disclosures:</strong> Title loans are intended for short-term financial needs and should not be considered a long-term financial solution.
            Loan approval subject to meeting lender's credit criteria. Actual loan terms may vary.
            High interest rates apply. Failure to make required payments may result in repossession of your vehicle.
            Not available in all states. Licensed by the California DFPI and Florida OFR.
          </p>
        </div>
      </div>
    </footer>
  );
}

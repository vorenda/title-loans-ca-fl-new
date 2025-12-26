import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Title Loan Locations | CA & FL | Direct Title Loans',
  description: 'Find Direct Title Loans locations in California and Florida. Licensed lenders serving Los Angeles, San Diego, Miami, Tampa and more.',
};

export default function LocationsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Our Locations
            </h1>
            <p className="text-xl opacity-90">
              Licensed title loan lender serving California and Florida
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link href="/locations/california" className="card hover:shadow-lg transition-shadow">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">California</h2>
              <p className="text-gray-600 mb-6">
                Licensed by the California Department of Financial Protection and Innovation (DFPI).
                30% APR cap protects borrowers.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Cities We Serve:</h3>
              <div className="space-y-2">
                <Link href="/locations/california/los-angeles" className="block text-primary hover:text-primary-dark font-medium">
                  → Los Angeles
                </Link>
                <Link href="/locations/california/san-diego" className="block text-primary hover:text-primary-dark font-medium">
                  → San Diego
                </Link>
              </div>
            </Link>

            <Link href="/locations/florida" className="card hover:shadow-lg transition-shadow">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Florida</h2>
              <p className="text-gray-600 mb-6">
                Licensed by the Florida Office of Financial Regulation (OFR).
                Strong consumer protections under Florida Title Loan Act.
              </p>
              <h3 className="font-semibold text-gray-900 mb-3">Cities We Serve:</h3>
              <div className="space-y-2">
                <Link href="/locations/florida/miami" className="block text-primary hover:text-primary-dark font-medium">
                  → Miami
                </Link>
                <Link href="/locations/florida/tampa" className="block text-primary hover:text-primary-dark font-medium">
                  → Tampa
                </Link>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

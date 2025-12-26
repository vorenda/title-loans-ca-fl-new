import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';

const locations = require('@/locations.json');
const stateCompliance: any = {
  california: require('@/state-compliance/CA.json'),
  florida: require('@/state-compliance/FL.json'),
};

interface PageProps {
  params: Promise<{ state: string }>;
}

export async function generateStaticParams() {
  return locations.states.map((state: any) => ({
    state: state.name.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const state = locations.states.find(
    (s: any) => s.name.toLowerCase() === resolvedParams.state
  );

  if (!state) {
    return { title: 'State Not Found' };
  }

  return {
    title: `Title Loans in ${state.name} | Licensed Lender | Direct Title Loans`,
    description: `Get title loans in ${state.name}. Licensed lender with same-day funding. Serving ${state.cities.map((c: any) => c.name).join(', ')}. Apply online or call now.`,
  };
}

export default async function StatePage({ params }: PageProps) {
  const resolvedParams = await params;
  const state = locations.states.find(
    (s: any) => s.name.toLowerCase() === resolvedParams.state
  );

  if (!state) {
    notFound();
  }

  const compliance = stateCompliance[resolvedParams.state];

  const breadcrumbs = [
    { label: 'Home', url: '/' },
    { label: 'Locations', url: '/locations' },
    { label: state.name, url: `/locations/${resolvedParams.state}` },
  ];

  return (
    <>
      <div className="bg-gray-50 py-4">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Title Loans in {state.name}
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Licensed lender serving {state.cities.length} cities across {state.name}.
              Get $2,500-$50,000 with same-day funding.
            </p>
            <Link href="/apply" className="btn btn-accent btn-lg">
              Apply Now
            </Link>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Cities We Serve in {state.name}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {state.cities.map((city: any) => (
              <Link
                key={city.slug}
                href={`/locations/${resolvedParams.state}/${city.slug}`}
                className="card hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">{city.name}</h3>
                <p className="text-gray-600 mb-3">{city.countyName}</p>
                <p className="text-sm text-gray-500">Population: {city.population.toLocaleString()}</p>
                <div className="mt-4 text-primary flex items-center">
                  View Location Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* State Compliance */}
      {compliance && (
        <section className="py-16 bg-gray-50">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {state.name} Title Loan Regulations
            </h2>
            <div className="card">
              <p className="text-gray-600 mb-6">
                Direct Title Loans is licensed by the {compliance.licensing.regulatoryBody}.
                We operate in full compliance with {state.name} state regulations.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Maximum APR</h3>
                  <p className="text-gray-600">{compliance.regulations.maxAPR}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Loan Range</h3>
                  <p className="text-gray-600">
                    {compliance.regulations.minLoanAmount} - {compliance.regulations.maxLoanAmount}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Regulatory Body</h3>
                  <a
                    href={compliance.licensing.regulatoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary-dark"
                  >
                    {compliance.licensing.regulatoryBody}
                  </a>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Contact</h3>
                  <p className="text-gray-600">{compliance.licensing.contactPhone}</p>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-primary p-4">
                <p className="text-sm text-gray-700">
                  <strong>Consumer Protection:</strong> {state.name} law requires prepayment rights,
                  clear disclosure of all fees, and limits on interest rates. Always verify lender
                  licensing before proceeding.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-accent to-accent-dark text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Cash in {state.name}?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Apply now for same-day funding. Licensed {state.name} lender.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply" className="btn btn-primary btn-lg bg-white text-primary hover:bg-gray-100">
              Apply Online Now
            </Link>
            <a href="tel:+18005551234" className="btn btn-outline btn-lg border-white text-white hover:bg-white hover:text-accent">
              Call (800) 555-1234
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

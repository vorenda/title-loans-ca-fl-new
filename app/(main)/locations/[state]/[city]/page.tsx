import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import fs from 'fs';
import path from 'path';

const locations = require('@/locations.json');

interface PageProps {
  params: Promise<{ state: string; city: string }>;
}

export async function generateStaticParams() {
  const params: any[] = [];
  locations.states.forEach((state: any) => {
    state.cities.forEach((city: any) => {
      params.push({
        state: state.name.toLowerCase(),
        city: city.slug,
      });
    });
  });
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const cityPagePath = path.join(process.cwd(), `city-pages/${resolvedParams.city}-${resolvedParams.state.slice(0, 2)}.json`);

  if (!fs.existsSync(cityPagePath)) {
    return { title: 'City Not Found' };
  }

  const cityData = JSON.parse(fs.readFileSync(cityPagePath, 'utf-8'));

  return {
    title: cityData.seo.title,
    description: cityData.seo.metaDescription,
    keywords: cityData.seo.keywords,
  };
}

export default async function CityPage({ params }: PageProps) {
  const resolvedParams = await params;
  const cityPagePath = path.join(process.cwd(), `city-pages/${resolvedParams.city}-${resolvedParams.state.slice(0, 2)}.json`);

  if (!fs.existsSync(cityPagePath)) {
    notFound();
  }

  const city = JSON.parse(fs.readFileSync(cityPagePath, 'utf-8'));

  const breadcrumbs = [
    { label: 'Home', url: '/' },
    { label: 'Locations', url: '/locations' },
    { label: city.state, url: `/locations/${resolvedParams.state}` },
    { label: city.city, url: `/locations/${resolvedParams.state}/${resolvedParams.city}` },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": city.faq.map((item: any) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(city.schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="bg-gray-50 py-4">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 mb-6">
              {city.hero.trustBadges.map((badge: string, idx: number) => (
                <div key={idx} className="trust-badge bg-white/10 border-white/20 text-sm">
                  {badge}
                </div>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              {city.hero.h1}
            </h1>
            <p className="text-xl mb-8 opacity-90">
              {city.hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={city.hero.ctaUrl} className="btn btn-accent btn-lg">
                {city.hero.ctaText}
              </Link>
              <a href={city.hero.secondaryCta.url} className="btn btn-outline btn-lg border-white text-white hover:bg-white hover:text-primary">
                {city.hero.secondaryCta.text}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NAP Card Section */}
      <section className="py-12 bg-white">
        <div className="container max-w-4xl">
          <div className="card bg-gray-50">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Visit Us in {city.city}</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">{city.nap.name}</p>
                      <p className="text-gray-600">{city.nap.formattedAddress}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href={`tel:${city.nap.formattedPhone}`} className="text-primary font-semibold text-lg hover:text-primary-dark">
                      {city.nap.phone}
                    </a>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-2">Hours of Operation</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><span className="font-medium">Mon-Fri:</span> {city.localProof.hours.monday}</p>
                      <p><span className="font-medium">Sat:</span> {city.localProof.hours.saturday}</p>
                      <p><span className="font-medium">Sun:</span> {city.localProof.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Directions</h3>
                <p className="text-gray-600 mb-4">{city.localProof.directions}</p>
                <div className="bg-gray-200 rounded-lg overflow-hidden" style={{ height: '250px' }}>
                  <iframe
                    src={city.localProof.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
            {city.productLinks.headline}
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-3xl mx-auto">
            {city.productLinks.intro}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {city.productLinks.services.map((service: any) => (
              <Link key={service.slug} href={service.url} className="card hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-3">{service.description}</p>
                <p className="text-sm font-semibold text-primary mb-4">{service.loanRange}</p>
                <div className="text-accent flex items-center">
                  Learn More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* State Compliance Section */}
      <section className="py-16 bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            {city.stateCompliance.headline}
          </h2>
          <div className="card bg-blue-50 border-l-4 border-primary">
            <p className="text-gray-700 mb-4">{city.stateCompliance.content}</p>

            <h3 className="font-semibold text-gray-900 mb-3">Key Protections:</h3>
            <ul className="space-y-2 mb-6">
              {city.stateCompliance.keyPoints.map((point: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-blue-200">
              <p className="text-sm text-gray-600 mb-2">
                <strong>Regulatory Body:</strong>{' '}
                <a
                  href={city.stateCompliance.regulatoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-dark"
                >
                  {city.stateCompliance.regulatoryBody}
                </a>
              </p>
              <p className="text-sm text-gray-600">
                <strong>License:</strong> {city.stateCompliance.licenseType} #{city.stateCompliance.licenseNumber}
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-blue-200">
              <p className="text-xs text-gray-500">{city.stateCompliance.disclaimer}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-gray-50">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
            {city.localReviews.headline}
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Average Rating: {city.localReviews.averageRating} / 5 ({city.localReviews.totalReviews} reviews)
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {city.localReviews.reviews.map((review: any, idx: number) => (
              <div key={idx} className="card">
                <div className="flex items-center mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">{review.text}</p>
                <p className="font-semibold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {city.faq.map((item: any, idx: number) => (
              <div key={idx} className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Locations */}
      {city.nearbyLocations && city.nearbyLocations.cities.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              {city.nearbyLocations.headline}
            </h2>
            <p className="text-gray-600 text-center mb-8">{city.nearbyLocations.intro}</p>
            <div className="grid md:grid-cols-2 gap-4">
              {city.nearbyLocations.cities.map((nearby: any) => (
                <Link key={nearby.slug} href={nearby.url} className="card hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{nearby.name}</h3>
                      <p className="text-sm text-gray-600">{nearby.distanceMiles} miles away</p>
                    </div>
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-accent to-accent-dark text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{city.ctaSection.headline}</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">{city.ctaSection.subheadline}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={city.ctaSection.primaryCta.url} className="btn btn-primary btn-lg bg-white text-primary hover:bg-gray-100">
              {city.ctaSection.primaryCta.text}
            </Link>
            <a href={city.ctaSection.secondaryCta.url} className="btn btn-outline btn-lg border-white text-white hover:bg-white hover:text-accent">
              {city.ctaSection.secondaryCta.text}
            </a>
          </div>
          <p className="mt-6 text-sm opacity-75">{city.ctaSection.address}</p>
        </div>
      </section>
    </>
  );
}

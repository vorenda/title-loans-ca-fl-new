import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Direct Title Loans | Fast Cash Using Your Vehicle Title | CA & FL',
  description: 'Get title loans in California and Florida. Fast approval, same-day funding, keep driving your car. Bad credit OK. Licensed lender with 15+ years experience.',
  keywords: ['title loans', 'car title loans', 'fast cash', 'bad credit loans', 'California', 'Florida'],
};

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much can I borrow with a title loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Loan amounts typically range from $2,500 to $50,000 for cars, depending on your vehicle's value. We offer 25-50% of your car's current market value."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need good credit for a title loan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Title loans are based on your vehicle's value and your ability to repay, not your credit score. Many customers with bad credit or no credit get approved."
        }
      },
      {
        "@type": "Question",
        "name": "How fast can I get my money?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most customers receive their funds the same day they apply, especially if they complete the process before 2 PM on a business day."
        }
      },
      {
        "@type": "Question",
        "name": "Do I get to keep my car?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! You keep driving your vehicle throughout the loan term. We only hold the title as collateral until the loan is fully repaid."
        }
      },
      {
        "@type": "Question",
        "name": "Can I pay off my loan early?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! We encourage early payoff and do not charge prepayment penalties in California or Florida. Paying off early can save you money on interest."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <div className="trust-badge bg-white/10 border-white/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Licensed CA & FL Lender
              </div>
              <div className="trust-badge bg-white/10 border-white/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Same Day Funding
              </div>
              <div className="trust-badge bg-white/10 border-white/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                15+ Years Experience
              </div>
            </div>

            {/* H1 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
              Get Fast Cash Using Your Vehicle Title
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Borrow $2,500-$50,000 with your car, truck, motorcycle or RV. Keep driving while you repay. Bad credit accepted.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="btn btn-accent btn-lg">
                Apply Now - Get Cash Today
              </Link>
              <a href="tel:+18005551234" className="btn btn-outline btn-lg border-white text-white hover:bg-white hover:text-primary">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call (800) 555-1234
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Title Loan Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you drive a car, truck, motorcycle, or RV, we have flexible lending solutions to help you access the cash you need.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Car Title Loans', slug: 'car-title-loans', desc: 'Use your car as collateral for fast cash', range: '$2,500 - $50,000' },
              { name: 'Motorcycle Title Loans', slug: 'motorcycle-title-loans', desc: 'Get cash using your motorcycle title', range: '$2,500 - $10,000' },
              { name: 'RV Title Loans', slug: 'rv-title-loans', desc: 'Unlock equity in your RV or motorhome', range: '$2,500 - $75,000' },
              { name: 'Truck Title Loans', slug: 'truck-title-loans', desc: 'Commercial and personal truck owners', range: '$2,500 - $50,000' },
              { name: 'Bad Credit Title Loans', slug: 'bad-credit-title-loans', desc: 'No credit check needed', range: '$2,500 - $25,000' },
              { name: 'Same Day Title Loans', slug: 'same-day-title-loans', desc: 'Get funded the same business day', range: '$2,500 - $25,000' },
              { name: 'Online Title Loans', slug: 'online-title-loans', desc: '100% online application available', range: '$2,500 - $50,000' },
              { name: 'Title Loan Refinancing', slug: 'title-loan-refinancing', desc: 'Lower your rate and payment', range: 'Based on balance' },
            ].map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="card hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-3">{service.desc}</p>
                <p className="text-sm font-semibold text-primary">{service.range}</p>
                <div className="mt-4 text-accent flex items-center">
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

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get the cash you need in 3 simple steps. Most customers complete the entire process in under an hour.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Apply Online or Call</h3>
              <p className="text-gray-600">
                Complete our simple 5-minute application online or call our team. Provide basic information about yourself and your vehicle. Get an instant preliminary decision.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Submit Documents</h3>
              <p className="text-gray-600">
                Provide your vehicle title, ID, proof of income, and proof of residence. Most documents can be submitted online or via mobile. We'll verify your vehicle's value.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Get Your Cash</h3>
              <p className="text-gray-600">
                Review and sign your loan agreement. Receive your funds via direct deposit, check, or cash. Same-day funding available for applications completed before 2 PM.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/apply" className="btn btn-primary btn-lg">
              Start Your Application Now
            </Link>
          </div>
        </div>
      </section>

      {/* LOCATIONS SECTION */}
      <section id="locations" className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Where We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Licensed lender in California and Florida. Find a location near you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* California */}
            <Link href="/locations/california" className="card hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">California</h3>
              <p className="text-gray-600 mb-4">Licensed by the California DFPI. 30% APR cap protects borrowers.</p>
              <div className="space-y-2">
                <Link href="/locations/california/los-angeles" className="block text-primary hover:text-primary-dark font-medium">
                  → Los Angeles
                </Link>
                <Link href="/locations/california/san-diego" className="block text-primary hover:text-primary-dark font-medium">
                  → San Diego
                </Link>
              </div>
            </Link>

            {/* Florida */}
            <Link href="/locations/florida" className="card hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Florida</h3>
              <p className="text-gray-600 mb-4">Licensed by the Florida OFR. Strong consumer protections.</p>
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

      {/* WHY CHOOSE US SECTION */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Direct Title Loans?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              With over 15 years of experience, we've helped 250,000+ customers access the cash they need.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast Approval</h3>
              <p className="text-gray-600">Get approved in minutes, not days. Same-day funding available.</p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Keep Your Car</h3>
              <p className="text-gray-600">Drive your vehicle throughout the loan term. We only hold the title.</p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Licensed & Regulated</h3>
              <p className="text-gray-600">Fully licensed by California DFPI and Florida OFR.</p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Bad Credit OK</h3>
              <p className="text-gray-600">Approval based on vehicle value, not credit score.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See why over 250,000 customers trust Direct Title Loans for their emergency cash needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="card">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">
                "I needed cash for an emergency medical bill and Direct Title Loans came through. The process was quick, the team was professional, and I kept driving my car. Highly recommend!"
              </p>
              <p className="font-semibold text-gray-900">Sarah M.</p>
              <p className="text-sm text-gray-500">Los Angeles, CA</p>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">
                "Bad credit kept me from getting approved elsewhere. Direct Title Loans focused on my vehicle's value instead. Got approved same day and had cash within hours."
              </p>
              <p className="font-semibold text-gray-900">James R.</p>
              <p className="text-sm text-gray-500">Miami, FL</p>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">
                "The online application was so easy. I submitted everything from my phone and had the money in my account that afternoon. Customer service was excellent throughout."
              </p>
              <p className="font-semibold text-gray-900">Maria G.</p>
              <p className="text-sm text-gray-500">San Diego, CA</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 bg-white">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about our title loan services.
            </p>
          </div>

          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">How much can I borrow with a title loan?</h3>
              <p className="text-gray-600">
                Loan amounts typically range from $2,500 to $50,000 for cars, depending on your vehicle's value. We offer 25-50% of your car's current market value. Motorcycles range from $2,500-$10,000, RVs from $2,500-$75,000.
              </p>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Do I need good credit for a title loan?</h3>
              <p className="text-gray-600">
                No. Title loans are based on your vehicle's value and your ability to repay, not your credit score. Many customers with bad credit or no credit get approved. We focus on your vehicle's equity and your income.
              </p>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">How fast can I get my money?</h3>
              <p className="text-gray-600">
                Most customers receive their funds the same day they apply, especially if they complete the process before 2 PM on a business day. Our streamlined application and approval process is designed for speed.
              </p>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Do I get to keep my car?</h3>
              <p className="text-gray-600">
                Yes! You keep driving your vehicle throughout the loan term. We only hold the title as collateral until the loan is fully repaid. Unlike pawn shops, you maintain full possession and use of your vehicle.
              </p>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Can I pay off my loan early?</h3>
              <p className="text-gray-600">
                Yes! We encourage early payoff and do not charge prepayment penalties in California or Florida. Paying off early can save you money on interest. Contact us anytime to get your payoff amount.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-20 bg-gradient-to-br from-accent to-accent-dark text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Apply now and get an instant decision. Same-day funding available for qualified applicants.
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

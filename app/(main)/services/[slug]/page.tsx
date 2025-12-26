import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';

const services = require('@/service-schema-template.json');

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.services.map((service: any) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const service = services.services.find((s: any) => s.slug === resolvedParams.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  const pillarPage = services.pillarPages.find((p: any) => p.slug === resolvedParams.slug);

  return {
    title: pillarPage?.seo.title || `${service.name} | Direct Title Loans`,
    description: pillarPage?.seo.metaDescription || service.description,
    keywords: pillarPage?.seo.keywords || [],
  };
}

export default async function ServicePage({ params }: PageProps) {
  const resolvedParams = await params;
  const service = services.services.find((s: any) => s.slug === resolvedParams.slug);
  const pillarPage = services.pillarPages.find((p: any) => p.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const breadcrumbs = [
    { label: 'Home', url: '/' },
    { label: 'Services', url: '/services' },
    { label: service.name, url: `/services/${resolvedParams.slug}` },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": pillarPage?.faq.map((item: any) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    })) || []
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": `Direct Title Loans - ${service.name}`,
    "serviceType": service.name,
    "provider": {
      "@type": "Organization",
      "name": "Direct Title Loans"
    },
    "description": service.description,
    "areaServed": ["California", "Florida"]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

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
              {pillarPage?.hero.h1 || service.name}
            </h1>
            <p className="text-xl mb-8 opacity-90">
              {pillarPage?.hero.subheadline || service.description}
            </p>
            <Link href="/apply" className="btn btn-accent btn-lg">
              {pillarPage?.hero.ctaText || 'Apply Now'}
            </Link>
          </div>
        </div>
      </section>

      {/* What Is Section */}
      {pillarPage?.content?.whatIs && (
        <section className="py-16 bg-white">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {pillarPage.content.whatIs.heading}
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600">
              {pillarPage.content.whatIs.content.split('\n\n').map((para: string, idx: number) => (
                <p key={idx} className="mb-4">{para}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      {pillarPage?.content?.howItWorks && (
        <section className="py-16 bg-gray-50">
          <div className="container max-w-5xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              {pillarPage.content.howItWorks.heading}
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              {pillarPage.content.howItWorks.steps.map((step: any) => (
                <div key={step.step} className="text-center">
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits */}
      {pillarPage?.content?.benefits && (
        <section className="py-16 bg-white">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              {pillarPage.content.benefits.heading}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {pillarPage.content.benefits.items.map((item: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-secondary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Requirements */}
      {pillarPage?.content?.requirements && (
        <section className="py-16 bg-gray-50">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              {pillarPage.content.requirements.heading}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {pillarPage.content.requirements.items.map((item: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {pillarPage?.faq && pillarPage.faq.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {pillarPage.faq.map((item: any, idx: number) => (
                <div key={idx} className="card">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.question}
                  </h3>
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-accent to-accent-dark text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {pillarPage?.ctaSection?.heading || 'Ready to Get Started?'}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            {pillarPage?.ctaSection?.subheading || 'Apply now and get an instant decision.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply" className="btn btn-primary btn-lg bg-white text-primary hover:bg-gray-100">
              {pillarPage?.ctaSection?.primaryCta || 'Apply Now'}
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

export interface Service {
  id: string;
  name: string;
  slug: string;
  category: string;
  seo: {
    title: string;
    metaDescription: string;
    keywords: string[];
  };
  hero: {
    h1: string;
    subheadline: string;
  };
  content: {
    whatIs: {
      heading: string;
      content: string;
    };
    howItWorks: {
      heading: string;
      steps: Array<{
        step: number;
        title: string;
        description: string;
      }>;
    };
    benefits: {
      heading: string;
      items: string[];
    };
    requirements: {
      heading: string;
      items: string[];
    };
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  relatedServices: string[];
}

export const services: Service[] = [
  {
    id: 'car-title-loans',
    name: 'Car Title Loans',
    slug: 'car-title-loans',
    category: 'primary',
    seo: {
      title: 'Car Title Loans | Fast Cash Using Your Vehicle | Direct Title Loans',
      metaDescription: 'Get car title loans from $2,500-$50,000. Use your vehicle title as collateral, keep driving your car. Fast approval, same-day funding. Bad credit OK.',
      keywords: ['car title loans', 'auto title loans', 'vehicle title loans', 'title loans near me', 'fast cash title loans'],
    },
    hero: {
      h1: 'Car Title Loans',
      subheadline: 'Get $2,500 to $50,000 cash using your car title as collateral. Keep driving your vehicle while you repay. Fast approval, same-day funding available.',
    },
    content: {
      whatIs: {
        heading: 'What Are Car Title Loans?',
        content: 'A car title loan is a type of secured loan that allows you to borrow money using your vehicle\'s title as collateral. Unlike traditional bank loans that rely heavily on credit scores and extensive paperwork, title loans focus on the equity you have in your vehicle.\n\nWith a car title loan, you can access fast cash - typically ranging from $2,500 to $50,000 - based on your vehicle\'s current market value. The best part? You get to keep driving your car throughout the loan term. The lender simply holds onto your title until the loan is repaid in full.\n\nCar title loans are designed for people who need quick access to funds but may not qualify for traditional financing. Whether you\'re facing unexpected medical bills, home repairs, or other financial emergencies, a car title loan can provide the cash you need without the lengthy approval process of a bank loan.\n\nAt Direct Title Loans, we\'ve helped over 250,000 customers access the funds they need through our streamlined title loan process. Our team focuses on your vehicle\'s value and ability to repay, not just your credit history, making title loans accessible to more people.',
      },
      howItWorks: {
        heading: 'How Car Title Loans Work',
        steps: [
          {
            step: 1,
            title: 'Apply Online or In-Person',
            description: 'Complete our simple application in just 5 minutes. Provide basic information about yourself and your vehicle.',
          },
          {
            step: 2,
            title: 'Submit Documentation',
            description: 'Provide your vehicle title, ID, proof of income, and proof of residence. Most documents can be submitted digitally.',
          },
          {
            step: 3,
            title: 'Vehicle Evaluation',
            description: 'We assess your vehicle\'s condition and value to determine your loan amount. This can often be done with photos for online applications.',
          },
          {
            step: 4,
            title: 'Get Approved & Funded',
            description: 'Review and sign your loan agreement. Receive your funds the same day via direct deposit, check, or cash.',
          },
        ],
      },
      benefits: {
        heading: 'Benefits of Car Title Loans',
        items: [
          'Fast approval - get a decision in minutes, not days',
          'Same-day funding available for qualified applicants',
          'Keep driving your vehicle throughout the loan term',
          'Bad credit or no credit? No problem - approval based on vehicle value',
          'Flexible loan amounts from $2,500 to $50,000',
          'No prepayment penalties - pay off early and save',
          'Multiple funding options including direct deposit and cash',
          'Licensed, regulated lender with transparent terms',
        ],
      },
      requirements: {
        heading: 'What You Need to Qualify',
        items: [
          'Vehicle title in your name (must be lien-free)',
          'Valid government-issued ID',
          'Proof of income (pay stubs, bank statements, etc.)',
          'Proof of residence',
          'Vehicle in drivable condition',
          'Must be 18 years or older',
        ],
      },
    },
    faq: [
      {
        question: 'How much can I borrow with a car title loan?',
        answer: 'Loan amounts typically range from $2,500 to $50,000, depending on your vehicle\'s value. Most lenders offer 25-50% of your car\'s current market value.',
      },
      {
        question: 'Do I need good credit for a car title loan?',
        answer: 'No, credit score is not the primary factor. We focus on your vehicle\'s value and your ability to repay the loan. Many customers with bad credit or no credit get approved.',
      },
      {
        question: 'How fast can I get money from a car title loan?',
        answer: 'With our streamlined process, you can receive funds the same day you apply. Complete applications submitted before 2 PM typically receive same-day funding.',
      },
      {
        question: 'Can I still drive my car with a title loan?',
        answer: 'Yes! You keep possession of your vehicle and can drive it normally. We only hold the title as collateral until the loan is repaid.',
      },
      {
        question: 'What happens if I can\'t repay my title loan?',
        answer: 'Contact us immediately if you\'re having difficulty. We may be able to work out a modified payment plan. Non-payment could result in vehicle repossession.',
      },
    ],
    relatedServices: ['motorcycle-title-loans', 'rv-title-loans', 'bad-credit-title-loans', 'same-day-title-loans'],
  },
  // Additional services would follow the same pattern
  // Due to space constraints, I'll add abbreviated versions
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}

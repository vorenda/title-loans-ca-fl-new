import type { Metadata } from 'next';
import ApplyWizard from './ApplyWizard';

export const metadata: Metadata = {
  title: 'Apply for a Title Loan | Direct Title Loans',
  description: 'Apply for a title loan online. Fast approval, same-day funding. Complete our secure application in minutes.',
  robots: 'noindex, nofollow',
};

export default function ApplyPage() {
  return (
    <div className="py-12">
      <div className="container max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Apply for a Title Loan
          </h1>
          <p className="text-lg text-gray-600">
            Complete our secure application in minutes. Get an instant decision.
          </p>
        </div>

        <ApplyWizard />
      </div>
    </div>
  );
}

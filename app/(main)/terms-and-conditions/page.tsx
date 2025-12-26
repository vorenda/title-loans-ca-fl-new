import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Direct Title Loans',
  description: 'Read our terms and conditions governing the use of Direct Title Loans services.',
};

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms and Conditions" lastUpdated="January 1, 2025">
      <p className="lead text-xl text-gray-700 mb-6">
        These Terms and Conditions govern your use of Direct Title Loans services. By using our services, you agree to these terms.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
      <p className="mb-4">
        By accessing or using our website and services, you agree to be bound by these Terms and Conditions and all applicable
        laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Loan Application and Approval</h2>
      <p className="mb-4">
        Submitting a loan application does not guarantee approval. All loans are subject to approval based on creditworthiness,
        vehicle value, income verification, and compliance with state regulations. We reserve the right to deny any application.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Loan Terms and Repayment</h2>
      <p className="mb-4">
        Loan terms, interest rates, and repayment schedules vary based on state regulations, loan amount, and vehicle value.
        You are responsible for making all payments according to your loan agreement. Failure to make payments may result in
        default, additional fees, and vehicle repossession.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Vehicle as Collateral</h2>
      <p className="mb-4">
        Your vehicle serves as collateral for the loan. While you retain possession of your vehicle, we hold a lien on the
        title until the loan is fully repaid. In the event of default, we may repossess your vehicle in accordance with
        applicable state laws.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Fees and Charges</h2>
      <p className="mb-4">
        You are responsible for all fees associated with your loan, including but not limited to: interest charges,
        origination fees (where permitted), late payment fees, NSF fees, and repossession costs. All fees will be disclosed
        in your loan agreement before you sign.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. State-Specific Regulations</h2>
      <p className="mb-4">
        Title loans are subject to state-specific regulations. California loans are governed by California Financing Law
        and regulated by the DFPI. Florida loans are governed by Florida Statutes Chapters 516 and 537 and regulated by
        the Florida OFR. Your loan agreement will specify which state laws apply.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Prepayment Rights</h2>
      <p className="mb-4">
        You have the right to prepay your loan in full or in part at any time without penalty (as required by California
        and Florida law). Prepayment may reduce the total interest you pay.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Default and Repossession</h2>
      <p className="mb-4">
        If you default on your loan, we may repossess your vehicle after providing notice as required by state law. You will
        be responsible for the outstanding balance, accrued interest, and all repossession and sale costs. Any surplus from
        the sale will be returned to you; any deficiency balance remains your responsibility.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. ARBITRATION AGREEMENT</h2>
      <p className="mb-4">
        <strong className="uppercase">PLEASE READ THIS SECTION CAREFULLY.</strong> IT AFFECTS YOUR LEGAL RIGHTS.
      </p>
      <p className="mb-4">
        You and Direct Title Loans agree that any dispute, claim, or controversy arising out of or relating to this
        Agreement or your loan shall be resolved through binding arbitration, rather than in court, except as otherwise
        provided in this Agreement. This arbitration agreement is governed by the Federal Arbitration Act.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. CLASS ACTION WAIVER</h2>
      <p className="mb-4">
        <strong className="uppercase">YOU AND DIRECT TITLE LOANS AGREE THAT EACH MAY BRING CLAIMS AGAINST THE OTHER ONLY
        IN YOUR OR ITS INDIVIDUAL CAPACITY AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS OR REPRESENTATIVE
        PROCEEDING.</strong>
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Limitation of Liability</h2>
      <p className="mb-4">
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, DIRECT TITLE LOANS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
        SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATING TO YOUR USE OF OUR SERVICES.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">12. Modifications to Terms</h2>
      <p className="mb-4">
        We reserve the right to modify these Terms and Conditions at any time. Changes will be posted on our website with
        an updated "Last Updated" date. Your continued use of our services after changes are posted constitutes acceptance
        of the modified terms.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">13. Contact Information</h2>
      <div className="bg-gray-100 rounded-lg p-6">
        <p className="font-semibold mb-2">Direct Title Loans</p>
        <p>Legal Department</p>
        <p>1234 Main Street, Suite 100</p>
        <p>Los Angeles, CA 90001</p>
        <p className="mt-2">
          Email: <a href="mailto:legal@directtitleloans.com" className="text-primary hover:text-primary-dark underline">legal@directtitleloans.com</a>
        </p>
        <p>
          Phone: <a href="tel:+18005551234" className="text-primary hover:text-primary-dark underline">(800) 555-1234</a>
        </p>
      </div>
    </LegalPageLayout>
  );
}

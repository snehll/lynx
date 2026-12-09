// src/app/terms-of-use/page.tsx
import CompanyDetails from "@/components/CompanyDetails";

export const metadata = {
  title: { absolute: "Terms of Use | Lynx Global" },
  description: "Website terms, licensed activities and commercial roles.",
};

export default function TermsOfUse() {
  return (
    <article className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8 text-black">Terms of Use</h1>
        <p className="text-muted-foreground mb-8">
          Last Updated: 09.12.2026
        </p>

        <div className="prose prose-lg dark:prose-invert space-y-8 text-muted-foreground">
          <p>
            <strong>Lynx Global FZ-LLC</strong>
          </p>

          <h2>1. Introduction</h2>
          <p>
            These Terms govern access to and use of{" "}
            <a href="https://lynxglobal.ae/" className="text-violet-600 hover:underline">https://lynxglobal.ae/</a>, operated by Lynx Global FZ-LLC, a company incorporated in Ras Al Khaimah, United Arab Emirates, under Commercial Licence No. 5030471 issued by RAKEZ.
          </p>
          <p>
            By accessing or using this Website, you agree to be bound by these Terms. If you do not agree, you must not use the Website.
          </p>

          <h2>2. Nature of the Website</h2>
          <p>
            The Website is provided for informational and business communication purposes only.
          </p>
          <p>It presents:</p>
          <ul>
            <li>The Company’s international trading and brokerage services</li>
            <li>General descriptions of logistics and supply capabilities</li>
            <li>Contact and inquiry functionality</li>
          </ul>
          <p>
            Nothing on this Website constitutes a binding offer, quotation, or contractual commitment.
          </p>

          <h2>3. Scope of Services</h2>
          <p>
            The Company is licensed for Commercial Brokers and Heavy Equipment &amp; Machinery Spare Parts Trading. It may act as a direct supplier of eligible spare parts or as a commercial intermediary within the scope of its licence. The Company’s role, remuneration and responsibilities are defined in each written agreement. When acting solely as a broker, it does not take title to the goods and receives the agreed brokerage fee or commission.
          </p>

          <h2>4. No Reliance on Website Content</h2>
          <p>
            All information on the Website is provided on a general, non-binding basis.
          </p>
          <p>While we aim for accuracy, we do not guarantee that:</p>
          <ul>
            <li>Information is complete, current, or error-free</li>
            <li>Services described will be available in all cases</li>
            <li>Any logistics timelines, pricing, or outcomes will be achieved</li>
          </ul>
          <p>
            Users must rely only on formal commercial agreements, not Website content.
          </p>

          <h2>5. Intellectual Property</h2>
          <p>
            The Website and its original content (including text, layout, and design elements) are owned by or licensed to the Company and are protected by applicable laws.
          </p>
          <p>
            However, references to third-party manufacturers, brands, or products are for informational purposes only.
            All trademarks, trade names, and logos belong to their respective owners. Such references do not imply affiliation, authorization, or endorsement.
          </p>
          <p>
            You may not copy, reproduce, or use Website content without prior written consent, except for personal or internal business use.
          </p>

          <h2>6. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the Website for unlawful or fraudulent purposes</li>
            <li>Interfere with Website functionality or security</li>
            <li>Attempt unauthorized access to systems or data</li>
            <li>Submit false or misleading information</li>
          </ul>
          <p>
            We reserve the right to restrict access in case of misuse.
          </p>

          <h2>7. Contact Forms and Communications</h2>
          <p>By submitting an inquiry via the Website, you:</p>
          <ul>
            <li>Confirm that the information provided is accurate</li>
            <li>Agree that we may contact you regarding your request</li>
            <li>Acknowledge that submission does not create a contractual relationship</li>
          </ul>
          <p>
            Any contractual engagement requires a separate written agreement.
          </p>

          <h2>8. Third-Party Relationships</h2>
          <p>
            The Website may reference or involve third parties (e.g., manufacturers, logistics providers, buyers, sellers).
          </p>
          <p>The Company:</p>
          <ul>
            <li>Is not responsible for third-party performance</li>
            <li>Does not guarantee third-party products or services</li>
            <li>Acts within the role defined in each specific transaction, whether as a supplier or a commercial intermediary</li>
          </ul>
          <p>
            All third-party engagements are subject to separate contractual terms.
          </p>

          <h2>9. Logistics Disclaimer</h2>
          <p>
            Descriptions of logistics services (including transport, delivery timelines, insurance, and tracking) are indicative only.
          </p>
          <p>Actual performance may vary due to:</p>
          <ul>
            <li>Customs procedures</li>
            <li>Regulatory requirements</li>
            <li>Force majeure events</li>
            <li>Third-party carrier actions</li>
          </ul>
          <p>
            Binding obligations arise only under specific agreements.
          </p>
          <p>
            Logistics and technical services requiring separate authorizations are performed by appropriately licensed third-party providers. The Company’s coordination role and any delivery obligations are specified in the relevant written agreement. All transactions are subject to applicable licensing, trade and export control requirements. Any cargo insurance, where applicable, is arranged with authorized insurance providers under the relevant contractual terms.
          </p>

          <h2>10. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by UAE law:
          </p>
          <p>The Company shall not be liable for:</p>
          <ul>
            <li>Any indirect, incidental, or consequential damages</li>
            <li>Loss of profit, revenue, or business opportunities</li>
            <li>Reliance on Website content</li>
            <li>Actions or omissions of third parties</li>
          </ul>
          <p>
            Where liability cannot be excluded, it shall be limited to the extent permitted by applicable law.
          </p>

          <h2>11. Disclaimer of Warranties</h2>
          <p>
            The Website is provided “as is” and “as available”.
          </p>
          <p>We do not warrant that:</p>
          <ul>
            <li>The Website will be uninterrupted or error-free</li>
            <li>The Website is free from viruses or harmful components</li>
            <li>The information is fully accurate or up to date</li>
          </ul>

          <h2>12. Confidentiality of Submissions</h2>
          <p>
            Any non-personal information submitted through the Website (e.g., general inquiries) shall be treated as non-confidential unless agreed otherwise.
          </p>
          <p>
            For sensitive or commercial information, a separate confidentiality agreement is recommended.
          </p>

          <h2>13. Governing Law and Jurisdiction</h2>
          <p>
            These Terms are governed by the laws of the United Arab Emirates, as applicable in the Emirate of Ras Al Khaimah.
          </p>
          <p>
            Any disputes shall be subject to the jurisdiction of the courts of Ras Al Khaimah, unless otherwise agreed in writing.
          </p>

          <h2>14. Changes to These Terms</h2>
          <p>
            We may update these Terms at any time.
          </p>
          <p>
            The latest version will always be published on the Website. Continued use of the Website constitutes acceptance of the updated Terms.
          </p>

          <h2>15. Contact Information</h2>
          <CompanyDetails />
        </div>
      </div>
    </article>
  );
}

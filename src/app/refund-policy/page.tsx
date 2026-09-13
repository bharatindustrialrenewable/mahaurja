import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund, Cancellation & Shipping Policy | Mahaurja Renewables",
  description: "Official cancellation, return, refund, and industrial freight shipping policy for Mahaurja (Bharat Industrial & Renewables).",
  alternates: {
    canonical: "https://mahaurjarenewables.com/refund-policy",
  },
};

export default function RefundPolicyPage() {
  return (
    <main className="bg-slate-50 min-h-screen py-16 px-6 text-slate-800 font-sans">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#064024] mb-2">Refund, Cancellation & Shipping Policy</h1>
        <p className="text-sm text-slate-500 mb-8">Last Updated: September 13, 2026</p>

        <section className="space-y-6 text-slate-700 leading-relaxed text-sm md:text-base">
          <p>
            This policy outlines the terms for order cancellations, quality disputes, refunds, and shipping logistics for bulk biomass briquettes, biomass pellets, and services provided by <strong>Mahaurja (Bharat Industrial & Renewables)</strong>.
          </p>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">1. Cancellation Policy</h2>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li><strong>Prior to Dispatch:</strong> Order cancellations must be submitted in writing within 24 hours of payment or prior to loading trucks at our manufacturing plant. Once freight vehicles are loaded or in transit, cancellations cannot be processed.</li>
              <li><strong>Custom-Engineered Blends:</strong> Orders manufactured to bespoke sizing/GCV parameters cannot be cancelled once production has commenced.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">2. Quality Inspection & Discrepancies</h2>
            <p>
              Every consignment is tested at our plant quality laboratory. Customers have the right to inspect consignments upon arrival at the unloading point.
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>If the material differs substantially from the agreed contract specifications (e.g., moisture, ash percentage, or physical degradation in transit), notice must be provided within <strong>24 hours</strong> of arrival with lab test proof and weighbridge slip.</li>
              <li>Joint testing by an independent third-party NABL-accredited laboratory will be coordinated where required.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">3. Refund Processing</h2>
            <p>
              In cases where an order cancellation is approved or an agreed quality adjustment / rejection occurs:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Approved refunds will be initiated within <strong>5 to 7 business days</strong>.</li>
              <li>Refunds are credited directly back to the original bank account, card, or UPI via <strong>Cashfree Payments</strong> or direct RTGS bank transfer.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">4. Shipping & Delivery Guidelines</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Dispatch Timeline:</strong> Standard dispatches occur within 2 to 5 working days following order confirmation, subject to slot scheduling.</li>
              <li><strong>Freight & Weighment:</strong> Net weight confirmed at the certified weighbridge nearest to our manufacturing facility shall be prima facie evidence of quantity dispatched.</li>
              <li><strong>Transit Risks:</strong> All dispatches are covered by standard goods transit insurance terms as specified on the commercial invoice.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">5. Grievance & Customer Support</h2>
            <p>
              For cancellations, quality queries, or refund inquiries, reach our support desk:
              <br />
              <strong>Bharat Industrial & Renewables (Mahaurja)</strong>
              <br />
              Direct Helpdesk / Support: +91 62664 39162
              <br />
              Office: +91 93402 12401
              <br />
              Email: harsh@bharatindustrialrenewables.com
              <br />
              Address: 288, Lokmanya Tilak Path, Ujjain Road, near Railway Crossing, Badnagar, Dist. Ujjain, Madhya Pradesh - 456771, India.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

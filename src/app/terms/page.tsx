import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Mahaurja Renewables",
  description: "Terms and conditions governing the supply of biomass pellets, briquettes, order processing, and industrial fuel services by Mahaurja - Bharat Industrial & Renewables.",
  alternates: {
    canonical: "https://mahaurjarenewables.com/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="bg-slate-50 min-h-screen py-16 px-6 text-slate-800 font-sans">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#064024] mb-2">Terms and Conditions</h1>
        <p className="text-sm text-slate-500 mb-8">Last Updated: September 13, 2026</p>

        <section className="space-y-6 text-slate-700 leading-relaxed text-sm md:text-base">
          <p>
            Welcome to <strong>Mahaurja (Bharat Industrial & Renewables)</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). These Terms and Conditions govern your access to and use of our website (<a href="https://mahaurjarenewables.com" className="text-[#059669] underline">mahaurjarenewables.com</a>) and our industrial biofuel and biomass supply services.
          </p>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">1. Agreement to Terms</h2>
            <p>
              By accessing our website, placing purchase orders, or executing commercial contracts for biomass pellets/briquettes, you agree to comply with and be bound by these Terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">2. Products & Industrial Specifications</h2>
            <p>
              Mahaurja manufactures and distributes biomass briquettes, biomass pellets, and customized agro-waste biofuels. Product specifications (such as Gross Calorific Value (GCV), moisture content, ash percentage, and dimensions) are agreed upon in the technical purchase order or commercial invoice.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">3. Orders, Pricing, and Invoicing</h2>
            <p>
              All orders are subject to acceptance and raw material availability. Invoices and quotations are provided in Indian National Rupees (INR) including applicable GST, logistics/freight charges, and loading charges as mutually confirmed.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">4. Payment Terms & Gateway Processing</h2>
            <p>
              Payments for orders or sample evaluations may be processed via official banking channels (RTGS/NEFT/IMPS) or authorized secure payment gateways including <strong>Cashfree Payments</strong>. Customers agree to provide accurate billing details. Transaction fees, if applicable, will be clearly itemized prior to payment confirmation.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">5. Delivery and Logistics</h2>
            <p>
              Delivery schedules are estimates determined by vehicle transit time, weighbridge clearance, and site unloading conditions. The client is responsible for timely unloading facilities unless turnkey transportation with unloading was contractually booked.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">6. Limitation of Liability</h2>
            <p>
              In no event shall Mahaurja or Bharat Industrial & Renewables be liable for indirect, punitive, or consequential damages resulting from plant delays, improper boiler fuel mixing, or storage degradation due to moisture exposure post-delivery.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">7. Governing Law and Jurisdiction</h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising hereunder shall be subject to the exclusive jurisdiction of the competent courts in Badnagar / Ujjain, Madhya Pradesh, India.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">8. Contact Information</h2>
            <p>
              For legal notices or questions regarding these terms, please contact:
              <br />
              <strong>Bharat Industrial & Renewables (Mahaurja)</strong>
              <br />
              Phone: +91 62664 39162 / +91 93402 12401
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

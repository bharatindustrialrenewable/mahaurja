import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Mahaurja Renewables",
  description: "Privacy policy describing how Mahaurja collects, uses, and safeguards client information, quotes, and payment records.",
  alternates: {
    canonical: "https://mahaurjarenewables.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="bg-slate-50 min-h-screen py-16 px-6 text-slate-800 font-sans">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#064024] mb-2">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mb-8">Last Updated: September 13, 2026</p>

        <section className="space-y-6 text-slate-700 leading-relaxed text-sm md:text-base">
          <p>
            At <strong>Mahaurja (Bharat Industrial & Renewables)</strong>, accessible from <a href="https://mahaurjarenewables.com" className="text-[#059669] underline">mahaurjarenewables.com</a>, one of our main priorities is the privacy of our visitors and business clients. This Privacy Policy document explains what information is collected and how we use and protect it.
          </p>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">1. Information We Collect</h2>
            <p>
              We collect information that you provide directly when requesting quotations, testing samples, or placing orders:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Contact details: Name, business email, telephone/mobile numbers.</li>
              <li>Company details: Company name, GST number, billing and factory delivery address.</li>
              <li>Technical criteria: Boiler specifications, GCV requirements, and target volume.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">2. How We Use Your Information</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>To prepare commercial offers, calculate logistics costs, and dispatch biomass supplies.</li>
              <li>To process transaction receipts and generate GST tax invoices.</li>
              <li>To communicate order status, dispatch tracking, and technical support.</li>
              <li>To prevent fraud and comply with statutory tax regulations in India.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">3. Payment Gateway & Security</h2>
            <p>
              When making online payments or settling invoices, your transaction data is processed securely through PCI-DSS certified payment service providers like <strong>Cashfree Payments</strong>. We do not store sensitive payment card details, PINs, or net-banking passwords on our servers.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">4. Third-Party Sharing</h2>
            <p>
              We do not sell, rent, or trade your personal or industrial data to any third party. Information is only shared with logistics fleet partners for physical truck dispatches, or when required by regulatory authorities under Indian Law.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">5. Data Retention & Security</h2>
            <p>
              We implement industry-standard administrative, physical, and technical safeguards to protect your personal and commercial data against unauthorized access, loss, or alteration.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">6. Contact Us</h2>
            <p>
              If you have any questions or require modifications to your stored contact details:
              <br />
              <strong>Bharat Industrial & Renewables (Mahaurja)</strong>
              <br />
              Email: harsh@bharatindustrialrenewables.com
              <br />
              Phone: +91 62664 39162 / +91 93402 12401
              <br />
              Address: 288, Lokmanya Tilak Path, Ujjain Road, near Railway Crossing, Badnagar, Dist. Ujjain, Madhya Pradesh - 456771, India.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

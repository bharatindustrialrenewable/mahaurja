"use client";

import { useTranslation } from "@/hooks/useTranslation";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin, ShieldCheck, FileText, RefreshCw } from "lucide-react";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#18181a] text-[#a1a1aa] pt-16 pb-16 border-t border-slate-800 font-sans">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Column 1 - About */}
          <div className="flex flex-col">
            <h3 className="text-white font-bold text-base mb-2">
              About Mahaurja
            </h3>
            <div className="flex w-full mb-5">
              <div className="h-[2px] bg-[#059669] w-8"></div>
              <div className="h-[1px] bg-slate-800 flex-1"></div>
            </div>
            
            <p className="text-[13px] leading-relaxed text-slate-300">
              <strong>Mahaurja (Bharat Industrial & Renewables)</strong> is a Green Tech enterprise converting agricultural waste into high-calorific biomass briquettes, pellets, and sustainable thermal fuels.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="flex flex-col">
            <h3 className="text-white font-bold text-base mb-2">
              Quick Links
            </h3>
            <div className="flex w-full mb-5">
              <div className="h-[2px] bg-[#059669] w-8"></div>
              <div className="h-[1px] bg-slate-800 flex-1"></div>
            </div>
            
            <ul className="flex flex-col space-y-3 text-[13px] text-slate-300">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services & Products</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3 - Policies (Cashfree & Compliance) */}
          <div className="flex flex-col">
            <h3 className="text-white font-bold text-base mb-2">
              Policies & Legal
            </h3>
            <div className="flex w-full mb-5">
              <div className="h-[2px] bg-[#059669] w-8"></div>
              <div className="h-[1px] bg-slate-800 flex-1"></div>
            </div>
            
            <ul className="flex flex-col space-y-3 text-[13px] text-slate-300">
              <li>
                <Link href="/terms" className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <FileText size={14} className="text-[#059669]" /> Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <ShieldCheck size={14} className="text-[#059669]" /> Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <RefreshCw size={14} className="text-[#059669]" /> Refund & Shipping Policy
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Column 4 - Contact Details */}
          <div className="flex flex-col">
            <h3 className="text-white font-bold text-base mb-2">
              Contact Us
            </h3>
            <div className="flex w-full mb-5">
              <div className="h-[2px] bg-[#059669] w-8"></div>
              <div className="h-[1px] bg-slate-800 flex-1"></div>
            </div>
            
            <div className="flex flex-col space-y-4 text-[13px] text-slate-300 leading-relaxed">
              <div className="flex flex-col gap-1.5">
                <span className="text-slate-400 font-medium">Customer Support / Helpline:</span>
                <a href="tel:+916266439162" className="flex items-center gap-2 text-white font-bold text-sm hover:text-[#4ade80] transition-colors">
                  <Phone size={15} className="text-[#4ade80]" /> +91 62664 39162
                </a>
                <div className="flex flex-wrap gap-2 mt-1">
                  <a href="tel:+916266439162" className="inline-flex items-center gap-1 text-[12px] text-[#4ade80] bg-[#4ade80]/10 px-2.5 py-1 rounded-md border border-[#4ade80]/20 font-medium">
                    Call Direct
                  </a>
                  <a href="https://wa.me/916266439162" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[12px] text-[#22c55e] bg-[#22c55e]/10 px-2.5 py-1 rounded-md border border-[#22c55e]/20 font-medium">
                    <MessageCircle size={12} /> WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-400">Email:</span>
                <a href="mailto:harsh@bharatindustrialrenewables.com" className="text-slate-300 hover:text-[#4ade80] transition-colors flex items-center gap-1.5 text-xs truncate">
                  <Mail size={14} className="flex-shrink-0 text-slate-400" /> harsh@bharatindustrialrenewables.com
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-400">Office & Registered Address:</span>
                <div className="flex items-start gap-1.5 text-slate-300 text-xs">
                  <MapPin size={15} className="mt-0.5 flex-shrink-0 text-[#059669]" />
                  <span>
                    Bharat Industrial & Renewables (Mahaurja)<br />
                    288, Lokmanya Tilak Path, Ujjain Road,<br />
                    Badnagar, Dist. Ujjain (M.P.) 456771, India
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Mahaurja (Bharat Industrial & Renewables). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-slate-200 transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-slate-200 transition-colors">Privacy Policy</Link>
            <Link href="/refund-policy" className="hover:text-slate-200 transition-colors">Refund & Shipping</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


"use client";

import { useTranslation } from "@/hooks/useTranslation";
import Link from "next/link";
import Image from "next/image";
import {
  Flame, Factory, Leaf, Trees, Sun, FlaskConical,
  CircleDollarSign, TrendingDown, ShieldCheck, Zap,
  ChevronRight, ChevronDown, Wheat, Package, ArrowRight,
  Droplet, Clock, TrendingUp, Cloud
} from "lucide-react";
import { motion, useInView, type Variants } from "framer-motion";
import { useState, useEffect, useRef } from "react";

// ─── Animation Variants ───────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

// ─── Animated Counter ─────────────────────────────────────
function AnimatedNumber({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, type: "spring" }}
      className="font-black text-3xl sm:text-4xl md:text-6xl text-white leading-none"
    >
      {value}
      {suffix}
    </motion.span>
  );
}

// ─── Feedstock card ───────────────────────────────────────
const feedItems = [
  { icon: "🥜", key: "feed_1", image: "/assets/images/straw.webp" }, // Using straw placeholder for now
  { icon: "🌲", key: "feed_2", image: "/assets/images/wood.webp" },
  { icon: "🌾", key: "feed_3", image: "/assets/images/groundnut.webp" },
  { icon: "🌱", key: "feed_4", image: "/assets/images/husk.webp" }, // Sprout fallback
];

// ─── ROI Calculation ──────────────────────────────────────
const savingsMultiplier: Record<string, number> = { coal: 0.55, diesel: 0.72, gas: 0.60 };

export default function Home() {
  const { t } = useTranslation();
  const [fuelType, setFuelType] = useState<"coal" | "diesel" | "gas">("diesel");
  const [monthlySpend, setMonthlySpend] = useState(200000);
  const [spendText, setSpendText] = useState<string | null>(null); // set only while typing
  const [activeFeed, setActiveFeed] = useState<number | null>(null);

  const savings = Math.round(monthlySpend * savingsMultiplier[fuelType]);
  const co2Annual = Math.round((monthlySpend / 10000) * (fuelType === "coal" ? 2.3 : fuelType === "diesel" ? 2.68 : 2.02) * 12);
  const pelletSpend = monthlySpend - savings;
  const savingsPct = Math.round(savingsMultiplier[fuelType] * 100);
  const sliderPct = Math.min(100, Math.max(0, (monthlySpend - 50000) / 19500));
  const fuelName = t(`roi_fuel_${fuelType}` as any);
  const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <main>
      {/* ═══════════════════════════════════════════════════════════
          SECTION 1 — HERO (Video Background)
      ══════════════════════════════════════════════════════════ */}
      <section className="hero-video-section" id="home">
        {/* Video Background — lazy loaded, muted, loop */}
        <div className="video-bg-wrapper" aria-hidden="true">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/assets/images/hero-poster.webp"
          >
            {/* 
              🎬 HIGH-QUALITY PLACEHOLDER — cinematic green agriculture/harvest aerial.
              Replace with your pellet/biomass video later by placing your file
              at /public/assets/hero-bg.mp4 and updating the src below.
            */}
            {/* Primary: Local Optimized Video (Fast Loading) */}
            <source
              src="/hero-bg-720.mp4"
              type="video/mp4"
            />
          </video>
          <div className="video-overlay" />
        </div>

        <div className="hero-content-box">
          <h1 className="hero-h1" dangerouslySetInnerHTML={{ __html: t("hero_h1" as any) }} />
          <p className="hero-h2">{t("hero_h2" as any)}</p>
          <div className="hero-ctas">
            <Link href="/contact" className="btn-hero-primary">{t("hero_quote" as any)}</Link>
            <Link href="/about" className="btn-hero-secondary">{t("hero_plant" as any)}</Link>
          </div>
        </div>

        <dl className="hero-facts">
          {["prod", "gcv", "area", "place"].map((k) => (
            <div key={k}>
              <dt>{t(`fact_${k}` as any)}</dt>
              <dd>{t(`fact_${k}_label` as any)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2 — PROBLEM vs MAHAURJA WAY (AESTHETIC)
      ══════════════════════════════════════════════════════════ */}
      <section className="pvs-section section-padding" style={{ background: "linear-gradient(to bottom, #f7faf9, #e9f2eb)" }}>
        <motion.div className="container" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} style={{ position: "relative" }}>

          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 className="section-title" style={{ fontSize: "2.5rem", fontWeight: 800, color: "#1a1a1a", marginBottom: "0.5rem" }}>
              {t("pvs_section_title" as any)}
            </h2>
            <p style={{ color: "#555", fontSize: "1.1rem" }}>No more wasted residue, now the fuel for the nation's clean energy.</p>
          </motion.div>

          <div className="responsive-flex-wrap pvs-container" style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", position: "relative", zIndex: 2, gap: "5rem" }}>
            {/* Challenge */}
            <motion.div variants={fadeUp} className="responsive-child pvs-card pvs-challenge" style={{ flex: "1 1 400px", background: "#fcf0f0", borderRadius: "24px", border: "1px solid #fae1e1", boxShadow: "0 20px 40px rgba(220,53,69,0.05)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.5rem" }}>
                <div style={{ background: "#dc3545", color: "white", padding: "8px", borderRadius: "50%" }}>
                  <TrendingDown size={24} />
                </div>
                <h3 style={{ fontSize: "1.5rem", color: "#4a1515", fontWeight: 700, margin: 0 }}>{t("pvs_challenge_title" as any)}</h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                <li style={{ display: "flex", gap: "12px", color: "#555" }}><span style={{ color: "#fff", background: "#dc3545", borderRadius: "50%", width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "12px" }}>✗</span>{t("pvs_challenge_p1" as any)}</li>
                <li style={{ display: "flex", gap: "12px", color: "#555" }}><span style={{ color: "#fff", background: "#dc3545", borderRadius: "50%", width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "12px" }}>✗</span>{t("pvs_challenge_p2" as any)}</li>
              </ul>
            </motion.div>

            {/* Connecting Flexible Rope (Desktop) */}
            <div className="hide-on-mobile" style={{ position: "absolute", left: "50%", top: "45%", transform: "translate(-50%, -50%)", width: "80px", height: "80px", zIndex: 1, pointerEvents: "none" }}>
              <svg width="100%" height="100%" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible" }}>
                {/* Flexible dashed rope path curving from top-left to bottom-right, ending horizontally */}
                <path d="M 0,20 C 30,20 30,60 55,60 L 68,60" stroke="#16a34a" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" />
                {/* Filled Arrowhead pointing right */}
                <path d="M 60,52 L 76,60 L 60,68 Z" fill="#16a34a" />
              </svg>
            </div>

            {/* Connecting Flexible Rope (Mobile) */}
            <div className="show-on-mobile" style={{ display: "none", width: "100%", height: "60px", alignItems: "center", justifyContent: "center", zIndex: 1, pointerEvents: "none", marginTop: "-10px", marginBottom: "-10px" }}>
              <svg width="40" height="60" viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible" }}>
                {/* Wavy rope path ending vertically */}
                <path d="M 20,0 C 5,20 35,30 20,40 L 20,48" stroke="#16a34a" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" />
                {/* Filled Arrowhead pointing down */}
                <path d="M 13,42 L 20,56 L 27,42 Z" fill="#16a34a" />
              </svg>
            </div>

            {/* Solution */}
            <motion.div variants={fadeUp} className="responsive-child pvs-card pvs-solution" style={{ flex: "1 1 400px", background: "#f0fdf4", borderRadius: "24px", border: "1px solid #dcfce7", boxShadow: "0 20px 40px rgba(22,163,74,0.05)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.5rem" }}>
                <div style={{ background: "#16a34a", color: "white", padding: "8px", borderRadius: "50%" }}>
                  <Leaf size={24} />
                </div>
                <h3 style={{ fontSize: "1.5rem", color: "#114524", fontWeight: 700, margin: 0 }}>{t("pvs_solution_title" as any)}</h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                <li style={{ display: "flex", gap: "12px", color: "#555" }}><span style={{ color: "#fff", background: "#16a34a", borderRadius: "50%", width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "12px" }}>✓</span>{t("pvs_solution_p1" as any)}</li>
                <li style={{ display: "flex", gap: "12px", color: "#555" }}><span style={{ color: "#fff", background: "#16a34a", borderRadius: "50%", width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "12px" }}>✓</span>{t("pvs_solution_p2" as any)}</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3 — FEEDSTOCK & FUEL ENGINEERING (PHOTO GRID)
      ══════════════════════════════════════════════════════════ */}
      <section className="feed-section section-padding bg-light" style={{ paddingBottom: "2rem" }}>
        <motion.div className="container" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>

          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 className="section-title" style={{ fontSize: "2.5rem", fontWeight: 800, color: "#1a1a1a", marginBottom: "0.5rem" }}>
              {t("feed_section_title" as any)}
            </h2>
            <p style={{ color: "#555", fontSize: "1.1rem" }}>{t("feed_section_sub" as any)}</p>
          </motion.div>

          <motion.div variants={stagger} className="mobile-swipe-grid grid-4" style={{ gap: "1.5rem", marginBottom: "3rem" }}>
            {feedItems.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                style={{ background: "#fff", borderRadius: "20px", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", height: "100%" }}
                whileHover={{ y: -6, boxShadow: "0 15px 40px rgba(0,0,0,0.1)" }}
              >
                {/* Top Half */}
                <div style={{ padding: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", flex: 1 }}>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <div style={{ fontSize: "2rem" }}>{item.icon}</div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 700, color: "#222" }}>{t(`${item.key}_title` as any)}</h4>
                      <p style={{ margin: 0, fontSize: "0.8rem", color: "#777", marginTop: "4px" }}>{t("nav_sustainability" as any)}</p>
                    </div>
                  </div>
                </div>
                {/* Bottom Half (Image) */}
                <div style={{ width: "100%", height: "180px", flexShrink: 0, position: "relative", overflow: "hidden" }}>
                  <Image src={item.image} alt={item.key} fill sizes="(max-width: 768px) 85vw, (max-width: 1100px) 50vw, 300px" style={{ objectFit: "cover", objectPosition: "center" }} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Flagship Blend Banner */}
          <motion.div className="flagship-banner" variants={fadeUp} style={{ background: "linear-gradient(135deg, #0f5132 0%, #1a8b54 100%)", borderRadius: "24px", padding: "2.5rem", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "2rem", color: "white", boxShadow: "0 20px 40px rgba(15,81,50,0.3)" }}>
            <div className="responsive-child" style={{ flex: "1 1 300px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem", flexWrap: "wrap", gap: "10px" }}>
                <span style={{ display: "inline-block", background: "rgba(255,255,255,0.15)", color: "#fff", padding: "4px 12px", borderRadius: "20px", fontSize: "0.85rem", fontWeight: 600, border: "1px solid rgba(255,255,255,0.2)" }}>⭐ {t("feed_flagship_sub" as any)}</span>
                <span className="show-on-mobile" style={{ display: "none", background: "rgba(250,204,21,0.2)", color: "#facc15", padding: "4px 12px", borderRadius: "20px", fontSize: "0.85rem", fontWeight: 700, border: "1px solid rgba(250,204,21,0.3)" }}>🔥 5,000+ kcal/kg</span>
              </div>
              <h3 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 1rem 0", color: "white" }}>{t("feed_flagship_title" as any)}</h3>
              <p style={{ opacity: 0.9, fontSize: "0.95rem", lineHeight: 1.6, margin: 0, maxWidth: "450px", color: "white" }}>{t("feed_flagship_desc" as any)}</p>
            </div>

            <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem", fontWeight: 500 }}><Flame size={18} color="#facc15" /> High Heat Capacity</div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem", fontWeight: 500 }}><Leaf size={18} color="#4ade80" /> Low Carbon Emissions</div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem", fontWeight: 500 }}><ShieldCheck size={18} color="#60a5fa" /> 100% Sustainable Fuel</div>
              </div>

              <div className="hide-on-mobile" style={{ background: "rgba(0,0,0,0.2)", border: "2px solid rgba(255,255,255,0.2)", borderRadius: "16px", padding: "1.5rem", textAlign: "center", minWidth: "200px" }}>
                <div style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "1px", opacity: 0.8, marginBottom: "8px" }}>TARGET GCV</div>
                <div style={{ fontSize: "2.5rem", fontWeight: 900, color: "#facc15", lineHeight: 1 }}>5,000+</div>
                <div style={{ fontSize: "1rem", fontWeight: 600, marginTop: "4px" }}>🔥 kcal/kg</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4 — TECHNICAL SPECIFICATION MATRIX (AESTHETIC)
      ══════════════════════════════════════════════════════════ */}
      <section className="section-padding" style={{ background: "#f8fdfa", position: "relative", overflow: "hidden" }}>
        {/* Background Leaves */}
        <div style={{ position: "absolute", top: "-20px", left: "-50px", transform: "rotate(135deg)", opacity: 0.15, filter: "blur(8px)", zIndex: 1 }}>
          <Leaf size={300} color="#16a34a" strokeWidth={1} fill="#16a34a" />
        </div>
        <div style={{ position: "absolute", top: "15%", right: "-80px", transform: "rotate(-45deg)", opacity: 0.12, filter: "blur(10px)", zIndex: 1 }}>
          <Leaf size={250} color="#15803d" strokeWidth={1} fill="#15803d" />
        </div>
        <div style={{ position: "absolute", top: "35%", left: "8%", transform: "rotate(60deg)", opacity: 0.1, filter: "blur(14px)", zIndex: 1 }}>
          <Leaf size={400} color="#4ade80" strokeWidth={1} fill="#4ade80" />
        </div>
        <div style={{ position: "absolute", top: "55%", right: "5%", transform: "rotate(-120deg)", opacity: 0.08, filter: "blur(18px)", zIndex: 1 }}>
          <Leaf size={450} color="#166534" strokeWidth={1} fill="#166534" />
        </div>
        <div style={{ position: "absolute", top: "75%", left: "-60px", transform: "rotate(25deg)", opacity: 0.15, filter: "blur(10px)", zIndex: 1 }}>
          <Leaf size={280} color="#22c55e" strokeWidth={1} fill="#22c55e" />
        </div>
        <div style={{ position: "absolute", bottom: "-50px", right: "20%", transform: "rotate(-75deg)", opacity: 0.1, filter: "blur(12px)", zIndex: 1 }}>
          <Leaf size={350} color="#4ade80" strokeWidth={1} fill="#4ade80" />
        </div>

        <motion.div className="container" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} style={{ position: "relative", zIndex: 2 }}>
          
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={{ display: "inline-block", background: "#e8f3ec", color: "#196639", padding: "6px 16px", borderRadius: "20px", fontSize: "0.85rem", fontWeight: 700, marginBottom: "1rem" }}>
              🌱 Better Technology, Better Future
            </span>
            <h2 className="section-title" style={{ fontSize: "2.8rem", fontWeight: 800, color: "#064024", marginBottom: "0.5rem" }}>
              {t("spec_section_title" as any)}
            </h2>
            <p style={{ color: "#444", fontSize: "1.1rem", fontWeight: 500 }}>
              Our premium technology is designed for high energy, low emissions, and a sustainable future.
            </p>
          </motion.div>

          <motion.div className="tech-spec-cards-container" variants={fadeUp} style={{ display: "flex", flexDirection: "column", gap: "1.5rem", width: "100%", margin: "0 auto" }}>
            {[
              { 
                icon: <Flame color="#ea580c" size={24} />, iconBg: "#ffedd5", feature: t("spec_gcv" as any), subTitle: "Gross Calorific Value",
                normal: t("spec_gcv_std" as any), 
                premiumTitle: "5,000+ kcal/kg", premiumDesc: t("spec_gcv_prem" as any)
              },
              { 
                icon: <Droplet color="#16a34a" size={24} />, iconBg: "#dcfce7", feature: t("spec_moisture" as any), subTitle: "",
                normal: t("spec_moisture_std" as any), 
                premiumTitle: t("spec_moisture_prem" as any), premiumDesc: t("spec_moisture_prem" as any)
              },
              { 
                icon: <Sun color="#facc15" size={24} />, iconBg: "#fef9c3", feature: t("spec_ash" as any), subTitle: "",
                normal: t("spec_ash_std" as any), 
                premiumTitle: t("spec_ash_prem" as any), premiumDesc: t("spec_ash_prem" as any)
              },
              { 
                icon: <Cloud color="#14b8a6" size={24} />, iconBg: "#ccfbf1", feature: "Smoke & Dust", subTitle: "",
                normal: "High Volume", 
                premiumTitle: "Minimal Emissions", premiumDesc: "Clean and Eco-friendly"
              },
              { 
                icon: <ShieldCheck color="#3b82f6" size={24} />, iconBg: "#dbeafe", feature: t("spec_quality" as any), subTitle: "",
                normal: t("spec_quality_std" as any), 
                premiumTitle: t("spec_quality_prem" as any), premiumDesc: "Better durability and reliable operation"
              },
              {
                icon: <ShieldCheck color="#16a34a" size={24} />, iconBg: "#dcfce7", feature: "Consistent Quality. Proven Performance.", subTitle: "Every batch is tested, verified & delivered to power your operations smoothly.",
                normal: "", premiumTitle: "", premiumDesc: "", isFull: true
              }
            ].map((row, idx, arr) => (
              <div key={idx} style={{ display: "contents" }}>
                {row.isFull ? (
                  <div className="tech-spec-full-card" style={{ gridColumn: "1 / -1", background: "#f0fdf4", borderRadius: "20px", padding: "1.5rem 2rem", display: "flex", alignItems: "center", gap: "1.5rem", border: "1px solid #bbf7d0", boxShadow: "0 10px 30px rgba(0,0,0,0.1)", width: "100%", alignSelf: "center", marginTop: "0.5rem" }}>
                    <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 10px rgba(34,197,94,0.3)" }}>
                      <ShieldCheck color="#fff" size={30} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, color: "#166534", fontSize: "1.3rem", marginBottom: "4px" }}>{row.feature}</div>
                      <div style={{ color: "#15803d", fontSize: "1rem" }}>{row.subTitle}</div>
                    </div>
                  </div>
                ) : (
                  <div className={`tech-spec-card ${idx % 2 === 0 ? 'timeline-left' : 'timeline-right'}`} style={{ background: "#fff", borderRadius: "20px", padding: "1.5rem", boxShadow: "0 10px 30px rgba(0,0,0,0.1)", border: "1px solid #eaeaea", display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: row.iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        {row.icon}
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: "#1a1a1a", fontSize: "1.1rem" }}>{row.feature}</div>
                        {row.subTitle && <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "2px" }}>{row.subTitle}</div>}
                      </div>
                    </div>
                    <div className="spec-card-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginTop: "0.5rem", background: "#f9fafb", borderRadius: "12px", padding: "0.5rem", alignItems: "stretch" }}>
                      <div style={{ padding: "1rem", display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
                        <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "#888", fontWeight: 700, marginBottom: "8px" }}>STANDARD</div>
                        <div style={{ fontSize: "0.95rem", color: "#444", fontWeight: 500 }}>{row.normal}</div>
                      </div>
                      <div style={{ background: "#f0fdf4", border: "1px solid #dcfce7", borderRadius: "12px", padding: "1rem", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", height: "100%" }}>
                        <div style={{ fontSize: "0.65rem", background: "#dcfce7", color: "#166534", padding: "2px 6px", borderRadius: "10px", fontWeight: 800, display: "inline-block", width: "max-content", marginBottom: "8px" }}>MAHAURJA ADVANTAGE</div>
                        <div style={{ fontWeight: 800, color: "#16a34a", fontSize: "1.15rem", lineHeight: 1.2 }}>{row.premiumTitle}</div>
                        <div style={{ fontSize: "0.8rem", color: "#4b5563", marginTop: "6px" }}>{row.premiumDesc}</div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Connecting Rope Arrow (Mobile Only) */}
                {idx < arr.length - 2 && (
                  <div className="show-on-mobile" style={{ display: "none", width: "100%", height: "60px", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 1, marginTop: "-5px", marginBottom: "-5px" }}>
                    <svg width="40" height="60" viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible", transform: idx % 2 === 0 ? "scaleX(1)" : "scaleX(-1)" }}>
                      <path d="M 20,0 C 5,20 35,30 20,42 L 20,52" stroke="#16a34a" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" />
                      <path d="M 13,47 L 20,60 L 27,47 Z" fill="#16a34a" />
                    </svg>
                  </div>
                )}
                
                {/* Connecting Curved Rope Arrow (Desktop Only) */}
                {idx < arr.length - 2 && !row.isFull && (
                  <div className="hide-on-mobile" style={{ display: "flex", width: "100%", height: "60px", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 1, marginTop: "-10px", marginBottom: "-10px" }}>
                    <svg width="150" height="60" viewBox="0 0 150 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible", transform: idx % 2 === 0 ? "scaleX(1)" : "scaleX(-1)" }}>
                      <path d="M 0,0 C 0,35 150,15 150,38 L 150,52" stroke="#16a34a" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
                      <path d="M 142,46 L 150,60 L 158,46 Z" fill="#16a34a" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </motion.div>

          {/* Bottom Badges */}
          <motion.div className="badges-container grid-4" variants={fadeUp} style={{ gap: "1.5rem", marginTop: "2rem", maxWidth: "1000px", margin: "2rem auto 0" }}>
            {[
              { icon: <Leaf color="#fff" size={18} />, bg: "#16a34a", title: "More Energy", desc: "Better energy generation through high calorific value" },
              { icon: <span style={{ fontSize: "14px", fontWeight: 800, color: "#fff" }}>CO₂</span>, bg: "#0f5132", title: "Low Emissions", desc: "Eco-friendly and clean operation" },
              { icon: <span style={{ fontSize: "18px" }}>🌱</span>, bg: "#c2e6cb", title: "Cost Savings", desc: "Savings through low ash, low moisture, and high efficiency" },
              { icon: <ShieldCheck color="#fff" size={18} />, bg: "#0f5132", title: "Reliable & Safe", desc: "Safe and reliable technology with the highest standards" }
            ].map((badge, idx) => (
              <div key={idx} style={{ background: "#fff", borderRadius: "16px", padding: "1rem", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 10px 20px rgba(0,0,0,0.04)", border: "1px solid #eaeaea" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: badge.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {badge.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: "#064024", fontSize: "0.95rem" }}>{badge.title}</div>
                  <div style={{ fontSize: "0.75rem", color: "#666", marginTop: "2px", lineHeight: 1.3 }}>{badge.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 5 — PROOF OF SCALE
      ══════════════════════════════════════════════════════════ */}
      <section className="scale-section section-padding" id="scale">
        <motion.div className="container" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="section-title text-white">{t("scale_section_title" as any)}</motion.h2>
          <motion.div variants={stagger} className="scale-grid">
            {[
              { icon: <Package size={36} />, numKey: "scale_1_num", unitKey: "scale_1_unit", descKey: "scale_1_desc" },
              { icon: <Factory size={36} />, numKey: "scale_2_num", unitKey: "scale_2_unit", descKey: "scale_2_desc" },
              { icon: <FlaskConical size={36} />, numKey: "scale_3_num", unitKey: "scale_3_unit", descKey: "scale_3_desc" },
              { icon: <Sun size={36} />, numKey: "scale_4_num", unitKey: "scale_4_unit", descKey: "scale_4_desc" },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="scale-card" whileHover={{ y: -6 }}>
                <div className="scale-icon">{item.icon}</div>
                <AnimatedNumber value={t(item.numKey as any)} />
                <div className="scale-unit">{t(item.unitKey as any)}</div>
                <p className="scale-desc">{t(item.descKey as any)}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 6 — ROI & COST ESTIMATOR
      ══════════════════════════════════════════════════════════ */}
      <section className="roi-section section-padding" style={{ background: "#f9fcfb", paddingBottom: "4rem" }}>
        <motion.div className="container" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
          
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span style={{ display: "inline-block", background: "#e8f3ec", color: "#196639", padding: "6px 16px", borderRadius: "20px", fontSize: "0.85rem", fontWeight: 700, marginBottom: "1rem" }}>
              🌱 Every ton of biomass, better income and a clean future
            </span>
            <h2 className="section-title" style={{ fontSize: "2.8rem", fontWeight: 800, color: "#064024", marginBottom: "1.5rem" }}>
              {t("roi_section_title" as any)}
            </h2>
            <div style={{ maxWidth: "700px", margin: "0 auto", display: "flex", alignItems: "center", gap: "1rem", background: "#f2f8f4", padding: "1.2rem 2rem", borderRadius: "100px", borderLeft: "4px solid #ea580c" }}>
              <Leaf color="#16a34a" size={32} />
              <p style={{ margin: 0, fontSize: "0.95rem", color: "#333", textAlign: "left", fontWeight: 500 }}>
                {t("roi_callout" as any)}
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} style={{ background: "#fff", borderRadius: "24px", padding: "3rem", boxShadow: "0 20px 60px rgba(0,0,0,0.05)", border: "1px solid #eaeaea", maxWidth: "1400px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "4rem" }}>
            
            {/* Controls (Left Side) */}
            <div style={{ flex: "1 1 350px", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
              <div>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#111827", marginBottom: "1.5rem" }}>Fuel & Usage</h3>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem", fontWeight: 700, color: "#222", fontSize: "1.1rem" }}>
                  <div style={{ background: "#f3f4f6", padding: "6px", borderRadius: "8px" }}><Factory size={18} color="#4b5563" /></div>
                  {t("roi_fuel_label" as any)}
                </div>
                <div className="hide-on-mobile" style={{ flexDirection: "column", gap: "10px" }}>
                  {[
                    { key: "coal", label: t("roi_fuel_coal" as any), icon: <Package size={16} /> },
                    { key: "diesel", label: t("roi_fuel_diesel" as any), icon: <Droplet size={16} /> },
                    { key: "gas", label: t("roi_fuel_gas" as any), icon: <Flame size={16} /> }
                  ].map((f) => (
                    <button 
                      key={f.key} 
                      onClick={() => setFuelType(f.key as any)}
                      style={{ 
                        width: "100%", padding: "14px 16px", borderRadius: "12px", border: fuelType === f.key ? "none" : "1px solid #ddd", 
                        background: fuelType === f.key ? "#111827" : "#fff", color: fuelType === f.key ? "#fff" : "#444", 
                        fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "12px", fontSize: "1rem", transition: "all 0.2s" 
                      }}
                    >
                      {f.icon} {f.label}
                    </button>
                  ))}
                </div>

                <div className="show-on-mobile" style={{ position: "relative", width: "100%" }}>
                  <select 
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value as any)}
                    style={{ 
                      width: "100%", 
                      padding: "14px 16px", 
                      paddingRight: "40px", 
                      borderRadius: "12px", 
                      border: "2px solid #e5e7eb", 
                      background: "#fff", 
                      color: "#111827", 
                      fontWeight: 700, 
                      fontSize: "1rem", 
                      appearance: "none", 
                      cursor: "pointer", 
                      outline: "none",
                      transition: "border-color 0.2s"
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#16a34a"}
                    onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                  >
                    <option value="coal">Coal</option>
                    <option value="diesel">Diesel / LPG</option>
                    <option value="gas">Natural Gas</option>
                  </select>
                  <ChevronDown size={20} color="#6b7280" style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                </div>
              </div>

              <div>
                <label htmlFor="monthly-spend" style={{ display: "block", marginBottom: "0.5rem", fontWeight: 700, color: "#222", fontSize: "1.1rem" }}>
                  {t("roi_amount_label" as any)}
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", border: "2px solid #e5e7eb", borderRadius: "12px", padding: "10px 16px", background: "#fff" }}>
                  <span style={{ fontSize: "1.5rem", fontWeight: 800, color: "#6b7280" }}>₹</span>
                  <input
                    id="monthly-spend"
                    type="text"
                    inputMode="numeric"
                    value={spendText ?? monthlySpend.toLocaleString("en-IN")}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
                      setSpendText(digits);
                      setMonthlySpend(Number(digits));
                    }}
                    onBlur={() => {
                      if (!monthlySpend) setMonthlySpend(50000);
                      setSpendText(null);
                    }}
                    style={{ width: "100%", minWidth: 0, border: "none", background: "transparent", fontSize: "1.5rem", fontWeight: 800, color: "#111827" }}
                  />
                </div>
                <div style={{ margin: "8px 0 1rem", fontSize: "0.85rem", color: "#6b7280" }}>{t("calc_type_hint" as any)}</div>
                <input
                  type="range"
                  min={50000}
                  max={2000000}
                  step={10000}
                  value={monthlySpend}
                  onChange={(e) => { setSpendText(null); setMonthlySpend(+e.target.value); }}
                  aria-label={t("roi_amount_label" as any)}
                  style={{ width: "100%", height: "12px", borderRadius: "6px", appearance: "none", background: `linear-gradient(to right, #111827 ${sliderPct}%, #e5e7eb ${sliderPct}%)`, outline: "none", cursor: "pointer" }}
                  className="custom-range"
                />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px", fontSize: "0.85rem", color: "#9ca3af", fontWeight: 600 }}>
                  <span>₹50K</span><span>₹20L</span>
                </div>
              </div>
            </div>

            {/* Visualizer (Right Side) */}
            <div style={{ flex: "2 1 600px", minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: "1.5rem" }}>
              <div>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#111827", marginBottom: "0.5rem" }}>{t("calc_title" as any)}</h3>
                <p style={{ margin: 0, fontSize: "1.1rem", color: "#374151", lineHeight: 1.5 }}>{t("calc_summary" as any).replace("{n}", String(savingsPct))}</p>
              </div>

              {/* Current fuel cost */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px", flexWrap: "wrap", gap: "10px" }}>
                  <span style={{ fontWeight: 700, color: "#dc2626", display: "flex", alignItems: "center", gap: "6px" }}><TrendingDown size={18} /> {t("calc_now" as any)} {fuelName}</span>
                  <span style={{ fontWeight: 800, color: "#dc2626", fontSize: "1.4rem" }}>{inr(monthlySpend)} <small style={{ fontSize: "0.8rem", fontWeight: 600 }}>{t("calc_month" as any)}</small></span>
                </div>
                <div style={{ height: "28px", borderRadius: "14px", background: "linear-gradient(90deg, #ef4444, #dc2626)" }} />
              </div>

              {/* Pellet cost + saved part */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px", flexWrap: "wrap", gap: "10px" }}>
                  <span style={{ fontWeight: 700, color: "#15803d", display: "flex", alignItems: "center", gap: "6px" }}><Leaf size={18} /> {t("calc_pellets" as any)}</span>
                  <span style={{ fontWeight: 800, color: "#15803d", fontSize: "1.4rem" }}>{inr(pelletSpend)} <small style={{ fontSize: "0.8rem", fontWeight: 600 }}>{t("calc_month" as any)}</small></span>
                </div>
                <div style={{ height: "28px", borderRadius: "14px", overflow: "hidden", display: "flex", background: "repeating-linear-gradient(45deg, #dcfce7, #dcfce7 10px, #bbf7d0 10px, #bbf7d0 20px)" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${100 - savingsPct}%` }}
                    transition={{ type: "spring", bounce: 0, duration: 0.8 }}
                    style={{ height: "100%", background: "linear-gradient(90deg, #22c55e, #16a34a)", borderRight: "2px solid #fff" }}
                  />
                  <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem", fontWeight: 800, color: "#166534", whiteSpace: "nowrap" }}>{t("calc_save" as any)} {savingsPct}%</div>
                </div>
              </div>

              {/* The result */}
              <div style={{ background: "linear-gradient(135deg, #0f5132 0%, #16a34a 100%)", borderRadius: "20px", padding: "1.5rem 2rem", color: "#fff", display: "flex", flexWrap: "wrap", gap: "1.5rem", boxShadow: "0 10px 30px rgba(22,163,74,0.2)" }}>
                {[
                  { label: t("calc_monthly" as any), value: savings },
                  { label: t("calc_yearly" as any), value: savings * 12 }
                ].map((item) => (
                  <div key={item.label} style={{ flex: "1 1 200px" }}>
                    <div style={{ fontSize: "0.9rem", fontWeight: 600, opacity: 0.9 }}>{item.label}</div>
                    <div style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 800, lineHeight: 1.2 }}>{inr(item.value)}</div>
                  </div>
                ))}
              </div>

              <div style={{ background: "#f0fdf4", border: "1px solid #dcfce7", borderRadius: "14px", padding: "0.75rem 1.25rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", color: "#166534", fontWeight: 700 }}>
                <span>🌿 {t("calc_co2" as any)}</span>
                <span>{co2Annual.toLocaleString("en-IN")} {t("calc_tons" as any)}</span>
              </div>

              <p style={{ margin: 0, fontSize: "0.8rem", color: "#6b7280" }}>{t("calc_note" as any)}</p>
            </div>
          </motion.div>
          
          {/* Bottom Badges */}
          <motion.div className="grid-4" variants={fadeUp} style={{ gap: "1rem", marginTop: "1rem", maxWidth: "1200px", margin: "1.5rem auto 0" }}>
            {[
              { icon: <CircleDollarSign color="#16a34a" size={24} />, title: "Low Cost", desc: "Reduced fuel cost and higher savings" },
              { icon: <TrendingUp color="#16a34a" size={24} />, title: "Higher Profits", desc: "More energy, better efficiency, and better returns" },
              { icon: <Cloud color="#16a34a" size={24} />, title: "Environment Friendly", desc: "Low emissions, clean environment, and sustainable development" },
              { icon: <ShieldCheck color="#16a34a" size={24} />, title: "Reliable Solution", desc: "Trust in high-quality biomass pellets" }
            ].map((badge, idx) => (
              <div key={idx} style={{ background: "#f8fdfa", borderRadius: "16px", padding: "1rem", display: "flex", alignItems: "center", gap: "12px", border: "none" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {badge.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: "#064024", fontSize: "0.95rem" }}>{badge.title}</div>
                  <div style={{ fontSize: "0.75rem", color: "#666", marginTop: "2px", lineHeight: 1.3 }}>{badge.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </section>

    </main>
  );
}

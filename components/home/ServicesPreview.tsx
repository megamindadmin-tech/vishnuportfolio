"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Compass, Megaphone, UserCircle, Zap, ArrowRight, ChevronDown } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";

const services = [
  {
    num: "01",
    title: "Brand Strategy & Positioning",
    description: "From full brand audits to positioning frameworks and messaging architecture - built from 15+ years of real experience, not templates.",
    ctaHref: "/contact",
    icon: Compass
  },
  {
    num: "02",
    title: "Marketing & Campaign Strategy",
    description: "Campaign architecture, digital marketing planning, and the frameworks that close the gap between marketing activity and brand outcomes.",
    ctaHref: "/contact",
    icon: Megaphone
  },
  {
    num: "03",
    title: "Personal Brand Building for Founders",
    description: "You are the brand. I help founders show up with clarity, consistency, and authority - across platforms and in every room.",
    ctaHref: "/contact",
    icon: UserCircle
  },
  {
    num: "04",
    title: "Digital Transformation Consulting",
    description: "Helping traditional businesses adopt digital strategy and tools without losing what already works.",
    ctaHref: "/contact",
    icon: Zap
  }
];

export default function ServicesPreview() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="bg-brand-black py-10 md:py-22 container mx-auto px-6 lg:px-20 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-red/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10">

        {/* Section Header */}
        <SectionHeader
          overline="WHAT I DO"
          headline="Build. Position. Scale."
          subcopy="Services built around one target outcome - moving your business forward with clarity and strategic leverage."
          className="mb-20"
        />

        {/* Desktop Premium Grid Layout (hidden on mobile) */}
        <div className="hidden md:grid md:grid-cols-2 gap-8 w-full">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                key={service.title}
                className="group relative bg-brand-card p-6 md:p-12 flex flex-col justify-between border border-brand-white/[0.06] overflow-hidden transition-all duration-500 hover:border-brand-red/30 hover:shadow-[0_0_40px_rgba(225,49,49,0.05)]"
              >
                {/* Background Number Watermark */}
                <span className="absolute -right-4 -top-8 font-display font-bold text-[180px] leading-none text-brand-white/[0.02] group-hover:text-brand-red/[0.03] transition-colors duration-700 pointer-events-none select-none z-0">
                  {service.num}
                </span>

                <div className="flex flex-col gap-8 relative z-10">
                  {/* Top Row: Icon & Number */}
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-full bg-brand-white/[0.03] flex items-center justify-center text-brand-white/50 group-hover:scale-110 group-hover:bg-brand-red group-hover:text-brand-white transition-all duration-500 ease-out border border-brand-white/[0.05] group-hover:border-brand-red">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div>
                    <h3 className="font-display font-medium text-[24px] md:text-[28px] leading-tight text-brand-white group-hover:text-brand-red transition-colors duration-500">
                      {service.title}
                    </h3>
                    <p className="font-body font-light text-brand-white/55 text-[16px] leading-relaxed mt-4 max-w-[90%]">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: CTA */}
                <div className="mt-12 relative z-10 flex items-center w-full">
                  <div className="h-[1px] flex-grow bg-brand-white/[0.06] group-hover:bg-brand-red/20 transition-colors duration-500 mr-6" />
                  <Link
                    href={service.ctaHref}
                    className="text-[13px] text-brand-white/60 group-hover:text-brand-red font-mono uppercase tracking-widest flex items-center gap-2 whitespace-nowrap transition-colors duration-500"
                  >
                    Start Conversation
                    <ArrowRight size={16} className="-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Accordion List (hidden on larger screens) */}
        <div className="block md:hidden space-y-2 mt-6 w-full">
          {services.map((service, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div key={service.title} className="border-b border-brand-white/10 py-6 last:border-b-0">
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  className="flex items-center justify-between w-full text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-[12px] transition-colors duration-300 ${
                      isExpanded ? "text-brand-red font-semibold" : "text-brand-white/30"
                    }`}>
                      {service.num}
                    </span>
                    <h3 className={`font-display text-[17px] font-medium transition-colors duration-300 ${
                      isExpanded ? "text-brand-red" : "text-brand-white group-hover:text-brand-red"
                    }`}>
                      {service.title}
                    </h3>
                  </div>
                  <div className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                    isExpanded 
                      ? "border-brand-red text-brand-red rotate-180" 
                      : "border-brand-white/10 text-brand-white/40 hover:border-brand-white/30"
                  }`}>
                    <ChevronDown size={14} />
                  </div>
                </button>
                
                <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  isExpanded ? "max-h-[220px] opacity-100 mt-4" : "max-h-0 opacity-0"
                }`}>
                  <div className="pl-8 flex flex-col gap-5">
                    <p className="font-body font-light text-brand-white/50 text-[14px] leading-relaxed">
                      {service.description}
                    </p>
                    <div>
                      <Link
                        href={service.ctaHref}
                        className="inline-flex items-center gap-2 font-mono text-[11px] text-brand-red uppercase tracking-widest hover:text-brand-white transition-colors"
                      >
                        <span>Start Conversation</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

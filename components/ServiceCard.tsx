"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LucideIcon, ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  index,
}: ServiceCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : 60,
        rotate: shouldReduceMotion ? 0 : index % 2 === 0 ? -2 : 2,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: 0,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      /* Ocean-tinted card — 30% structural element */
      className="group relative flex flex-col justify-between p-8 rounded-2xl bg-white/75 backdrop-blur-xl border border-[#9fcbdb]/40 shadow-[0_10px_30px_-5px_rgba(27,79,110,0.07)] hover:shadow-[0_25px_45px_-10px_rgba(27,79,110,0.18)] hover:-translate-y-2 hover:bg-white/95 transition-all duration-300"
    >
      {/* Top row: Icon & Hover action badge */}
      <div>
        <div className="flex items-center justify-between mb-6">
          {/* Ocean icon container */}
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf4f9] border border-[#9fcbdb]/50 text-[#1b4f6e] group-hover:scale-110 group-hover:bg-[#1b4f6e] group-hover:text-white transition-all duration-300 shadow-sm">
            <Icon className="h-7 w-7 transition-colors" />
          </div>

          {/* Arrow badge — Coral on hover */}
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf4f9]/80 text-slate-400 group-hover:bg-[#e05c35]/12 group-hover:text-[#e05c35] transition-all duration-200">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2.5 group-hover:text-[#1b4f6e] transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-600 leading-relaxed font-normal">
          {description}
        </p>
      </div>

      {/* Bottom Technical Specs metadata */}
      <div className="mt-6 pt-4 border-t border-[#9fcbdb]/30 flex items-center justify-between text-xs font-semibold text-slate-500 group-hover:text-[#1b4f6e] transition-colors">
        <span>View Technical Datasheet</span>
        {/* Ocean badge */}
        <span className="tracking-wider uppercase text-[10px] px-2.5 py-0.5 rounded-full bg-[#eaf4f9] border border-[#9fcbdb]/60 text-[#1b4f6e]">
          ISO 13485
        </span>
      </div>
    </motion.div>
  );
}

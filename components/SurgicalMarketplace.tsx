"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Search,
  CheckCircle,
  Eye,
  Plus,
  Trash2,
  FileSpreadsheet,
  X,
  Sparkles,
  Send,
  Camera,
} from "lucide-react";

export interface SurgicalTool {
  id: string;
  sku: string;
  name: string;
  category: string;
  image: string;
  material: string;
  hardness: string;
  length: string;
  tipType: string;
  finish: string;
  moq: string;
  description: string;
  features: string[];
}

const TOOLS_DATA: SurgicalTool[] = [
  {
    id: "tool-1",
    sku: "HHG-MET-18TC",
    name: "Metzenbaum Dissecting Scissors (Curved / TC)",
    category: "scissors",
    image: "/tools/metzenbaum-scissors.jpg",
    material: "German Stainless Steel AISI 420 + Tungsten Carbide",
    hardness: "HRC 54 - 56",
    length: "180 mm (7.0 in)",
    tipType: "Blunt / Blunt Curved",
    finish: "Satin Matte with Gold TC Rings",
    moq: "25 Pieces",
    description: "Ultra-sharp Tungsten Carbide inserts permanently bonded to German-grade stainless steel shanks. Designed for delicate tissue dissection with minimal trauma.",
    features: ["Gold-plated finger rings denoting TC inserts", "Micro-serrated lower blade prevents tissue slippage", "Autoclavable up to 134°C (273°F)"],
  },
  {
    id: "tool-2",
    sku: "HHG-DEB-20",
    name: "DeBakey Atraumatic Vascular Tissue Forceps",
    category: "forceps",
    image: "/tools/debakey-forceps.jpg",
    material: "German Stainless Steel AISI 410",
    hardness: "HRC 48 - 50",
    length: "200 mm (8.0 in)",
    tipType: "2.0 mm Atraumatic Ribbed Jaws",
    finish: "Non-Glare Satin Polish",
    moq: "50 Pieces",
    description: "Patented DeBakey intermeshing tooth pattern delivers secure vascular occlusion without endothelial damage. Ergonomic ribbed handle for non-slip grip.",
    features: ["Atraumatic multi-tooth longitudinal serrations", "Resilient spring temper prevents jaw misalignment", "Passivated for maximum corrosion resistance"],
  },
  {
    id: "tool-3",
    sku: "HHG-NH-MAY16",
    name: "Mayo-Hegar Needle Holder (TC Inserts)",
    category: "needle-holders",
    image: "/tools/mayo-hegar-needle-holder.jpg",
    material: "AISI 420 + Sintered Tungsten Carbide Jaws",
    hardness: "HRC 56 - 58",
    length: "160 mm (6.25 in)",
    tipType: "Cross-Hatched 0.4mm Pyramid Jaws",
    finish: "Satin Stainless with Gold TC Shanks",
    moq: "30 Pieces",
    description: "Heavy-duty box lock design for suturing fascia and dense tissue. Pyramid-patterned TC gripping surface secures suture needles without slippage.",
    features: ["Multi-step precision ratchet lock", "Cross-serrated TC pads for 2-0 to 4-0 sutures", "100% rust-free passivation test verified"],
  },
  {
    id: "tool-4",
    sku: "HHG-RET-WEI14",
    name: "Weitlaner Self-Retaining Retractor (Sharp)",
    category: "retractors",
    image: "/tools/weitlaner-retractor.jpg",
    material: "Martensitic Stainless Steel AISI 420",
    hardness: "HRC 50 - 52",
    length: "140 mm (5.5 in)",
    tipType: "3 x 4 Sharp Interlocking Prongs",
    finish: "Electro-Polished Satin",
    moq: "20 Pieces",
    description: "Self-retaining cam-ratchet mechanism allows hands-free wound retraction in orthopedic, spinal, and plastic surgical procedures.",
    features: ["Smooth-action self-locking ratchet arc", "3x4 sharp curved prongs provide stable tissue hold", "Certified to EN ISO 13485:2016 standards"],
  },
  {
    id: "tool-5",
    sku: "HHG-LAP-MARY",
    name: "Laparoscopic Maryland Curved Dissector 330mm",
    category: "laparoscopy",
    image: "/tools/laparoscopic-grasper.jpg",
    material: "Medical Grade 316L + PEEK Insulation",
    hardness: "HRC 52",
    length: "330 mm Shaft · 5 mm Diameter",
    tipType: "Curved Double-Action Serrated",
    finish: "High-Dielectric Black Insulation",
    moq: "15 Pieces",
    description: "360-degree rotation fingertip knob with high-frequency monopolar electrosurgical port. Ergonomic carbon-fiber reinforced handle reduces hand fatigue.",
    features: ["Fully detachable 3-piece modular design for CSSD cleaning", "Luer-lock flush port for rapid decontamination", "Standard 4mm HF monopolar pin connection"],
  },
  {
    id: "tool-6",
    sku: "HHG-RON-BONE",
    name: "Stille-Luer Compound Bone Rongeur",
    category: "orthopedic",
    image: "/tools/bone-rongeur.jpg",
    material: "Forged Surgical Alloy Steel",
    hardness: "HRC 54 - 57",
    length: "220 mm (8.75 in)",
    tipType: "Curved Gouge Jaws 8mm Width",
    finish: "Mirror-Polished Pivot with Satin Arms",
    moq: "10 Pieces",
    description: "Double-action compound joint amplifies surgeon hand power by 300% for effortless excision of dense cortical bone and cartilage in orthopedic trauma.",
    features: ["Double leaf spring mechanism for fluid return", "Curved scoop jaws for precise bone nibbling", "Heavy-duty forged hinge screws with lock pins"],
  },
  {
    id: "tool-7",
    sku: "HHG-SCL-BP04",
    name: "Bard-Parker Surgical Scalpel Handle with Micro-Blades",
    category: "scalpels",
    image: "/tools/scalpel-handle.jpg",
    material: "Solid Forged Stainless Steel AISI 316",
    hardness: "HRC 52",
    length: "135 mm (5.3 in)",
    tipType: "Standard #4 Scalpel Fitment",
    finish: "Metric Scale Calibrated Satin Finish",
    moq: "100 Pieces",
    description: "Ergonomic scalpel handle with millimeter graduations etched along the shaft. Accepts standard surgical blades #20 through #25 with quick-release snap fitment.",
    features: ["Precision CNC-machined blade locking slot", "Integrated millimeter rule on handle body", "Autoclave safe with zero distortion"],
  },
  {
    id: "tool-8",
    sku: "HHG-HEM-CRI14",
    name: "Crile Hemostatic Arterial Forceps (Straight)",
    category: "forceps",
    image: "/tools/hemostatic-clamp.jpg",
    material: "German Stainless Steel AISI 420",
    hardness: "HRC 50 - 52",
    length: "140 mm (5.5 in)",
    tipType: "Full-Length Transverse Serrations",
    finish: "Satin Non-Reflective Finish",
    moq: "50 Pieces",
    description: "Designed for clamping blood vessels and controlling bleeding in surgical procedures. Features full-length serrated jaws and 3-step locking ratchet.",
    features: ["Fully serrated jaws clamp securely without slipping", "Three-position positive locking ratchet", "Box-lock joint maintains true alignment"],
  },
];

const CATEGORIES = [
  { id: "all", label: "All Surgical Tools" },
  { id: "scissors", label: "Scissors & Cutting" },
  { id: "forceps", label: "Forceps & Hemostats" },
  { id: "needle-holders", label: "Needle Holders" },
  { id: "scalpels", label: "Scalpels & Blades" },
  { id: "retractors", label: "Retractors & Exposure" },
  { id: "laparoscopy", label: "Laparoscopy 5mm" },
  { id: "orthopedic", label: "Orthopedic & Bone" },
];

export function SurgicalMarketplace() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [materialFilter, setMaterialFilter] = useState("all");
  const [selectedTool, setSelectedTool] = useState<SurgicalTool | null>(null);
  const [rfqCart, setRfqCart] = useState<SurgicalTool[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  const filteredTools = useMemo(() => {
    return TOOLS_DATA.filter((tool) => {
      const matchesCategory =
        selectedCategory === "all" || tool.category === selectedCategory;
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.material.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMaterial =
        materialFilter === "all" ||
        (materialFilter === "tc" && tool.material.toLowerCase().includes("carbide")) ||
        (materialFilter === "steel" && tool.material.toLowerCase().includes("aisi 420")) ||
        (materialFilter === "lap" && tool.category === "laparoscopy");
      return matchesCategory && matchesSearch && matchesMaterial;
    });
  }, [selectedCategory, searchQuery, materialFilter]);

  const addToRfq = (tool: SurgicalTool) => {
    if (!rfqCart.some((item) => item.id === tool.id)) {
      setRfqCart([...rfqCart, tool]);
    }
    setCartOpen(true);
  };

  const removeFromRfq = (id: string) => {
    setRfqCart(rfqCart.filter((item) => item.id !== id));
  };

  /* Shared input focus ring — Ocean */
  const inputCls =
    "focus:outline-none focus:ring-2 focus:ring-[#1b4f6e]/30 focus:border-[#1b4f6e]";

  return (
    /* SKY background (60%) */
    <section id="marketplace" className="relative py-24 sm:py-32 w-full bg-gradient-to-b from-white/60 via-[#eaf4f9]/50 to-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Marketplace Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            {/* Ocean badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf4f9] border border-[#9fcbdb]/50 text-[#1b4f6e] text-xs font-semibold tracking-wider uppercase mb-3">
              <Camera className="h-3.5 w-3.5 text-[#1b4f6e]" />
              Authentic Surgical Instruments Marketplace
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              Original Surgical Tools &amp; <br />
              <span className="bg-gradient-to-r from-[#1b4f6e] to-[#246087] bg-clip-text text-transparent">
                Export Catalog Marketplace.
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Explore authentic photographed surgical instruments manufactured with German-grade stainless steel,
              Tungsten Carbide inserts, and precision box-locks. Add items to your quotation list for wholesale export pricing.
            </p>
          </div>

          {/* RFQ Basket — Ocean structure */}
          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white/85 backdrop-blur-xl border border-[#9fcbdb]/50 shadow-md hover:shadow-xl hover:border-[#1b4f6e]/40 transition-all cursor-pointer flex-shrink-0"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1b4f6e] text-white shadow-xs">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Quote Basket</p>
              <p className="text-sm font-bold text-slate-900">{rfqCart.length} Tools Selected</p>
            </div>
          </button>
        </div>

        {/* Filter Toolbar — white glass on Sky */}
        <div className="p-4 sm:p-6 rounded-2xl bg-white/75 backdrop-blur-xl border border-[#9fcbdb]/40 shadow-sm mb-10 space-y-4">

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools by name (e.g. Metzenbaum, DeBakey, Scalpel), SKU, or material..."
                className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[#f0f8fb] border border-[#9fcbdb]/50 text-sm text-slate-900 placeholder:text-slate-400 ${inputCls}`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Material Selector */}
            <div className="md:col-span-4 relative">
              <select
                value={materialFilter}
                onChange={(e) => setMaterialFilter(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl bg-[#f0f8fb] border border-[#9fcbdb]/50 text-sm text-slate-800 font-medium cursor-pointer ${inputCls}`}
              >
                <option value="all">All Metallurgy &amp; Finishes</option>
                <option value="tc">Tungsten Carbide (TC Inserts / Gold)</option>
                <option value="steel">German AISI 420 Stainless Steel</option>
                <option value="lap">Insulated Laparoscopy (316L)</option>
              </select>
            </div>
          </div>

          {/* Category Tabs — Ocean active, Sky idle */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${selectedCategory === cat.id
                  ? "bg-[#1b4f6e] text-white shadow-sm"
                  : "bg-[#f0f8fb] text-slate-600 hover:bg-[#dff0f7] hover:text-slate-900 border border-[#9fcbdb]/40"
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Tools Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {filteredTools.map((tool, idx) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              /* Tool card — white glass, Ocean hover border */
              className="group relative flex flex-col justify-between rounded-2xl bg-white/85 backdrop-blur-xl border border-[#9fcbdb]/35 p-5 shadow-[0_10px_30px_-5px_rgba(27,79,110,0.07)] hover:shadow-[0_25px_45px_-10px_rgba(27,79,110,0.18)] hover:-translate-y-2 transition-all duration-300"
            >
              <div>
                {/* Photo Container */}
                <div className="relative w-full aspect-square rounded-xl bg-[#eaf4f9]/60 border border-[#9fcbdb]/30 flex items-center justify-center mb-4 overflow-hidden group-hover:border-[#1b4f6e]/30 transition-colors">
                  <Image
                    src={tool.image}
                    alt={tool.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* SKU badge */}
                  <span className="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-white/92 backdrop-blur-xs border border-white/80 px-2 py-0.5 rounded shadow-xs">
                    {tool.sku}
                  </span>
                  {/* MOQ — Ocean badge */}
                  <span className="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider text-[#1b4f6e] bg-[#eaf4f9]/92 backdrop-blur-xs border border-[#9fcbdb]/50 px-2 py-0.5 rounded shadow-xs">
                    {tool.moq}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#1b4f6e] transition-colors mb-2 line-clamp-2">
                  {tool.name}
                </h3>

                {/* Technical Meta Pills */}
                <div className="flex flex-wrap gap-1 mb-2.5">
                  <span className="text-[10px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    {tool.length}
                  </span>
                  {/* Ocean tip type badge */}
                  <span className="text-[10px] font-semibold text-[#1b4f6e] bg-[#eaf4f9] px-2 py-0.5 rounded">
                    {tool.tipType}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {tool.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3.5 border-t border-[#9fcbdb]/25 flex items-center gap-2">
                {/* Ocean secondary */}
                <button
                  onClick={() => setSelectedTool(tool)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-[#eaf4f9] hover:bg-[#dff0f7] text-[#1b4f6e] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Specs</span>
                </button>

                {/* Coral primary CTA */}
                <button
                  onClick={() => addToRfq(tool)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-[#e05c35] hover:bg-[#cc4a28] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add to RFQ</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-16 bg-[#f0f8fb]/60 rounded-2xl border border-[#9fcbdb]/40">
            <p className="text-base font-semibold text-slate-700">No surgical tools match your filter criteria.</p>
            <p className="text-xs text-slate-500 mt-1">Try resetting the category or search keyword.</p>
          </div>
        )}

      </div>

      {/* SPEC SHEET MODAL */}
      <AnimatePresence>
        {selectedTool && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0d2d3f]/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#f0f8fb] p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto border border-[#9fcbdb]/50"
            >
              <button
                onClick={() => setSelectedTool(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#dff0f7] text-slate-400 hover:text-[#1b4f6e] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-full sm:w-56 aspect-square rounded-2xl overflow-hidden bg-white border border-[#9fcbdb]/40 flex-shrink-0">
                  <Image
                    src={selectedTool.image}
                    alt={selectedTool.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 space-y-3">
                  {/* Ocean SKU badge */}
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1b4f6e] px-2.5 py-1 rounded bg-[#eaf4f9] border border-[#9fcbdb]/50">
                    SKU: {selectedTool.sku}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    {selectedTool.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {selectedTool.description}
                  </p>
                </div>
              </div>

              {/* Technical Specifications Table */}
              <div className="mt-6 pt-6 border-t border-[#9fcbdb]/30">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                  Technical Metallurgical Specifications
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  {[
                    { label: "Raw Material", value: selectedTool.material },
                    { label: "Rockwell Hardness", value: selectedTool.hardness },
                    { label: "Overall Length", value: selectedTool.length },
                    { label: "Surface Finish", value: selectedTool.finish },
                  ].map((spec) => (
                    <div key={spec.label} className="p-3 rounded-xl bg-white border border-[#9fcbdb]/30">
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">{spec.label}</span>
                      <span className="font-semibold text-slate-800">{spec.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2">
                  <span className="text-xs font-bold text-slate-800 block">Quality Features:</span>
                  {selectedTool.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      {/* Ocean checkmark */}
                      <CheckCircle className="h-3.5 w-3.5 text-[#1b4f6e] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-[#9fcbdb]/30 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Export MOQ: <strong>{selectedTool.moq}</strong></span>
                  {/* Coral CTA */}
                  <button
                    onClick={() => {
                      addToRfq(selectedTool);
                      setSelectedTool(null);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#e05c35] hover:bg-[#cc4a28] text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
                  >
                    Add Instrument to RFQ List
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RFQ SLIDE-OVER DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-[#0d2d3f]/50 backdrop-blur-xs">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              /* Ocean dark sidebar — 30% structural */
              className="relative w-full max-w-md bg-[#0d2d3f] h-full shadow-2xl p-6 sm:p-8 flex flex-col justify-between overflow-y-auto border-l border-[#1b4f6e]/50"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1b4f6e]/50 pb-4 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">Your RFQ Quotation List</h3>
                    <p className="text-xs text-[#9fcbdb]/60">Selected tools for bulk export pricing</p>
                  </div>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="p-2 rounded-full hover:bg-[#1b4f6e] text-[#9fcbdb] hover:text-white transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {rfqCart.length === 0 ? (
                  <div className="text-center py-16 space-y-3">
                    <FileSpreadsheet className="h-10 w-10 text-[#1b4f6e] mx-auto" />
                    <p className="text-sm font-semibold text-[#9fcbdb]/80">No instruments added yet.</p>
                    <p className="text-xs text-[#9fcbdb]/50">Click &quot;Add to RFQ&quot; on any tool card in the marketplace.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {rfqCart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#1b4f6e]/30 border border-[#246087]/30"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#246087]/50 flex-shrink-0">
                            <Image src={item.image} alt={item.name} width={48} height={48} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white line-clamp-1">{item.name}</p>
                            <p className="text-[10px] text-[#9fcbdb]/60">{item.sku} · {item.moq}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => removeFromRfq(item.id)}
                          className="p-1.5 text-[#9fcbdb]/50 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {rfqCart.length > 0 && (
                <div className="mt-8 pt-6 border-t border-[#1b4f6e]/50 space-y-4">
                  {rfqSubmitted ? (
                    <div className="p-4 rounded-xl bg-emerald-900/40 border border-emerald-700/50 text-emerald-300 text-xs text-center font-medium">
                      ✓ RFQ dispatched to High Health Global Export Desk! Check your email shortly.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs text-[#9fcbdb]/60">
                        Ready to request commercial quotation with FOB Karachi / CIF destination rates?
                      </p>
                      {/* Coral CTA */}
                      <a
                        href="#rfq"
                        onClick={() => setCartOpen(false)}
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#e05c35] hover:bg-[#cc4a28] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all text-center"
                      >
                        <Send className="h-4 w-4" />
                        <span>Proceed to Finalize RFQ Form</span>
                      </a>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

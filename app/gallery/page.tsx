"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Camera, Mic, Film, Layers, ChevronDown } from "lucide-react";
import FadeUp from "@/components/animations/FadeUp";
import SectionHeader from "@/components/ui/SectionHeader";

interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: "bts" | "speaking" | "production";
  imageUrl: string;
  client: string;
  year: string;
  gridSpan: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Brand Photoshoot",
    description: "Behind the scenes managing studio lighting, art directions, and model sets for the Zera Autumn Collection launch campaign.",
    category: "bts",
    imageUrl: "/project-1.png",
    client: "Zera Fashion",
    year: "2025",
    gridSpan: "md:col-span-2 md:row-span-2 min-h-[350px] md:min-h-[640px]"
  },
  {
    id: "2",
    title: "Keynote: Scale Principles",
    description: "Addressing founders and business leaders on scaling regional operations through customer behavior analysis.",
    category: "speaking",
    imageUrl: "/project-1.png",
    client: "South India Business Forum",
    year: "2026",
    gridSpan: "md:col-span-1 md:row-span-2 min-h-[350px] md:min-h-[640px]"
  },
  {
    id: "3",
    title: "FMCG Commercial Shoot",
    description: "Directing the television advertisement commercial set, managing on-screen actors and staging details.",
    category: "production",
    imageUrl: "/project-1.png",
    client: "Unilever",
    year: "2024",
    gridSpan: "md:col-span-1 aspect-square min-h-[280px]"
  },
  {
    id: "4",
    title: "Studio Design Alignment",
    description: "Brainstorming and reviewing digital brand strategies and UX interface designs with the product development team.",
    category: "bts",
    imageUrl: "/project-1.png",
    client: "Megamind Studios",
    year: "2025",
    gridSpan: "md:col-span-1 aspect-square min-h-[280px]"
  },
  {
    id: "6",
    title: "Cinematic Brand Narrative",
    description: "Behind the lens directing a corporate identity narrative film highlighting operations history and leader profiles.",
    category: "production",
    imageUrl: "/project-1.png",
    client: "Manipal Group",
    year: "2025",
    gridSpan: "md:col-span-1 aspect-square min-h-[280px]"
  },
  {
    id: "5",
    title: "AI Automation Summit",
    description: "Discussing AI integrations inside agency workflows, marketing automation, and predictive models.",
    category: "speaking",
    imageUrl: "/project-1.png",
    client: "Google Developers Group",
    year: "2025",
    gridSpan: "md:col-span-2 aspect-[16/10] min-h-[300px]"
  },
  {
    id: "7",
    title: "BTS: TV Commercial Set",
    description: "Collaborative camerawork and lighting configurations on-set during the filming of the TV commercial.",
    category: "bts",
    imageUrl: "/project-1.png",
    client: "Unilever",
    year: "2024",
    gridSpan: "md:col-span-1 aspect-square min-h-[280px]"
  },
  {
    id: "8",
    title: "Founder Strategy Session",
    description: "Directing a closed-door marketing and brand positioning workshop for technology startup founders.",
    category: "speaking",
    imageUrl: "/project-1.png",
    client: "Accelr Workshop",
    year: "2026",
    gridSpan: "md:col-span-1 aspect-square min-h-[280px]"
  },
  {
    id: "9",
    title: "Digital Campaign Launch",
    description: "Directing commercial product showcases and digital ad spots highlighting AI marketing SaaS features.",
    category: "production",
    imageUrl: "/project-1.png",
    client: "Accelr SaaS",
    year: "2025",
    gridSpan: "md:col-span-2 aspect-[16/10] min-h-[300px]"
  },
  {
    id: "10",
    title: "E-Commerce Photography",
    description: "Managing set backdrops, product layouts, and composition angles for an upcoming e-commerce storefront photoshoot.",
    category: "bts",
    imageUrl: "/project-1.png",
    client: "Megamind Studio Set",
    year: "2025",
    gridSpan: "md:col-span-1 aspect-square min-h-[280px]"
  },
  {
    id: "11",
    title: "Creative Pitch Panel",
    description: "Presenting media production strategies and ad placement models to regional enterprise boards.",
    category: "speaking",
    imageUrl: "/project-1.png",
    client: "Megamind Productions",
    year: "2025",
    gridSpan: "md:col-span-1 aspect-square min-h-[280px]"
  },
  {
    id: "12",
    title: "Cinematic Ad Shoot",
    description: "On-set directing the commercial video shoot focusing on digital patient narratives and creative positioning.",
    category: "production",
    imageUrl: "/project-1.png",
    client: "Manipal Healthcare",
    year: "2025",
    gridSpan: "md:col-span-1 aspect-square min-h-[280px]"
  }
];

const categories = [
  { id: "all", name: "All Exhibition", icon: Layers },
  { id: "bts", name: "BTS Focus", icon: Camera },
  { id: "speaking", name: "Speaking Events", icon: Mic },
  { id: "production", name: "Ad Campaigns", icon: Film }
] as const;

type CategoryFilter = "all" | GalleryItem["category"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    document.title = "Gallery | Vishnu Pradeep - Marketer & Creative Strategist";
  }, []);

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  return (
    <main className="bg-brand-black min-h-screen relative overflow-hidden pb-24">
      {/* Premium Ambient Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:50px] pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] w-[50vw] h-[50vw] bg-brand-red/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40vw] h-[40vw] bg-brand-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

      {/* Header Section */}
      <section className="pt-32 pb-12 px-6 lg:px-20 container mx-auto">
        <div className="max-w-3xl">
          <SectionHeader
            overline="EXHIBITION & MEDIA"
            headline="Frames from the field."
            subcopy="An editorial bento gallery documenting speaking panels, ad campaigns, and behind-the-scenes sets. Hover to preview details."
          />
        </div>
      </section>

      {/* Categories Filtering Nav */}
      <section className="px-6 lg:px-20 container mx-auto mb-10">
        <FadeUp delay={0.1}>
          {/* Desktop Categories Tab Bar (hidden on mobile) */}
          <div className="hidden md:flex flex-wrap gap-2 border-b border-brand-white/10 pb-5">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest px-5 py-3 transition-colors duration-300 rounded-none cursor-pointer ${isActive ? "text-brand-white font-medium" : "text-brand-white/50 hover:text-brand-white"
                    }`}
                >
                  <Icon size={13} className={isActive ? "text-brand-red" : "text-brand-white/40"} />
                  <span>{cat.name}</span>

                  {isActive && (
                    <motion.div
                      layoutId="active-gallery-tab"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-red"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Categories Dropdown Custom Menu (hidden on desktop) */}
          <div className="block md:hidden relative w-full mb-6 z-30">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center justify-between w-full border border-brand-white/10 bg-brand-card px-5 py-4 text-brand-white hover:border-brand-red/30 transition-all duration-300 relative rounded-none cursor-pointer"
            >
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest">
                {(() => {
                  const currentCat = categories.find(c => c.id === activeCategory);
                  const ActiveIcon = currentCat ? currentCat.icon : Layers;
                  return (
                    <>
                      <ActiveIcon size={13} className="text-brand-red animate-pulse" />
                      <span>{currentCat ? currentCat.name : "All Exhibition"}</span>
                    </>
                  );
                })()}
              </div>
              <ChevronDown size={14} className={`text-brand-white/40 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 right-0 mt-2 border border-brand-white/10 bg-brand-card/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-40 rounded-none"
                >
                  {categories.map((cat) => {
                    const CatIcon = cat.icon;
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setDropdownOpen(false);
                        }}
                        className={`flex items-center gap-3 w-full text-left px-5 py-3.5 border-b border-brand-white/5 last:border-b-0 transition-colors cursor-pointer font-mono text-[11px] uppercase tracking-widest ${isActive ? "text-brand-white bg-brand-white/[0.03]" : "text-brand-white/50 hover:text-brand-white"
                          }`}
                      >
                        <CatIcon size={12} className={isActive ? "text-brand-red" : "text-brand-white/30"} />
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </FadeUp>
      </section>

      {/* Bento Editorial Photography Grid */}
      <section className="px-6 lg:px-20 container mx-auto">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                key={item.id}
                className={`group relative overflow-hidden border border-brand-white/10 hover:border-brand-red/45 transition-all duration-500 cursor-pointer flex flex-col justify-end ${item.gridSpan}`}
                onClick={() => setSelectedItem(item)}
              >
                {/* Full-bleed Photo */}
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Dark vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500 z-10" />

                {/* Hover Action Badge */}
                <div className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-brand-black/80 border border-brand-white/10 flex items-center justify-center text-brand-white/60 group-hover:text-brand-red group-hover:border-brand-red/30 transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-[-5px] group-hover:translate-y-0 group-hover:scale-105">
                  <ArrowUpRight size={15} />
                </div>

                {/* Overlaid Grid Info */}
                <div className="p-6 relative z-20 w-full flex flex-col justify-end">
                  {/* Category tag */}
                  <span className="font-mono text-brand-red text-[9px] uppercase tracking-widest block mb-1">
                    {item.category === "bts" ? "Behind the Scenes" : item.category === "speaking" ? "Stage & Panel" : "Production"}
                  </span>

                  {/* Title */}
                  <h3 className="font-display font-medium text-brand-white text-[18px] md:text-[20px] leading-tight group-hover:text-brand-red transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Expandable Meta footer */}
                  <div className="max-h-0 group-hover:max-h-12 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden mt-0 group-hover:mt-2">
                    <div className="flex items-center justify-between pt-2 border-t border-brand-white/10 font-mono text-[9px] text-brand-white/40">
                      <span>Client: {item.client}</span>
                      <span>{item.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/95 backdrop-blur-md p-4 sm:p-6 md:p-10"
            onClick={() => setSelectedItem(null)}
          >
            {/* Modal Container Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-5xl w-full bg-brand-card border border-brand-white/10 rounded-none overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button top-right */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-50 w-10 h-10 bg-brand-black/75 border border-brand-white/10 flex items-center justify-center text-brand-white hover:text-brand-red hover:rotate-90 transition-all duration-300 rounded-none cursor-pointer"
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Media Image Panel */}
                <div className="lg:col-span-8 relative aspect-[4/3] lg:aspect-auto min-h-[300px] lg:min-h-[500px] bg-brand-black flex items-center justify-center">
                  <Image
                    src={selectedItem.imageUrl}
                    alt={selectedItem.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-contain p-4 lg:p-8"
                  />
                </div>

                {/* Sidebar details panel */}
                <div className="lg:col-span-4 bg-[#1b1b1b] p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-brand-white/10">
                  <div>
                    {/* Header Row */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-brand-red text-[11px] uppercase tracking-widest">
                        {selectedItem.category === "bts" ? "Behind the Scenes" : selectedItem.category === "speaking" ? "Stage & Panel" : "Production"}
                      </span>
                      <span className="font-mono text-brand-white/40 text-[11px]">{selectedItem.year}</span>
                    </div>

                    <h2 className="font-display font-medium text-brand-white text-2xl mb-4 leading-tight">
                      {selectedItem.title}
                    </h2>

                    <p className="font-body font-light text-brand-white/60 text-[15px] leading-relaxed mb-6">
                      {selectedItem.description}
                    </p>
                  </div>

                  {/* Sidebar Metadata details list */}
                  <div className="space-y-4 pt-6 border-t border-brand-white/10">
                    <div className="flex justify-between font-mono text-[12px]">
                      <span className="text-brand-white/30">Client Partner</span>
                      <span className="text-brand-white/80 font-medium">{selectedItem.client}</span>
                    </div>
                    <div className="flex justify-between font-mono text-[12px]">
                      <span className="text-brand-white/30">Engagement Year</span>
                      <span className="text-brand-white/80 font-medium">{selectedItem.year}</span>
                    </div>

                    <button
                      onClick={() => setSelectedItem(null)}
                      className="w-full mt-4 bg-brand-white/[0.03] hover:bg-brand-red hover:text-brand-white border border-brand-white/10 hover:border-brand-red transition-all duration-300 py-3 text-brand-white/70 font-mono text-[12px] uppercase tracking-widest cursor-pointer"
                    >
                      Return to Exhibition
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

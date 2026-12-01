import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Package } from "lucide-react";
import CTASection from "@/components/CTASection";
import { productCategories } from "@/lib/products";
import { SeafoodIcon } from "@/components/SeafoodIcons";

const categoryImages: Record<string, { src: string; alt: string }[]> = {
  "white-fish": [
    { src: "/images/products/hake-fillets-pack.jpg", alt: "GSA Ocean Products hake fillets 500g" },
    { src: "/images/products/baby-hake-pack.jpg", alt: "GSA Ocean Products baby hake 800g" },
  ],
  "cephalopods": [
    { src: "/images/products/calamari-tubes-pack.jpg", alt: "GSA Ocean Products calamari tubes and tentacles 500g" },
    { src: "/images/products/octopus-pack.jpg", alt: "GSA Ocean Products octopus 1kg" },
    { src: "/images/products/calamari-cooked.jpg", alt: "Cooked calamari tubes and tentacles" },
  ],
  "crustaceans": [
    { src: "/images/products/prawn-tails-pack.jpg", alt: "GSA Ocean Products wild Argentinian prawn tails 400g" },
  ],
  "large-pelagics": [
    { src: "/images/products/tuna-steaks-pack.jpg", alt: "GSA Ocean Products tuna steaks 1kg" },
  ],
  "other-fish": [
    { src: "/images/products/braai-snoek-pack.jpg", alt: "GSA Ocean Products braai snoek 700g" },
    { src: "/images/products/snoek-portions-pack.jpg", alt: "GSA Ocean Products pan fry snoek portions 400g" },
    { src: "/images/products/john-dory-fillets-pack.jpg", alt: "GSA Ocean Products John Dory fillets 500g" },
    { src: "/images/products/gurnard-fillets-pack.jpg", alt: "GSA Ocean Products gurnard fillets 500g" },
    { src: "/images/products/snoek-grilled.jpg", alt: "Grilled snoek with peppers and lemon" },
    { src: "/images/products/snoek-pan-fried.jpg", alt: "Pan fried snoek portions" },
  ],
};

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return productCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = productCategories.find((c) => c.slug === category);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: `${cat.name}: Seafood Products`,
    description: `GSA Traders supplies ${cat.name.toLowerCase()} to wholesale, restaurant, retail, and export buyers. Processed in Cape Town with cold-chain delivery. ${cat.description}`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = productCategories.find((c) => c.slug === category);
  if (!cat) notFound();

  const otherCategories = productCategories.filter((c) => c.slug !== category).slice(0, 4);
  const [categoryLead, ...categoryHighlight] = cat.name.split(" ");

  return (
    <>
      {/* ─── PAGE HERO ─── */}
      <section className="pt-32 pb-28 md:pb-32 bg-[#0D1F3C] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "48px 48px" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-[#93C4E0] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            All products
          </Link>
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
              <SeafoodIcon type={cat.icon} size={32} className="text-[#93C4E0]" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#93C4E0] mb-2">
                Product Category
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-3">
                {categoryLead}{categoryHighlight.length > 0 && <> <span className="text-[#93C4E0]">{categoryHighlight.join(" ")}</span></>}
              </h1>
              <p className="text-lg text-white/65 leading-relaxed max-w-2xl">
                {cat.description}
              </p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 96" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12 md:h-20">
            <path d="M0 56C240 8 420 8 600 40C780 72 960 88 1140 56C1260 36 1360 16 1440 24V96H0Z" fill="#EBF5FB" />
          </svg>
        </div>
      </section>

      {/* ─── AVAILABILITY NOTICE ─── */}
      <div className="bg-[#EBF5FB] border-b border-[#C8E4F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <p className="text-sm text-[#0D1F3C]/60 text-center">
            <strong className="text-[#1A5276] font-semibold">Availability note:</strong>{" "}
            Species availability, grading, and packaging specifications may vary. Contact our sales team for current stock.
          </p>
        </div>
      </div>

      {/* ─── PRODUCTS TABLE ─── */}
      <section className="py-16 md:py-20 bg-[#FAFCFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0D1F3C]">
                {cat.products.length} species available
              </h2>
              <p className="text-sm text-[#0D1F3C]/50 mt-1">
                Contact us to confirm current stock, preferred packaging, and pricing.
              </p>
            </div>
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D1F3C] text-white text-sm font-semibold rounded-xl hover:bg-[#1A5276] transition-colors"
            >
              Enquire now
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="bg-white rounded-3xl border border-[#EBF5FB] overflow-hidden shadow-[0_2px_16px_rgba(13,31,60,0.06)]">
            {/* Table header */}
            <div className="hidden md:grid grid-cols-[2fr_2fr_2fr_2fr] gap-4 px-6 py-3.5 bg-[#0D1F3C] text-xs font-semibold tracking-widest uppercase text-white/60">
              <span>Common Name</span>
              <span>Scientific Name</span>
              <span>Packaging Options</span>
              <span>Grading</span>
            </div>

            {/* Rows */}
            <div className="divide-y divide-[#EBF5FB]">
              {cat.products.map((product, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 md:grid-cols-[2fr_2fr_2fr_2fr] gap-2 md:gap-4 px-6 py-4 hover:bg-[#FAFCFE] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EBF5FB] flex items-center justify-center flex-shrink-0">
                      <Package size={13} className="text-[#2980B9]" />
                    </div>
                    <span className="font-semibold text-sm text-[#0D1F3C]">{product.name}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0D1F3C]/50 italic md:block">
                      <span className="md:hidden text-[10px] text-[#2980B9] font-medium not-italic uppercase tracking-wider mr-1">Scientific: </span>
                      {product.scientificName ?? "—"}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0D1F3C]/70 md:block">
                      <span className="md:hidden text-[10px] text-[#2980B9] font-medium uppercase tracking-wider mr-1">Packaging: </span>
                      {product.packaging ?? "Contact for details"}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0D1F3C]/70 md:block">
                      <span className="md:hidden text-[10px] text-[#2980B9] font-medium uppercase tracking-wider mr-1">Grading: </span>
                      {product.grading ?? "Contact for details"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mt-6 p-4 rounded-2xl bg-[#EBF5FB] border border-[#D6EBF7]">
            <p className="text-xs text-[#0D1F3C]/55 leading-relaxed">
              <strong className="text-[#1A5276]">Note:</strong> The above information is indicative. Grading and packaging are subject to availability and can be customised to buyer specification. WR = Whole Round · H&G = Head & Gutted · IQF = Individually Quick Frozen. Contact our sales team for current pricing, pack sizes, and delivery options.
            </p>
          </div>
        </div>
      </section>

      {/* ─── PRODUCT IMAGES ─── */}
      {categoryImages[category] && (
        <section className="py-14 bg-white border-t border-[#EBF5FB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2980B9] mb-6">
              Product examples
            </p>
            <div className={`grid gap-4 ${categoryImages[category].length === 1 ? "grid-cols-1 max-w-sm" : categoryImages[category].length === 2 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"}`}>
              {categoryImages[category].map((img) => (
                <div key={img.src} className="relative aspect-square rounded-3xl overflow-hidden bg-[#EBF5FB]">
                  <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 50vw, 33vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── MORE CATEGORIES ─── */}
      <section className="py-16 bg-white border-t border-[#EBF5FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-[#0D1F3C]">Other categories</h2>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#2980B9] hover:text-[#1A5276] inline-flex items-center gap-1.5 transition-colors"
            >
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {otherCategories.map((oc) => (
              <Link
                key={oc.slug}
                href={`/products/${oc.slug}`}
                className="group flex items-center gap-3 p-4 rounded-2xl bg-[#FAFCFE] border border-[#EBF5FB] hover:border-[#93C4E0] hover:bg-white transition-all"
              >
                <div className="w-8 h-8 rounded-xl bg-[#EBF5FB] flex items-center justify-center flex-shrink-0 group-hover:bg-[#D6EBF7] transition-colors">
                  <SeafoodIcon type={oc.icon} size={18} className="text-[#1A5276]" />
                </div>
                <span className="text-sm font-semibold text-[#0D1F3C] group-hover:text-[#1A5276] transition-colors leading-tight">
                  {oc.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Enquire about ${cat.name}`}
        body="Contact our sales team to confirm current stock, volumes, grading, pack sizes, and delivery for local and export orders."
        primaryLabel="Speak to sales"
        primaryHref="/contact"
        secondaryLabel="Request product list"
        secondaryHref="/contact?reason=catalogue"
        variant="navy"
      />
    </>
  );
}

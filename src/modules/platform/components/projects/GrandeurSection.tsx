import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { PROJECT_CHAPTERS, GRANDEUR_PRICING } from "@/data/projects-data";
import grandeurFront from "@/assets/photo-grandeur-front.jpg";
import grandeurLiving from "@/assets/photo-grandeur-living.jpg";
import grandeurBedroom from "@/assets/photo-grandeur-bedroom.jpg";
import grandeurKitchen from "@/assets/photo-grandeur-kitchen.jpg";
import grandeurBath from "@/assets/photo-grandeur-bath.jpg";
import grandeurAngle from "@/assets/photo-grandeur-angle.jpg";

const grandeur = PROJECT_CHAPTERS.find((c) => c.id === "grandeur")!;

const GALLERY = [
  { src: grandeurFront, label: "Street elevation" },
  { src: grandeurLiving, label: "Double-height living" },
  { src: grandeurBedroom, label: "Master bedroom" },
  { src: grandeurKitchen, label: "Kitchen" },
  { src: grandeurBath, label: "Bathroom" },
  { src: grandeurAngle, label: "Corner view" },
];

const SLIDE_MS = 4500;

const GrandeurSection = () => {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setSlide((s) => (s + 1) % GALLERY.length),
      SLIDE_MS,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="grandeur"
      className="mx-auto max-w-[1168px] scroll-mt-24 px-4 pt-2 pb-10 sm:px-6 lg:px-0"
    >
      <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white ring-1 ring-forest-700/[.08] shadow-[0_24px_60px_rgba(18,51,23,.08)] lg:grid-cols-[1.05fr_1.1fr]">
        <div className="relative p-7 sm:p-12 lg:px-[52px] lg:py-[58px]">
          <div className="mb-[18px] flex items-center gap-4">
            <div className="relative h-12 w-[88px] border-b-2 border-gold-500">
              <span className="absolute -bottom-[7px] left-[30px] h-3.5 w-3.5 rounded-full bg-gold-400 shadow-[0_0_12px_rgba(233,169,29,.8)]" />
              <span className="absolute top-0 left-0 text-[9.5px] font-bold tracking-[0.18em] text-gold-600">
                {grandeur.sunLabel}
              </span>
            </div>
            <div className="text-xs font-bold tracking-[0.2em] text-gold-600">
              {grandeur.chapter}
            </div>
          </div>
          <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-flame-500 px-[15px] py-[7px] text-[11px] font-bold tracking-[0.12em] text-white">
            <span className="h-[7px] w-[7px] rounded-full bg-white" />
            {grandeur.badge}
          </div>
          <h2 className="text-[clamp(32px,4vw,44px)] leading-[1.1] font-bold text-ink-900">
            {grandeur.name}
          </h2>
          <div className="mt-2 text-[17px] font-semibold text-gold-500 italic">
            {grandeur.tagline}
          </div>
          <p className="my-5 text-[15px] leading-[1.85] text-ink-500">
            {grandeur.description}
          </p>
          <div className="mb-6 flex flex-wrap gap-2.5">
            {grandeur.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-forest-700/20 px-4 py-2 text-[12.5px] text-ink-600"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mb-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {GRANDEUR_PRICING.map((option) => (
              <div
                key={option.id}
                className="rounded-2xl border border-gold-500/30 bg-cream-50 px-5 py-4"
              >
                <div className="text-[10.5px] font-bold tracking-[0.22em] text-gold-600">
                  {option.label}
                </div>
                <div className="mt-1.5 text-[30px] font-bold text-ink-900">
                  {option.price}
                </div>
                <div className="text-xs text-ink-400">{option.note}</div>
                <div className="mt-3 border-t border-gold-500/20 pt-3 text-[12.5px] leading-[1.8] text-ink-500">
                  {option.planLines.map((line) => (
                    <div key={line}>· {line}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              to="/contact?interest=grandeur"
              className="rounded-full bg-gradient-to-br from-gold-300 to-gold-400 px-[30px] py-[15px] text-center text-[14.5px] font-bold text-forest-700"
            >
              Book a viewing →
            </Link>
            <Link
              to="/contact?interest=grandeur"
              className="rounded-full border-[1.5px] border-forest-700/30 px-[30px] py-[15px] text-center text-[14.5px] font-semibold text-forest-700"
            >
              Request floor plans
            </Link>
          </div>
        </div>

        {/* 3D views: the gallery rotates through exterior and interiors */}
        <div className="relative min-h-[340px] sm:min-h-[460px] lg:min-h-[680px]">
          {GALLERY.map((item, i) => (
            <img
              key={item.src}
              loading="lazy"
              decoding="async"
              src={item.src}
              alt={i === slide ? `Grandeur Jahi: ${item.label}` : ""}
              aria-hidden={i !== slide}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1100ms]",
                i === slide ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
          <div className="absolute top-[22px] right-[22px] rounded-[14px] bg-white/[.94] px-[18px] py-3 text-[12.5px] font-bold text-forest-700 shadow-[0_12px_30px_rgba(8,24,12,.3)]">
            ◔ 3D interiors · artist's impression
          </div>
          <div className="absolute bottom-5 left-5 rounded-full bg-forest-950/60 px-4 py-2 text-[11.5px] font-semibold text-white backdrop-blur-[6px]">
            {GALLERY[slide].label}
          </div>
          <div className="absolute right-5 bottom-6 flex gap-1.5">
            {GALLERY.map((item, i) => (
              <span
                key={item.src}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === slide ? "w-5 bg-gold-300" : "w-1.5 bg-white/60",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrandeurSection;

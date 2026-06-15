"use client";

import { Star, MapPin } from "lucide-react";
import { Pension } from "@/lib/types";

interface PensionCardProps {
  pension: Pension;
  onClick: () => void;
}

export function PensionCard({ pension, onClick }: PensionCardProps) {
  const hasKTO = pension.certifications.length > 0;

  return (
    <div
      onClick={onClick}
      className="pension-card group cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-sm"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
        <img
          src={pension.image}
          alt={pension.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {hasKTO && (
          <div className="absolute left-3 top-3">
            <span className="kto-badge">KTO 인증</span>
          </div>
        )}
        <div className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur">
          {pension.priceRange}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-[17px] leading-tight tracking-[-0.2px] text-[var(--text)]">
              {pension.name}
            </h3>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {pension.region}
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm font-semibold text-[var(--accent)]">
            <Star className="h-4 w-4 fill-current" /> {pension.rating}
          </div>
        </div>

        <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-snug text-[var(--text-muted)]">
          {pension.shortDesc}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {pension.specialTags.slice(0, 4).map((tag) => (
            <span key={tag} className="tag text-[11px]">
              {tag}
            </span>
          ))}
          {pension.specialTags.length > 4 && (
            <span className="tag text-[11px] opacity-70">+{pension.specialTags.length - 4}</span>
          )}
        </div>

        {pension.certifications.length > 0 && (
          <div className="mt-2 text-[11px] text-[var(--accent)] font-medium">
            {pension.certifications.join(" · ")}
          </div>
        )}
      </div>
    </div>
  );
}

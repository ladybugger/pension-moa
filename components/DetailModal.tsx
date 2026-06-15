"use client";

import { useState } from "react";
import { X, Star, MapPin, Phone, ExternalLink } from "lucide-react";
import { Pension } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";

interface DetailModalProps {
  pension: Pension | null;
  onClose: () => void;
  onOpenMap?: (p: Pension) => void;
}

export function DetailModal({ pension, onClose, onOpenMap }: DetailModalProps) {
  const [imgIndex, setImgIndex] = useState(0);

  if (!pension) return null;

  const imgs = pension.images.length > 0 ? pension.images : [pension.image];

  const handleContact = () => {
    if (pension.contact?.tel) {
      window.open(`tel:${pension.contact.tel}`);
    } else {
      alert("연락처 정보가 준비 중입니다. (데모)");
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          {/* Image gallery */}
          <div className="relative h-72 bg-zinc-900 sm:h-96">
            <img
              src={imgs[imgIndex]}
              alt={pension.name}
              className="h-full w-full object-cover"
            />
            {imgs.length > 1 && (
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {imgs.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${i === imgIndex ? "w-6 bg-white" : "w-2 bg-white/60"}`}
                  />
                ))}
              </div>
            )}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white backdrop-blur hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
            {pension.certifications.length > 0 && (
              <div className="absolute left-4 top-4">
                <span className="kto-badge text-sm px-3 py-0.5">KTO 인증</span>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div>
                <h2 className="text-3xl font-semibold tracking-tighter">{pension.name}</h2>
                <div className="mt-1 flex items-center gap-2 text-[var(--text-muted)]">
                  <MapPin className="h-4 w-4" /> {pension.region} · {pension.address}
                </div>
              </div>
              <div className="flex items-center gap-2 text-lg font-semibold text-[var(--accent)]">
                <Star className="h-5 w-5 fill-current" /> {pension.rating}
              </div>
            </div>

            <div className="mt-1 text-xl font-medium text-[var(--accent)]">{pension.priceRange}</div>

            {/* KTO badges */}
            {pension.certifications.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {pension.certifications.map((c, i) => (
                  <span key={i} className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-0.5 text-xs font-semibold text-[var(--accent)]">
                    {c}
                  </span>
                ))}
                <span className="text-xs text-[var(--text-muted)] self-center">· {pension.source}</span>
              </div>
            )}

            <p className="mt-5 text-[15px] leading-relaxed text-[var(--text)]">{pension.description}</p>

            {/* Tags & Amenities */}
            <div className="mt-6">
              <div className="mb-2 text-xs font-semibold tracking-[0.5px] text-[var(--text-muted)]">특별한 점</div>
              <div className="flex flex-wrap gap-1.5">
                {pension.specialTags.map((t) => (
                  <span key={t} className="tag px-3 py-1 text-sm">{t}</span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 text-xs font-semibold tracking-[0.5px] text-[var(--text-muted)]">편의시설</div>
              <div className="flex flex-wrap gap-2 text-sm">
                {pension.amenities.map((a, idx) => (
                  <span key={idx} className="rounded-lg bg-[var(--tag-bg)] px-3 py-1">{a}</span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row">
              <button
                onClick={handleContact}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] py-3.5 font-semibold text-white active:bg-[#0C5F59]"
              >
                <Phone className="h-4 w-4" /> 예약 문의하기 (데모)
              </button>

              {pension.contact?.site && (
                <a
                  href={pension.contact.site}
                  target="_blank"
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[var(--border)] py-3.5 font-semibold hover:bg-white"
                >
                  공식 사이트 <ExternalLink className="h-4 w-4" />
                </a>
              )}

              <button
                onClick={() => onOpenMap?.(pension)}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[var(--border)] py-3.5 font-semibold hover:bg-white"
              >
                지도에서 보기
              </button>
            </div>

            <div className="mt-4 text-center text-[11px] text-[var(--text-muted)]">
              한국관광공사 데이터 기반 큐레이션 · 실제 예약은 업소에 직접 문의하세요
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

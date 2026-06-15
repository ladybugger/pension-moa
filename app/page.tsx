"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Search, Map, X, ArrowUpDown, Filter } from "lucide-react";
import { pensions as allPensions } from "@/lib/pensions";
import { Pension, ALL_SPECIAL_TAGS, REGIONS } from "@/lib/types";
import { PensionCard } from "@/components/PensionCard";
import { DetailModal } from "@/components/DetailModal";
import { toast } from "sonner";

// Leaflet map must be dynamically imported (no SSR / window)
const MapView = dynamic(
  () => import("@/components/MapView").then((mod) => mod.MapView),
  { ssr: false, loading: () => <div className="h-[520px] w-full rounded-2xl border bg-[#E8E4D9] flex items-center justify-center text-sm text-[var(--text-muted)]">지도 로딩 중...</div> }
);

type ViewMode = "grid" | "map";

export default function PensionMoa() {
  const [query, setQuery] = useState("");
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(60); // in 만원
  const [sortMode, setSortMode] = useState<"recommended" | "price-low" | "price-high" | "rating">("recommended");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const [selectedPension, setSelectedPension] = useState<Pension | null>(null);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [mapModalPensions, setMapModalPensions] = useState<Pension[]>([]);

  // Filtering + sorting
  const filtered = useMemo(() => {
    let result = allPensions.filter((p) => {
      // keyword
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.region.toLowerCase().includes(query.toLowerCase()) ||
        p.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());

      // region (first part e.g. "강원")
      const regionKey = p.region.split(" ")[0];
      const matchesRegion = selectedRegions.length === 0 || selectedRegions.includes(regionKey);

      // tags
      const matchesTags = selectedTags.length === 0 || selectedTags.every((t) => p.specialTags.includes(t as any));

      // price (rough parse "25~42만 원" → max)
      const priceMatch = p.priceRange.match(/(\d+)~/);
      const pMax = priceMatch ? parseInt(priceMatch[1]) : 30;
      const matchesPrice = pMax <= maxPrice;

      return matchesQuery && matchesRegion && matchesTags && matchesPrice;
    });

    // sort
    if (sortMode === "price-low") {
      result = [...result].sort((a, b) => {
        const pa = parseInt(a.priceRange.match(/(\d+)~/)?.[1] || "30");
        const pb = parseInt(b.priceRange.match(/(\d+)~/)?.[1] || "30");
        return pa - pb;
      });
    } else if (sortMode === "price-high") {
      result = [...result].sort((a, b) => {
        const pa = parseInt(a.priceRange.match(/(\d+)~/)?.[1] || "30");
        const pb = parseInt(b.priceRange.match(/(\d+)~/)?.[1] || "30");
        return pb - pa;
      });
    } else if (sortMode === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else {
      // recommended: KTO cert first, then rating
      result = [...result].sort((a, b) => {
        const aK = a.certifications.length > 0 ? 1 : 0;
        const bK = b.certifications.length > 0 ? 1 : 0;
        if (aK !== bK) return bK - aK;
        return b.rating - a.rating;
      });
    }

    return result;
  }, [query, selectedRegions, selectedTags, maxPrice, sortMode]);

  const toggleRegion = (r: string) => {
    setSelectedRegions((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]
    );
  };

  const toggleTag = (t: string) => {
    setSelectedTags((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedRegions([]);
    setSelectedTags([]);
    setMaxPrice(60);
    setSortMode("recommended");
  };

  const openDetail = (p: Pension) => {
    setSelectedPension(p);
    setMapModalOpen(false); // close map if open
  };

  const closeDetail = () => setSelectedPension(null);

  const openMapForPension = (p: Pension) => {
    setMapModalPensions([p]);
    setMapModalOpen(true);
    setSelectedPension(null);
  };

  const openFullMap = () => {
    setMapModalPensions(filtered.length > 0 ? filtered : allPensions);
    setMapModalOpen(true);
  };

  const handleMapSelect = (p: Pension) => {
    setMapModalOpen(false);
    setTimeout(() => openDetail(p), 120);
  };

  const hasActiveFilter =
    query || selectedRegions.length > 0 || selectedTags.length > 0 || maxPrice < 60 || sortMode !== "recommended";

  return (
    <div className="min-h-screen bg-[#F8F7F4]">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#F8F7F4]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-white font-bold tracking-tighter">펜</div>
            <div>
              <div className="text-xl font-semibold tracking-[-1.2px]">펜션모아</div>
              <div className="text-[10px] -mt-1 text-[var(--text-muted)]">KOREA TOURISM ORGANIZATION</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="hidden text-[var(--text-muted)] md:block">한국관광공사 인증·소개 중심의 특별한 펜션</div>
            <button
              onClick={openFullMap}
              className="flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium hover:bg-white active:bg-zinc-100"
            >
              <Map className="h-4 w-4" /> 전체 지도 보기
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-8">
        <div className="max-w-2xl">
          <div className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-[1px] text-[var(--accent)] border border-[var(--border)]">
            한국관광공사 세이프스테이 · 품질인증 우선
          </div>
          <h1 className="mt-4 text-6xl font-semibold tracking-[-3.6px] leading-[1.05]">
            특별한 여행을 위한<br />특별한 숙소
          </h1>
          <p className="mt-4 max-w-md text-xl text-[var(--text-muted)]">
            독채, 프라이빗 풀, 한옥, 오션뷰 —<br /> 진짜 기억에 남는 펜션만 엄선했습니다.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="sticky top-[57px] z-30 border-y border-[var(--border)] bg-[#F8F7F4]/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-[var(--text-muted)]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="펜션 이름, 지역, 키워드 검색 (예: 풀빌라, 경주, 오션뷰)"
                className="w-full rounded-2xl border border-[var(--border)] bg-white pl-11 py-3 text-base placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
            </div>

            {/* Sort + View */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-white p-1 text-sm">
                <ArrowUpDown className="ml-2 h-4 w-4 text-[var(--text-muted)]" />
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as any)}
                  className="bg-transparent pr-3 focus:outline-none"
                >
                  <option value="recommended">추천순 (KTO 우선)</option>
                  <option value="rating">평점 높은순</option>
                  <option value="price-low">가격 낮은순</option>
                  <option value="price-high">가격 높은순</option>
                </select>
              </div>

              <button
                onClick={() => setViewMode(viewMode === "grid" ? "map" : "grid")}
                className="flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium"
              >
                {viewMode === "grid" ? <Map className="h-4 w-4" /> : <Filter className="h-4 w-4" />}
                {viewMode === "grid" ? "지도로 보기" : "그리드로 보기"}
              </button>

              {hasActiveFilter && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 rounded-2xl border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  <X className="h-3.5 w-3.5" /> 초기화
                </button>
              )}
            </div>
          </div>

          {/* Filters row */}
          <div className="mt-4">
            {/* Regions */}
            <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <span className="text-xs font-semibold tracking-widest text-[var(--text-muted)] mr-1">지역</span>
              {REGIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => toggleRegion(r)}
                  className={`filter-chip rounded-2xl border px-3.5 py-1 text-sm ${selectedRegions.includes(r) ? "active border-[var(--accent)]" : "border-[var(--border)] bg-white"}`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Special Tags */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <span className="text-xs font-semibold tracking-widest text-[var(--text-muted)] mr-1">특별함</span>
              {ALL_SPECIAL_TAGS.map((t) => (
                <button
                  key={t}
                  onClick={() => toggleTag(t)}
                  className={`filter-chip rounded-2xl border px-3 py-1 text-xs ${selectedTags.includes(t) ? "active border-[var(--accent)]" : "border-[var(--border)] bg-white"}`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Price slider */}
            <div className="mt-3 flex items-center gap-3 text-sm">
              <span className="text-xs font-semibold tracking-widest text-[var(--text-muted)]">최대 가격</span>
              <input
                type="range"
                min={10}
                max={70}
                step={1}
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-48 accent-[var(--accent)]"
              />
              <span className="tabular-nums font-medium">{maxPrice}만 원 이하</span>
              <span className="text-xs text-[var(--text-muted)]">(대략적인 1박 기준)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Results header */}
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-4 flex items-baseline justify-between">
        <div>
          <span className="text-3xl font-semibold tracking-[-1px]">{filtered.length}</span>
          <span className="ml-1.5 text-xl text-[var(--text-muted)]">곳의 특별한 펜션</span>
        </div>
        <button
          onClick={openFullMap}
          className="hidden items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-[var(--border)] lg:flex hover:bg-zinc-50"
        >
          <Map className="h-4 w-4" /> 지도에서 {filtered.length}곳 모두 보기
        </button>
      </div>

      {/* Main content: Grid or inline map */}
      {viewMode === "grid" ? (
        <div className="mx-auto max-w-7xl px-6 pb-20">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border bg-white py-16 text-center">
              <p className="text-[var(--text-muted)]">조건에 맞는 펜션이 없습니다. 필터를 조정해 보세요.</p>
              <button onClick={clearFilters} className="mt-4 text-sm underline">모든 필터 초기화</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <PensionCard key={p.id} pension={p} onClick={() => openDetail(p)} />
              ))}
            </div>
          )}

          {/* Inline map teaser */}
          <div className="mt-10 rounded-3xl border bg-white p-6">
            <div className="mb-3 flex items-center justify-between">
              <div className="font-semibold">지도로 위치 확인하기</div>
              <button onClick={openFullMap} className="text-sm text-[var(--accent)] hover:underline">전체 지도 열기 →</button>
            </div>
            <div className="text-xs text-[var(--text-muted)] mb-3">현재 필터된 {filtered.length}개 펜션 위치</div>
            <div onClick={openFullMap} className="cursor-pointer overflow-hidden rounded-2xl border">
              <MapView pensions={filtered.slice(0, 12)} onPensionSelect={openDetail} />
            </div>
          </div>
        </div>
      ) : (
        /* Full width map view */
        <div className="mx-auto max-w-7xl px-6 pb-16">
          <div className="mb-3 text-sm text-[var(--text-muted)]">필터 결과 {filtered.length}곳 · 마커 클릭으로 상세 보기</div>
          <MapView pensions={filtered} onPensionSelect={openDetail} />
        </div>
      )}

      {/* Footer note */}
      <div className="border-t py-8 text-center text-xs text-[var(--text-muted)]">
        데이터는 한국관광공사 세이프스테이·한국관광 품질인증·TourAPI 공개 정보를 기반으로 큐레이션되었습니다. (2026년 기준 데모 데이터)
      </div>

      {/* Detail Modal */}
      <DetailModal
        pension={selectedPension}
        onClose={closeDetail}
        onOpenMap={openMapForPension}
      />

      {/* Full map modal (when user clicks "지도 보기") */}
      {mapModalOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black/70 p-4" onClick={() => setMapModalOpen(false)}>
          <div className="mx-auto w-full max-w-5xl flex-1 overflow-hidden rounded-3xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <div className="font-semibold">지도에서 펜션 찾기</div>
                <div className="text-xs text-[var(--text-muted)]">{mapModalPensions.length}곳 표시 중 (필터 적용)</div>
              </div>
              <button onClick={() => setMapModalOpen(false)} className="text-sm underline">닫기</button>
            </div>
            <div className="p-4">
              <MapView pensions={mapModalPensions} onPensionSelect={handleMapSelect} />
            </div>
            <div className="border-t p-4 text-center text-xs text-[var(--text-muted)]">
              마커를 클릭하면 해당 펜션의 상세 정보로 이동합니다
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

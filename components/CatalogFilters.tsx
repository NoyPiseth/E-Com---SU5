"use client";
import { useRouter, useSearchParams } from "next/navigation";

export default function CatalogFilters({
  categories,
  activeCategory,
  activeSort,
}: {
  categories: string[];
  activeCategory?: string;
  activeSort?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const setFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/catalog?${params.toString()}`);
  };

  return (
    <div>
      <div className="catalog-filters">
        <button
          className={`filter-btn ${!activeCategory ? "active" : ""}`}
          onClick={() => setFilter("cat", null)}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setFilter("cat", cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div style={{display:"flex", gap:10, marginBottom:24, flexWrap:"wrap"}}>
        <span style={{fontSize:13, fontWeight:700, color:"var(--grey-600)", alignSelf:"center"}}>Sort:</span>
        {[
          { label: "Default", val: "" },
          { label: "Price: Low → High", val: "price-asc" },
          { label: "Price: High → Low", val: "price-desc" },
          { label: "Top Rated", val: "rating" },
        ].map(s => (
          <button
            key={s.val}
            className={`filter-btn ${activeSort === s.val || (!activeSort && s.val === "") ? "active" : ""}`}
            onClick={() => setFilter("sort", s.val || null)}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

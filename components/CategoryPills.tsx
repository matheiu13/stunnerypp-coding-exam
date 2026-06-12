"use client";

import { useState } from "react";

interface CategoryPillsProps {
  categories: string[];
  onSelect: (category: string) => void;
}

export default function CategoryPills({ categories, onSelect }: CategoryPillsProps) {
  const [active, setActive] = useState("All");

  const handleSelect = (cat: string) => {
    setActive(cat);
    onSelect(cat);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        overflowX: "auto",
        paddingBottom: "4px",
        scrollbarWidth: "none",
      }}
    >
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleSelect(cat)}
          style={{
            flexShrink: 0,
            padding: "6px 14px",
            borderRadius: "8px",
            fontSize: "13px",
            fontWeight: 600,
            cursor: "pointer",
            border: "none",
            transition: "background 0.15s, color 0.15s",
            background: active === cat ? "var(--text-primary)" : "var(--bg-secondary)",
            color: active === cat ? "var(--bg-primary)" : "var(--text-primary)",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

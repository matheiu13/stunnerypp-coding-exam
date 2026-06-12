"use client";

import { useState } from "react";
import VideoCard from "@/components/VideoCard";
import CategoryPills from "@/components/CategoryPills";
import { getAllVideos, getAllCreators, getCategories } from "@/lib/data";
import type { Video, Creator } from "@/types";

export default function HomePage() {
  const allVideos = getAllVideos();
  const creators = getAllCreators();
  const categories = getCategories();

  const [filteredVideos, setFilteredVideos] = useState<Video[]>(allVideos);

  const creatorMap: Record<string, Creator> = {};
  creators.forEach((c) => (creatorMap[c.id] = c));

  const handleCategory = (cat: string) => {
    if (cat === "All") {
      setFilteredVideos(allVideos);
    } else {
      setFilteredVideos(allVideos.filter((v) => v.category === cat));
    }
  };

  return (
    <div style={{ maxWidth: "1600px", margin: "0 auto", padding: "16px 16px 40px" }}>
      <div style={{ marginBottom: "20px" }}>
        <CategoryPills categories={categories} onSelect={handleCategory} />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "24px 16px",
        }}
      >
        {filteredVideos.map((video) => {
          const creator = creatorMap[video.creatorId];
          if (!creator) return null;
          return <VideoCard key={video.id} video={video} creator={creator} />;
        })}
      </div>
      {filteredVideos.length === 0 && (
        <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-secondary)" }}>
          <p style={{ fontSize: "18px" }}>No videos in this category yet.</p>
        </div>
      )}
    </div>
  );
}

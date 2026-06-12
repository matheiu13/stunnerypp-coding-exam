"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Video, Creator } from "@/types";

interface VideoCardProps {
  video: Video;
  creator: Creator;
  compact?: boolean;
}

export default function VideoCard({ video, creator, compact = false }: VideoCardProps) {
  const router = useRouter();

  if (compact) {
    return (
      <div
        onClick={() => router.push(`/video/${video.id}`)}
        style={{
          display: "flex",
          gap: "8px",
          padding: "8px",
          borderRadius: "8px",
          transition: "background 0.15s",
          cursor: "pointer",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLDivElement).style.background = "var(--bg-hover)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLDivElement).style.background = "transparent")
        }
      >
        <div style={{ position: "relative", flexShrink: 0 }}>
          <Image
            src={video.thumbnail}
            alt={video.title}
            width={168}
            height={94}
            style={{
              borderRadius: "6px",
              objectFit: "cover",
              width: "168px",
              height: "94px",
            }}
          />
          <span
            style={{
              position: "absolute",
              bottom: "4px",
              right: "4px",
              background: "rgba(0,0,0,0.85)",
              color: "#fff",
              fontSize: "11px",
              fontWeight: 600,
              padding: "1px 4px",
              borderRadius: "3px",
            }}
          >
            {video.duration}
          </span>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              fontWeight: 600,
              lineHeight: "1.3",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              color: "var(--text-primary)",
            }}
          >
            {video.title}
          </p>
          <p style={{ margin: "4px 0 0", fontSize: "12px", color: "var(--text-secondary)" }}>
            {creator.name}
          </p>
          <p style={{ margin: "2px 0 0", fontSize: "12px", color: "var(--text-muted)" }}>
            {video.views} views · {video.publishedAt}
          </p>
        </div>
      </div>
    );
  }

  return (
    <article style={{ cursor: "pointer" }}>
      {/* Thumbnail — navigates to video */}
      <Link href={`/video/${video.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <div
          style={{
            position: "relative",
            borderRadius: "10px",
            overflow: "hidden",
            aspectRatio: "16/9",
          }}
          onMouseEnter={(e) => {
            const img = e.currentTarget.querySelector(".thumb-img") as HTMLImageElement;
            if (img) img.style.transform = "scale(1.03)";
          }}
          onMouseLeave={(e) => {
            const img = e.currentTarget.querySelector(".thumb-img") as HTMLImageElement;
            if (img) img.style.transform = "scale(1)";
          }}
        >
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className="thumb-img"
            style={{ objectFit: "cover", transition: "transform 0.25s ease" }}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <span
            style={{
              position: "absolute",
              bottom: "8px",
              right: "8px",
              background: "rgba(0,0,0,0.85)",
              color: "#fff",
              fontSize: "12px",
              fontWeight: 700,
              padding: "2px 6px",
              borderRadius: "4px",
            }}
          >
            {video.duration}
          </span>
        </div>
      </Link>

      {/* Info row — avatar links to creator, title links to video */}
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <Link href={`/creator/${creator.id}`} style={{ flexShrink: 0 }}>
          <Image
            src={creator.avatar}
            alt={creator.name}
            width={36}
            height={36}
            style={{
              borderRadius: "50%",
              objectFit: "cover",
              width: "36px",
              height: "36px",
            }}
          />
        </Link>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Link href={`/video/${video.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                fontWeight: 600,
                lineHeight: "1.35",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {video.title}
            </p>
          </Link>
          <Link
            href={`/creator/${creator.id}`}
            style={{
              textDecoration: "none",
              display: "block",
              marginTop: "4px",
              fontSize: "13px",
              color: "var(--text-secondary)",
              fontWeight: 500,
            }}
          >
            {creator.name}
          </Link>
          <p style={{ margin: "2px 0 0", fontSize: "12px", color: "var(--text-muted)" }}>
            {video.views} views · {video.publishedAt}
          </p>
        </div>
      </div>
    </article>
  );
}

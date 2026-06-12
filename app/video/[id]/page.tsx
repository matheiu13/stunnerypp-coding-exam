import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getVideoById, getCreatorById, getRelatedVideos } from "@/lib/data";
import VideoCard from "@/components/VideoCard";
import VideoPlayer from "@/components/VideoPlayer";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function VideoPage({ params }: PageProps) {
  const { id } = await params;
  const video = getVideoById(id);
  if (!video) notFound();

  const creator = getCreatorById(video.creatorId);
  if (!creator) notFound();

  const related = getRelatedVideos(video);

  return (
    <div
      style={{
        maxWidth: "1600px",
        margin: "0 auto",
        padding: "24px 16px 40px",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) 380px",
        gap: "24px",
      }}
    >
      {/* Main column */}
      <div>
        {/* Video Player */}
        <VideoPlayer videoUrl={video.videoUrl} title={video.title} />

        {/* Title */}
        <h1
          style={{
            margin: "16px 0 8px",
            fontSize: "20px",
            fontWeight: 700,
            lineHeight: "1.35",
          }}
        >
          {video.title}
        </h1>

        {/* Meta row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          {/* Creator */}
          <Link
            href={`/creator/${creator.id}`}
            style={{
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Image
              src={creator.avatar}
              alt={creator.name}
              width={40}
              height={40}
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                width: "40px",
                height: "40px",
              }}
            />
            <div>
              <p
                style={{
                  margin: 0,
                  fontWeight: 600,
                  fontSize: "14px",
                  color: "var(--text-primary)",
                }}
              >
                {creator.name}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                }}
              >
                {creator.subscribers} subscribers
              </p>
            </div>
          </Link>

          {/* Subscribe + action buttons */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              style={{
                background: "var(--text-primary)",
                color: "var(--bg-primary)",
                border: "none",
                borderRadius: "20px",
                padding: "8px 16px",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Subscribe
            </button>
            <div
              style={{
                display: "flex",
                background: "var(--bg-secondary)",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <button
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-primary)",
                  padding: "8px 16px",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  borderRight: "1px solid var(--border)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                </svg>
                {video.likes}
              </button>
              <button
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-primary)",
                  padding: "8px 14px",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
                </svg>
              </button>
            </div>
            <button
              style={{
                background: "var(--bg-secondary)",
                border: "none",
                color: "var(--text-primary)",
                padding: "8px 16px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
              </svg>
              Share
            </button>
          </div>
        </div>

        {/* Description box */}
        <div
          style={{
            marginTop: "16px",
            background: "var(--bg-secondary)",
            borderRadius: "10px",
            padding: "16px",
          }}
        >
          <p style={{ margin: "0 0 6px", fontSize: "13px", fontWeight: 600 }}>
            {video.views} views &nbsp;·&nbsp; {video.publishedAt}
          </p>
          <div
            style={{
              fontSize: "14px",
              lineHeight: "1.6",
              color: "var(--text-secondary)",
              whiteSpace: "pre-line",
            }}
          >
            {video.description}
          </div>
          <div style={{ marginTop: "12px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {video.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: "12px",
                  color: "#3ea6ff",
                  cursor: "pointer",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div>
        <h2
          style={{
            fontSize: "14px",
            fontWeight: 600,
            margin: "0 0 12px",
            color: "var(--text-secondary)",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Up next
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {related.map((rel) => {
            const relCreator = getCreatorById(rel.creatorId);
            if (!relCreator) return null;
            return (
              <VideoCard key={rel.id} video={rel} creator={relCreator} compact />
            );
          })}
        </div>
      </div>

      {/* Mobile: stack layout */}
      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

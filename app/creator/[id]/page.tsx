import { notFound } from "next/navigation";
import Image from "next/image";
import { getCreatorById, getVideosByCreator, getAllCreators } from "@/lib/data";
import VideoCard from "@/components/VideoCard";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CreatorPage({ params }: PageProps) {
  const { id } = await params;
  const creator = getCreatorById(id);
  if (!creator) notFound();

  const videos = getVideosByCreator(id);

  // Sort by most views
  const sorted = [...videos].sort((a, b) => b.viewsRaw - a.viewsRaw);

  return (
    <div>
      {/* Banner */}
      <div
        style={{
          width: "100%",
          height: "200px",
          position: "relative",
          background: "var(--bg-secondary)",
          overflow: "hidden",
        }}
      >
        <Image
          src={creator.banner}
          alt={`${creator.name} banner`}
          fill
          style={{ objectFit: "cover", opacity: 0.6 }}
          priority
        />
      </div>

      {/* Profile section */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 40px" }}>
        {/* Creator info */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "16px",
            marginTop: "-36px",
            paddingBottom: "24px",
            borderBottom: "1px solid var(--border)",
            flexWrap: "wrap",
          }}
        >
          <Image
            src={creator.avatar}
            alt={creator.name}
            width={88}
            height={88}
            style={{
              borderRadius: "50%",
              objectFit: "cover",
              width: "88px",
              height: "88px",
              border: "3px solid var(--bg-primary)",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, minWidth: "200px" }}>
            <h1 style={{ margin: "0 0 2px", fontSize: "24px", fontWeight: 800 }}>
              {creator.name}
            </h1>
            <p style={{ margin: "0 0 6px", fontSize: "13px", color: "var(--text-secondary)" }}>
              {creator.handle} &nbsp;·&nbsp; {creator.subscribers} subscribers &nbsp;·&nbsp; {creator.videoCount} videos
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "13px",
                color: "var(--text-secondary)",
                maxWidth: "560px",
                lineHeight: "1.5",
              }}
            >
              {creator.bio}
            </p>
          </div>
          <button
            style={{
              background: "var(--text-primary)",
              color: "var(--bg-primary)",
              border: "none",
              borderRadius: "20px",
              padding: "10px 20px",
              fontWeight: 700,
              fontSize: "14px",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            Subscribe
          </button>
        </div>

        {/* Stats bar */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            padding: "20px 0 24px",
            borderBottom: "1px solid var(--border)",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Subscribers", value: creator.subscribers },
            { label: "Total views", value: creator.totalViews },
            { label: "Videos", value: creator.videoCount.toString() },
            { label: "Joined", value: creator.joinedDate },
          ].map((stat) => (
            <div key={stat.label}>
              <p style={{ margin: 0, fontSize: "20px", fontWeight: 700 }}>{stat.value}</p>
              <p style={{ margin: 0, fontSize: "12px", color: "var(--text-secondary)", marginTop: "2px" }}>
                {stat.label}
              </p>
            </div>
          ))}
          {creator.links.length > 0 && (
            <div>
              <p style={{ margin: "0 0 4px", fontSize: "12px", color: "var(--text-secondary)" }}>
                Links
              </p>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {creator.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "13px",
                      color: "#3ea6ff",
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Videos section */}
        <div style={{ paddingTop: "28px" }}>
          <h2
            style={{
              margin: "0 0 20px",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "-0.2px",
            }}
          >
            Videos
            <span
              style={{
                marginLeft: "8px",
                fontSize: "13px",
                color: "var(--text-secondary)",
                fontWeight: 400,
              }}
            >
              {videos.length} uploads
            </span>
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "24px 16px",
            }}
          >
            {sorted.map((video) => (
              <VideoCard key={video.id} video={video} creator={creator} />
            ))}
          </div>

          {videos.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "80px 0",
                color: "var(--text-secondary)",
              }}
            >
              <p style={{ fontSize: "18px" }}>No videos uploaded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

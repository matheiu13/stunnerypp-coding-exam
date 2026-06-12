"use client";

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
}

export default function VideoPlayer({ videoUrl, title }: VideoPlayerProps) {
  return (
    <div
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        background: "#000",
        aspectRatio: "16/9",
        width: "100%",
      }}
    >
      <video
        src={videoUrl}
        controls
        title={title}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

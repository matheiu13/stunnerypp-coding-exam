import db from "@/data/db.json";
import type { Creator, Video } from "@/types";

export function getAllVideos(): Video[] {
  return db.videos as Video[];
}

export function getVideoById(id: string): Video | undefined {
  return (db.videos as Video[]).find((v) => v.id === id);
}

export function getAllCreators(): Creator[] {
  return db.creators as Creator[];
}

export function getCreatorById(id: string): Creator | undefined {
  return (db.creators as Creator[]).find((c) => c.id === id);
}

export function getVideosByCreator(creatorId: string): Video[] {
  return (db.videos as Video[]).filter((v) => v.creatorId === creatorId);
}

export function getRelatedVideos(video: Video): Video[] {
  return video.relatedIds
    .map((id) => getVideoById(id))
    .filter(Boolean) as Video[];
}

export function getCategories(): string[] {
  return db.categories;
}

export function getVideosByCategory(category: string): Video[] {
  if (category === "All") return db.videos as Video[];
  return (db.videos as Video[]).filter((v) => v.category === category);
}

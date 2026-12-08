"use client";

import MediaHero from "@/components/ui/MediaHero";

type Props = {
  content?: Record<string, string>;
  className?: string;
};

const DEFAULT_VIDEO = "/media/videos/about-hero.mp4";
const FALLBACK_VIDEO = "https://assets.mixkit.co/videos/4196/4196-720.mp4";
const DEFAULT_POSTER = "/media/about/about-curated-home.jpg";

export default function HeroSection({ content, className }: Props) {
  const title = content?.title || "About Pink Papaya *Stays*";
  const description =
    content?.subtitle ??
    "Architectural sanctuaries designed for the modern wanderer. We blend the warmth of home with the precision of a gallery.";
  // A blank video in the CMS means "image only".
  const videoUrl = content ? content.videoUrl : DEFAULT_VIDEO;

  return (
    <MediaHero
      title={title}
      description={description}
      videoUrl={videoUrl || undefined}
      videoFallbackUrl={videoUrl === DEFAULT_VIDEO ? FALLBACK_VIDEO : undefined}
      posterUrl={content?.posterUrl || DEFAULT_POSTER}
      className={className}
    />
  );
}

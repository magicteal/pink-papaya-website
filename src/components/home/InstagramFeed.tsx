"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import { PiInstagramLogo, PiPlayCircle, PiImagesLight } from "react-icons/pi";
import {
  DEFAULT_INSTAGRAM_POSTS,
  type InstagramItem,
  type InstagramProfile,
} from "@/lib/instagram";

const PROFILE_URL = "https://www.instagram.com/pinkpapayastays/";
const HANDLE = "@pinkpapayastays";

function MediaBadge({ type }: { type: string }) {
  if (type === "VIDEO") {
    return (
      <PiPlayCircle
        className="text-white drop-shadow-md"
        size={20}
        aria-label="Video"
      />
    );
  }
  if (type === "CAROUSEL_ALBUM") {
    return (
      <PiImagesLight
        className="text-white drop-shadow-md"
        size={20}
        aria-label="Album"
      />
    );
  }
  return null;
}

export default function InstagramFeed({ content }: { content?: any }) {
  const [items, setItems] = useState<InstagramItem[] | null>(null);
  const [profile, setProfile] = useState<InstagramProfile | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/instagram", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { items: [], profile: null }))
      .then((data) => {
        if (!active) return;
        setItems(
          Array.isArray(data?.items) && data.items.length > 0
            ? data.items
            : DEFAULT_INSTAGRAM_POSTS
        );
        // Follower count only when it's real (live account connected).
        setProfile(data?.profile ?? null);
      })
      .catch(() => {
        if (active) {
          setItems(DEFAULT_INSTAGRAM_POSTS);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const isLoading = items === null;
  const displayItems =
    items && items.length > 0 ? items : DEFAULT_INSTAGRAM_POSTS;

  const handle = content?.handle || HANDLE;
  const profileUrl = content?.profileUrl || PROFILE_URL;

  const followBtn = (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="pp-btn pp-btn--ghost"
    >
      <PiInstagramLogo size={18} />
      <span>Follow on Instagram</span>
    </a>
  );

  return (
    <section className="relative z-20 w-full bg-white pp-section font-sans">
      <div className="pp-container">
        <div className="mb-6 sm:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="flex flex-col">
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="group inline-block w-fit">
              <MaskedHeading
                text={handle.startsWith("@") ? `*@*${handle.slice(1)}` : handle}
                className="pp-h2 transition-colors duration-300 group-hover:!text-[var(--color-papaya)]"
              />
            </a>
            {profile && profile.followersCount > 0 && (
              <Reveal y={8} delay={0.2}>
                <p className="mt-4 text-[15px] text-[var(--color-ink-soft)]">
                  <span className="font-semibold text-[var(--color-ink)]">
                    {profile.followersCount.toLocaleString("en-IN")}
                  </span>{" "}
                  followers
                </p>
              </Reveal>
            )}
          </div>
          <Reveal y={8} delay={0.3} className="hidden md:block">
            {followBtn}
          </Reveal>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-4 lg:grid-cols-6">
          {isLoading
            ? Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-[10px] sm:rounded-[18px] animate-pulse bg-[var(--color-sand)]" />
              ))
            : displayItems.slice(0, 12).map((item, i) => (
                <motion.a
                  key={item.id}
                  href={item.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View post on Instagram"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  data-pp-no-rv whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-5%" }}
                  transition={{ duration: 0.8, delay: (i % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative block aspect-square overflow-hidden rounded-[10px] sm:rounded-[18px] bg-[var(--color-sand)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.caption ? item.caption.slice(0, 80) : "Instagram post"}
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.fallback) {
                        target.dataset.fallback = "true";
                        const idx = displayItems.findIndex((it) => it.id === item.id);
                        const fallback =
                          DEFAULT_INSTAGRAM_POSTS[idx >= 0 ? idx % DEFAULT_INSTAGRAM_POSTS.length : 0]?.image ||
                          DEFAULT_INSTAGRAM_POSTS[0].image;
                        target.src = fallback;
                      }
                    }}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <span className="absolute right-1.5 top-1.5 sm:right-3 sm:top-3 z-10">
                    <MediaBadge type={item.mediaType} />
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center bg-[rgba(14,35,43,0)] transition-colors duration-500 group-hover:bg-[rgba(14,35,43,0.4)]">
                    <PiInstagramLogo
                      className="text-white opacity-0 scale-75 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
                      size={30}
                    />
                  </div>
                </motion.a>
              ))}
        </div>

        <div className="mt-6 flex justify-center md:hidden">{followBtn}</div>
      </div>
    </section>
  );
}

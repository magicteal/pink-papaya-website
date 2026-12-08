import type { Metadata } from "next";
import { readPosts } from "@/lib/blogStore";
import Link from "next/link";
import LazyMediaObserver from "@/components/LazyMediaObserver";
import { DEFAULT_PLACEHOLDER } from "@/utils/image";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import CategoryFilter from "@/components/blog/CategoryFilter";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/blog",
    title: "Journal · Goa Travel Stories & Guides",
    description: "Stories, travel guides and design notes from Pink Papaya — where to eat, stay and unwind in Goa, and how we create our homes."
  });
}

function BlogPostCard({ post }: { post: any }) {
  const image = post.imageUrl?.startsWith("http") ? post.imageUrl : DEFAULT_PLACEHOLDER;
  return (
    <Link href={`/blog/${post.id}`} className="group block">
      <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[24px] bg-[var(--color-sand)]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(14,35,43,0.8)] via-[rgba(14,35,43,0.15)] to-transparent" />

        <div className="absolute left-4 top-4 right-4 flex items-center justify-between gap-3">
          {post.category ? (
            <span className="font-sans text-[12px] text-white bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full">
              {post.category}
            </span>
          ) : (
            <span />
          )}
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white transition-all duration-500 group-hover:bg-white group-hover:text-[var(--color-ink)] group-hover:rotate-45">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        <div className="absolute left-5 right-5 bottom-5 sm:left-6 sm:right-6 sm:bottom-6">
          <span className="font-sans text-[12.5px] text-white/75">{post.date}</span>
          <h3 className="mt-2 font-display text-[24px] md:text-[26px] text-white leading-[1.15]">
            {post.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}

export default async function BlogPage(props: {
  searchParams: Promise<{ category?: string }>;
}) {
  const searchParams = await props.searchParams;
  const category = searchParams?.category;
  const allPosts = await readPosts();
  const posts = category
    ? allPosts.filter((p) => p.category?.toLowerCase() === category.toLowerCase())
    : allPosts;

  return (
    <>
      <PageHeader
        title="Our Blog"
        description="Stories, insights, and updates from the world of Pink Papaya."
      >
        <Suspense>
          <CategoryFilter />
        </Suspense>
      </PageHeader>

      <section className="pp-section !pt-12 sm:!pt-16 bg-white">
        <div className="pp-container">
          {posts.length === 0 ? (
            <p className="text-center pp-lead py-16">No posts in this collection yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8 md:gap-x-6 md:gap-y-10">
              {posts.map((post, i) => (
                <Reveal key={post.id} y={28} duration={0.8} delay={(i % 3) * 0.08}>
                  <BlogPostCard post={post} />
                </Reveal>
              ))}
            </div>
          )}

          <LazyMediaObserver />
        </div>
      </section>
    </>
  );
}

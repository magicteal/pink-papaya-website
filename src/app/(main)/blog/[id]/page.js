import { getPostById, readPosts } from "@/lib/blogStore";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { DEFAULT_PLACEHOLDER } from "@/utils/image";
import { isPreOptimizedMedia } from "@/lib/media-url";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ReadingProgress from "@/components/blog/ReadingProgress";
import { MaskedHeading } from "@/components/ui/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, articleJsonLd, breadcrumbJsonLd, toDescription } from "@/lib/seo";

function estimateReadTime(content) {
  const words = content.split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

function renderContent(content) {
  const lines = content.split("\n");
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) { i++; continue; }

    // H2
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="font-display font-normal text-[1.75rem] md:text-[2.1rem] leading-[1.2] text-[var(--color-ink)] !mt-14 !mb-2">
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }

    // Blockquote — collect consecutive > lines
    if (line.startsWith("> ")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      const [quote, attribution] = quoteLines.join("\n").split("\n— ");
      elements.push(
        <blockquote key={i} className="!my-12 rounded-[24px] bg-[var(--color-sand)] px-7 py-8 sm:px-10 sm:py-10">
          <p className="font-display text-[1.5rem] md:text-[1.85rem] text-[var(--color-ink)] leading-[1.4]">
            {quote.replace(/^"/, "“").replace(/"$/, "”")}
          </p>
          {attribution && (
            <footer className="mt-5 text-[13px] text-[var(--color-papaya)] font-medium font-sans">
              — {attribution}
            </footer>
          )}
        </blockquote>
      );
      continue;
    }

    // Inline image: ![caption|url]
    const imgMatch = line.match(/^!\[([^|]*)\|([^\]]+)\]$/);
    if (imgMatch) {
      const [, caption, url] = imgMatch;
      elements.push(
        <figure key={i} className="!my-12 -mx-[4vw] sm:mx-0">
          <div className="relative w-full aspect-[4/3] sm:rounded-[24px] overflow-hidden bg-[var(--color-sand)]">
            <Image
              src={url || DEFAULT_PLACEHOLDER}
              alt={caption}
              fill
              className="object-cover"
              unoptimized={isPreOptimizedMedia(url || DEFAULT_PLACEHOLDER)}
            />
          </div>
          {caption && (
            <figcaption className="mt-3 text-center text-[13px] text-[var(--color-muted)] font-sans">
              {caption}
            </figcaption>
          )}
        </figure>
      );
      i++;
      continue;
    }

    // Paragraph
    elements.push(
      <p key={i} className="text-[16px] md:text-[17px] text-[var(--color-ink-soft)] leading-[1.85] font-sans">
        {line}
      </p>
    );
    i++;
  }

  return elements;
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = await getPostById(resolvedParams.id);
  if (!post) return { title: "Post not found", robots: { index: false, follow: true } };
  const published = post.date ? new Date(post.date) : null;
  return pageMetadata({
    path: `/blog/${post.id}`,
    title: post.title,
    description: toDescription(post.excerpt || post.content) || post.title,
    image: post.imageUrl,
    type: "article",
    publishedTime: published && !isNaN(published.getTime()) ? published.toISOString() : undefined,
  });
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const [post, allPosts] = await Promise.all([
    getPostById(resolvedParams.id),
    readPosts(),
  ]);

  if (!post) return notFound();

  const currentIndex = allPosts.findIndex((p) => p.id === post.id);
  const nextPost = allPosts[(currentIndex + 1) % allPosts.length] !== post
    ? allPosts[(currentIndex + 1) % allPosts.length]
    : null;

  const heroImg = post.imageUrl?.startsWith("http") ? post.imageUrl : DEFAULT_PLACEHOLDER;

  return (
    <article className="bg-white">
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/blog" },
            { name: post.title, path: `/blog/${post.id}` },
          ]),
        ]}
      />
      <ReadingProgress />

      {/* Title block */}
      <header className="pp-container pt-36 sm:pt-40 lg:pt-44 pb-10 sm:pb-14 flex flex-col items-center text-center">
        {post.category && (
          <Reveal y={8}>
            <span className="inline-block rounded-full border border-[var(--color-line)] px-4 py-1.5 font-sans text-[13px] text-[var(--color-ink-soft)]">
              {post.category}
            </span>
          </Reveal>
        )}
        <MaskedHeading
          as="h1"
          text={post.title}
          animateOnMount
          delay={0.15}
          className="mt-6 pp-h2 md:!text-[clamp(2.6rem,4.6vw,4.2rem)] text-[var(--color-ink)] max-w-4xl"
        />
        <Reveal y={10} delay={0.4}>
          <p className="mt-6 text-[14px] text-[var(--color-muted)] font-sans">
            By {post.author} &nbsp;·&nbsp; {post.date} &nbsp;·&nbsp; {estimateReadTime(post.content)}
          </p>
        </Reveal>
      </header>

      {/* Hero image */}
      <div className="px-3 sm:px-5 lg:px-7">
        <Reveal y={30} duration={1.1} delay={0.3}>
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/8] lg:aspect-[16/7] overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[var(--color-sand)]">
            <Image
              src={heroImg}
              alt={post.title}
              fill
              sizes="100vw"
              className="object-cover pp-kenburns"
              priority
              unoptimized={isPreOptimizedMedia(heroImg)}
            />
          </div>
        </Reveal>
      </div>

      {/* Body */}
      <div className="mx-auto w-[90%] max-w-[680px] py-14 sm:py-20">
        <div className="space-y-6">{renderContent(post.content)}</div>

        {/* Next story */}
        {nextPost && (
          <Link
            href={`/blog/${nextPost.id}`}
            className="group mt-20 flex items-center justify-between gap-6 rounded-[24px] bg-[var(--color-sand)] p-6 sm:p-8 transition-colors duration-500 hover:bg-[var(--color-ink)]"
          >
            <span className="min-w-0">
              <span className="block font-sans text-[13px] text-[var(--color-muted)] transition-colors duration-500 group-hover:text-white/60">
                Next Story
              </span>
              <span className="mt-2 block font-display text-[22px] sm:text-[26px] leading-tight text-[var(--color-ink)] transition-colors duration-500 group-hover:text-white">
                {nextPost.title}
              </span>
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-ink)] transition-transform duration-500 group-hover:translate-x-1">
              <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        )}
      </div>
    </article>
  );
}

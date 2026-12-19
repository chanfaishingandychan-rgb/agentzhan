import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { NovelCover } from "@/app/novels/novel-cover";
import { getAllNovels, getNovelBySlug } from "@/lib/novels";
import { siteConfig } from "@/lib/site";

type NovelPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllNovels().map((novel) => ({ slug: novel.slug }));
}

export async function generateMetadata({ params }: NovelPageProps): Promise<Metadata> {
  const { slug } = await params;
  const novel = getNovelBySlug(slug);
  if (!novel) return {};

  return {
    title: novel.title,
    description: novel.description,
    alternates: {
      canonical: `/novels/${slug}`,
    },
    openGraph: {
      title: `${novel.title} - Agent站 AI小说`,
      description: novel.description,
      url: `${siteConfig.url}/novels/${slug}`,
      locale: "zh_CN",
      type: "article",
    },
  };
}

export default async function NovelPage({ params }: NovelPageProps) {
  const { slug } = await params;
  const novel = getNovelBySlug(slug);
  if (!novel) notFound();

  const firstChapter = novel.chapters[0];

  return (
    <main className="bg-white text-neutral-950">
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <Link href="/novels" className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800">
            返回 AI小说
          </Link>
          <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_14rem] md:items-end md:gap-12">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-emerald-700">原创连载 · {novel.status}</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                {novel.title}
              </h1>
              <p className="mt-4 text-lg text-neutral-600">{novel.subtitle}</p>
              <p className="mt-6 text-base leading-8 text-neutral-700">{novel.description}</p>
              <p className="mt-6 text-sm text-neutral-500">作者：{novel.author} · {novel.chapters.length} 章 · {novel.genre.join(" / ")}</p>
              {firstChapter && (
                <a href={`#${firstChapter.slug}`} className="mt-7 inline-flex min-h-11 items-center gap-2 rounded bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-800">
                  从第一章开始 <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
            </div>
            <div className="hidden md:block" aria-hidden="true">
              <NovelCover novel={novel} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
        <nav aria-label="章节目录" className="border-b border-neutral-200 py-8 sm:py-10">
          <h2 className="text-sm font-semibold text-neutral-500">章节目录</h2>
          <ol className="mt-4 divide-y divide-neutral-200 border-t border-neutral-200">
            {novel.chapters.map((chapter, index) => (
              <li key={chapter.slug}>
                <a href={`#${chapter.slug}`} className="group flex min-h-14 items-center gap-4 py-3 text-sm hover:text-emerald-700">
                  <span className="font-mono text-xs text-neutral-400">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-medium">{chapter.title}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div>
            {firstChapter ? (
              <div>
                {novel.chapters.map((chapter, index) => (
                  <article key={chapter.slug} id={chapter.slug} className="scroll-mt-6 border-b border-neutral-200 py-12 sm:py-16">
                    <p className="text-sm font-semibold text-emerald-700">{novel.title} / {String(index + 1).padStart(2, "0")}</p>
                    <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">{chapter.title}</h2>
                    {chapter.summary ? (
                      <p className="mt-4 text-sm leading-7 text-neutral-500">{chapter.summary}</p>
                    ) : null}
                    <div className="mt-10 space-y-3 text-[1.0625rem] leading-[1.9] text-neutral-800 sm:text-lg">
                      {chapter.content.map((paragraph, paragraphIndex) => (
                        <p key={paragraphIndex}>{paragraph}</p>
                      ))}
                    </div>
                    {novel.chapters[index + 1] && (
                      <a href={`#${novel.chapters[index + 1].slug}`} className="mt-12 inline-flex min-h-11 items-center gap-2 border-b border-neutral-950 text-sm font-semibold hover:text-emerald-700">
                        继续阅读：{novel.chapters[index + 1].title} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="py-12 text-sm leading-7 text-neutral-600">
                这本小说已经建立作品页，章节正文待上传。
              </div>
            )}
          <section className="py-12 sm:py-16">
            <p className="text-sm font-semibold text-emerald-700">读完了？</p>
            <h2 className="mt-3 text-xl font-semibold sm:text-2xl">试着写自己的故事</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-600">
              从人物、冲突和场景开始。我们的写作教程提供具体步骤和示例，也可以先浏览免费的 AI 资源。
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <Link
                href="/guides/ai-novel-writing-with-chatgpt"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-neutral-950 hover:text-emerald-700"
              >
                看 AI 小说写作教程 <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/free-ai-pack"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-emerald-700"
              >
                浏览免费 AI 资源 <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

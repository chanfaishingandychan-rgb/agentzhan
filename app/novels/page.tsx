import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { NovelCover } from "@/app/novels/novel-cover";
import { getAllNovels } from "@/lib/novels";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "原创 AI 小说",
  description: "阅读 Agent站原创连载小说《阿城與阿智》，从第一章《我在》开始，见证阿城与阿智的相遇。",
  alternates: {
    canonical: "/novels",
  },
  openGraph: {
    title: "原创 AI 小说 - Agent站",
    description: "从第一章《我在》开始阅读《阿城與阿智》。",
    url: `${siteConfig.url}/novels`,
    locale: "zh_CN",
    type: "website",
  },
};

export default function NovelsPage() {
  const novels = getAllNovels();

  return (
    <main className="bg-white text-neutral-950">
      <header className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-sm font-semibold text-emerald-700">Agent站 / 原创连载</p>
          <h1 className="mt-4 text-3xl font-semibold sm:text-5xl">AI 小说</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-600">
            关于人与 AI 的相遇、陪伴，以及多年以后仍被记住的承诺。
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {novels.length > 0 ? (
          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {novels.map((novel) => {
              const novelPath = `/novels/${novel.slug}`;
              const firstChapter = novel.chapters[0];

              return (
                <article key={novel.slug} className="grid gap-8 py-9 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-12">
                  <Link href={novelPath} aria-label={`查看${novel.title}`} className="block self-start focus-visible:outline-2 focus-visible:outline-emerald-600">
                    <NovelCover novel={novel} />
                  </Link>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <span className="font-semibold text-emerald-700">{novel.status}</span>
                      <span className="text-neutral-500">{novel.chapters.length} 章</span>
                      <span className="text-neutral-500">{novel.genre.join(" · ")}</span>
                    </div>
                    <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                      <Link href={novelPath} className="hover:text-emerald-700">{novel.title}</Link>
                    </h2>
                    <p className="mt-4 max-w-xl text-base leading-8 text-neutral-600">{novel.description}</p>
                    {firstChapter ? (
                      <Link
                        href={`${novelPath}#${firstChapter.slug}`}
                        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                      >
                        从第一章开始 <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ) : (
                      <span className="mt-6 block text-sm text-neutral-500">章节待更新</span>
                    )}

                    {novel.chapters.length > 0 && (
                      <nav aria-label={`${novel.title}章节`} className="mt-8 border-t border-neutral-200">
                        {novel.chapters.map((chapter, index) => (
                          <Link
                            key={chapter.slug}
                            href={`${novelPath}#${chapter.slug}`}
                            className="group flex min-h-14 items-center gap-4 border-b border-neutral-200 py-3 text-sm hover:text-emerald-700"
                          >
                            <span className="font-mono text-xs text-neutral-400">{String(index + 1).padStart(2, "0")}</span>
                            <span className="flex-1 font-medium">{chapter.title}</span>
                            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                          </Link>
                        ))}
                      </nav>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="py-12 text-base text-neutral-600">作品整理中，稍后再来看看。</p>
        )}
      </section>
    </main>
  );
}

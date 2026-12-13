import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getAllGuides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI教程",
  description: "Agent站 AI教程中心，整理 ChatGPT、DeepSeek、AI办公、AI电商、AI客服、短视频和工作流实用教学。",
  alternates: {
    canonical: `${siteConfig.url}/guides`,
  },
  openGraph: {
    title: "AI教程 - Agent站",
    description: "从新手入门到工作流落地，按场景学习怎么把 AI 用到真实工作里。",
    url: `${siteConfig.url}/guides`,
    siteName: siteConfig.name,
    type: "website",
  },
};

const startingPoints = [
  {
    label: "第一次使用",
    slug: "chatgpt-beginner-workflow",
    description: "从提问、核对到改稿，建立能反复使用的基本流程。",
  },
  {
    label: "用在日常工作",
    slug: "ai-office-daily-workflow",
    description: "把会议、周报、邮件和 SOP 串成实际可用的工作方法。",
  },
  {
    label: "了解 AI Agent",
    slug: "ai-agent-what-is-and-how-to-use",
    description: "分清聊天工具、自动化与 Agent，再决定该用哪一种。",
  },
];

export default function GuidesPage() {
  const guides = getAllGuides();
  const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));

  return (
    <main className="bg-white text-slate-950">
      <header className="border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-semibold text-emerald-700">Agent站 / AI教程</p>
          <h1 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">
            找到今天用得上的 AI 教程
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            从一个具体任务开始。每篇教程都有操作步骤、可复制的提示词和检查清单。
          </p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium">
            <a href="#start" className="text-slate-950 underline decoration-slate-300 underline-offset-4 hover:decoration-emerald-700">
              从这里开始
            </a>
            <a href="#all-guides" className="text-slate-950 underline decoration-slate-300 underline-offset-4 hover:decoration-emerald-700">
              浏览全部教程
            </a>
          </div>
        </div>
      </header>

      <section id="start" className="scroll-mt-24 border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-semibold sm:text-3xl">从这里开始</h2>
            <span className="text-sm text-slate-500">按你的当前目标选择</span>
          </div>
          <div className="grid gap-px border-y border-slate-200 bg-slate-200 md:grid-cols-3">
            {startingPoints.map((point, index) => {
              const guide = guideBySlug.get(point.slug);
              if (!guide) return null;

              return (
                <Link
                  key={point.slug}
                  href={`/guides/${guide.slug}`}
                  className="group flex min-h-52 flex-col bg-white px-1 py-6 transition-colors hover:bg-slate-50 md:px-6 md:py-7 first:md:pl-0 last:md:pr-0"
                >
                  <span className="text-xs font-semibold text-emerald-700">0{index + 1} / {point.label}</span>
                  <h3 className="mt-4 text-xl font-semibold leading-snug group-hover:text-emerald-800">{guide.shortTitle}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{point.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-slate-950">
                    阅读教程 <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="all-guides" className="scroll-mt-24">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-semibold sm:text-3xl">全部教程</h2>
            <span className="text-sm text-slate-500">{guides.length} 篇</span>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group grid gap-2 py-6 transition-colors hover:bg-slate-50 sm:grid-cols-[8rem_minmax(0,1fr)_auto] sm:gap-6 sm:px-3"
              >
                <span className="text-sm font-medium text-emerald-700">{guide.category}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold leading-snug text-slate-950 group-hover:text-emerald-800">{guide.title}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">{guide.description}</span>
                </span>
                <span className="flex items-center gap-2 text-sm text-slate-500 sm:justify-end">
                  {guide.readingTime}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-slate-900 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

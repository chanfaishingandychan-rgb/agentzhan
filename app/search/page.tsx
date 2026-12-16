import type { Metadata } from "next";
import Link from "next/link";

import { PromptCard } from "@/components/prompt-card";
import { SearchBox } from "@/components/search-box";
import { searchPromptsForSite } from "@/lib/prompts-server";

export const metadata: Metadata = {
  title: "搜索 AI 提示词",
  description: "按任务、标签和应用场景搜索 Agent站 AI 提示词。",
  alternates: {
    canonical: "/search",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const prompts = await searchPromptsForSite(q);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold text-slate-900">搜索 AI 提示词</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">输入你想完成的任务，查找相关提示词和使用场景。教程与 AI Agent 产品暂不包含在搜索结果中。</p>
        <div className="mt-6">
          <SearchBox initialKeyword={q} />
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/guides" className="font-medium text-emerald-700 hover:underline">浏览 AI 教程</Link>
          <Link href="/agents" className="font-medium text-emerald-700 hover:underline">浏览 AI Agent 产品</Link>
        </div>
      </div>
      <div className="mt-10 text-sm text-slate-500">
        {q ? `“${q}”找到 ${prompts.length} 条提示词` : `当前可浏览 ${prompts.length} 条提示词`}
      </div>
      {prompts.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {prompts.map((prompt) => (
            <PromptCard key={prompt.slug} prompt={prompt} />
          ))}
        </div>
      ) : (
        <section className="mt-6 border-y border-slate-200 py-10">
          <h2 className="text-lg font-semibold text-slate-950">暂时没有匹配的提示词</h2>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">试试更短的任务词，例如「周报」或「客服」；也可以先从教程找到适合自己的做法。</p>
          <Link href="/guides" className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:underline">查看 AI 教程 →</Link>
        </section>
      )}
    </main>
  );
}

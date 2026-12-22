import type { Metadata } from "next";
import Link from "next/link";

import { LeadCaptureForm } from "@/components/lead-capture-form";
import { siteConfig } from "@/lib/site";

const meetingPromptHref = "/prompt/enterprise-office-02";

const packCards = [
  {
    title: "浏览 AI 提示词库",
    desc: "按任务搜索写作、办公、客服和内容场景，找到能直接试用的提示词。",
    href: "/search",
  },
  {
    title: "小红书内容教程",
    desc: "从选题、标题到正文和复盘，按步骤制作第一篇内容。",
    href: "/guides/xiaohongshu-ai-content-plan",
  },
  {
    title: "电商客服与话术教程",
    desc: "先整理常见问题与回复边界，再用 AI 草拟可核对的话术。",
    href: "/guides/ai-customer-service-knowledge-base",
  },
  {
    title: "AI 办公实战教程",
    desc: "学习会议纪要、周报、邮件和 SOP 的实际处理流程。",
    href: "/guides/ai-office-daily-workflow",
  },
];

const useCases = [
  "不知道 ChatGPT 该怎么问",
  "想用 AI 写内容但结果太像模板",
  "想给店铺、账号或团队做一套 AI 流程",
  "想先试用免费资料，再决定是否购买付费包或咨询服务",
];

export const metadata: Metadata = {
  title: "免费 AI 教程与提示词资源",
  description: "立即浏览 Agent站已公开的 AI 提示词、内容运营、电商客服和办公实战教程；可另外登记希望制作的工作包。",
  alternates: {
    canonical: `${siteConfig.url}/free-ai-pack`,
  },
  openGraph: {
    title: "免费 AI 教程与提示词资源 - Agent站",
    description: "不用留下邮箱，直接浏览已公开的 AI 提示词和实战教程。",
    url: `${siteConfig.url}/free-ai-pack`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function FreeAiPackPage() {
  return (
    <main className="bg-[#fafafa]">
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950">
        <div className="absolute inset-0 bg-grid opacity-[0.05]" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div>
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-violet-100">
              免费资源
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              免费 AI 资源，从一件工作开始
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              已公开的提示词和教程可以直接浏览，不需要留下邮箱。想要更集中的工作包，也可以登记你希望优先制作的主题。
            </p>
            <a href="#free-resources" className="mt-6 inline-flex min-h-11 items-center rounded bg-white px-5 text-sm font-semibold text-slate-950 hover:bg-slate-100">
              直接看免费资源 →
            </a>

            <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
              {useCases.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm leading-6 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="free-resources" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="mb-6 text-2xl font-semibold text-slate-950">现在就能使用</h2>
        <Link
          href={meetingPromptHref}
          className="group mb-5 block rounded-3xl border border-violet-200 bg-violet-50 p-6 transition hover:border-violet-400"
        >
          <h3 className="text-lg font-bold tracking-tight text-slate-950 group-hover:text-violet-800">
            免费复制会议纪要提示词（无需邮箱）
          </h3>
          <p className="mt-2 text-sm leading-7 text-slate-700">把会议记录整理成纪要和行动项。打开提示词页面即可复制，在 ChatGPT 中试用。</p>
          <span className="mt-4 block text-sm font-semibold text-violet-700">查看提示词 →</span>
        </Link>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {packCards.map((pack) => (
            <Link key={pack.title} href={pack.href} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-emerald-400">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-50 text-sm font-bold text-violet-700">
                AI
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-950 group-hover:text-emerald-700">{pack.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{pack.desc}</p>
              <span className="mt-5 block text-sm font-semibold text-emerald-700">立即阅读 →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="text-sm font-semibold text-violet-700">可选</div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">登记工作包需求</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            想建议下一套工作包的主题？表单只记录邮箱和感兴趣的主题，不会即时发送下载文件。使用上方免费资源无需填写。
          </p>
          <LeadCaptureForm source="free-ai-pack-page" />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr,1.1fr] lg:px-8">
          <div>
            <div className="text-sm font-semibold text-violet-700">下一步</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">先试一件事，再决定要不要进阶</h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-slate-600">
            <p>
              选一篇与你今天工作最接近的教程，照着步骤做一次，并检查输出是否真的能用。
            </p>
            <p>
              需要更完整的模板或一对一协助时，再比较付费 Prompt 包与咨询服务的交付内容。
            </p>
            <div className="pt-2">
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/products/ai-office-prompt-pack"
                  className="inline-flex items-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-violet-700"
                >
                  查看 ¥29.9 办公 Prompt 包
                </Link>
                <Link
                  href="/guides"
                  className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-violet-700 transition hover:border-violet-200 hover:bg-violet-50"
                >
                  先看 AI 教程
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

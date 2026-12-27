import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
    <main className="bg-white text-neutral-950">
      <section className="border-b border-neutral-200 bg-[#f6f6f3]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div>
            <p className="text-sm font-semibold text-emerald-700">Agent站 / 免费资源</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
              免费 AI 资源，从一件工作开始
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              已公开的提示词和教程可以直接浏览，不需要留下邮箱。想要更集中的工作包，也可以登记你希望优先制作的主题。
            </p>
            <a href="#free-resources" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded bg-neutral-950 px-5 text-sm font-semibold text-white hover:bg-neutral-800">
              直接看免费资源 <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>

            <div className="mt-12 grid max-w-4xl gap-x-8 border-t border-neutral-300 sm:grid-cols-2">
              {useCases.map((item) => (
                <div key={item} className="border-b border-neutral-300 py-4 text-sm leading-6 text-neutral-600">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="free-resources" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-sm font-semibold text-emerald-700">01 / 立即可用</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">现在就能使用</h2>
        <Link
          href={meetingPromptHref}
          className="group mt-8 block border-y border-neutral-300 py-7 transition hover:text-emerald-700"
        >
          <h3 className="text-xl font-semibold">
            免费复制会议纪要提示词（无需邮箱）
          </h3>
          <p className="mt-2 text-sm leading-7 text-neutral-600">把会议记录整理成纪要和行动项。打开提示词页面即可复制，在 ChatGPT 中试用。</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">查看提示词 <ArrowRight aria-hidden="true" className="h-4 w-4" /></span>
        </Link>
        <div className="grid md:grid-cols-2 md:gap-x-10">
          {packCards.map((pack) => (
            <Link key={pack.title} href={pack.href} className="group border-b border-neutral-200 py-7 transition hover:text-emerald-700">
              <h3 className="text-lg font-semibold">{pack.title}</h3>
              <p className="mt-2 text-sm leading-7 text-neutral-600">{pack.desc}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">立即阅读 <ArrowRight aria-hidden="true" className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="text-sm font-semibold text-emerald-700">02 / 下一步</p>
            <h2 className="mt-3 text-3xl font-semibold">先试一件事，再决定要不要进阶</h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-neutral-600">
            <p>
              选一篇与你今天工作最接近的教程，照着步骤做一次，并检查输出是否真的能用。
            </p>
            <p>
              如果会议纪要示例适合你的工作，可以再看看包含周报、邮件、SOP、资料总结与汇报的办公模板包。它是一次性下载的 Markdown 模板，不是订阅；购买前先确认内容和交付方式。
            </p>
            <div className="pt-2">
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  href="/products/ai-office-prompt-pack"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-neutral-950 hover:text-emerald-700"
                >
                  查看 ¥29.9 办公模板包与购买方式 <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/guides"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-emerald-700"
                >
                  先看 AI 教程 <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-semibold text-emerald-700">03 / 可选</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">登记工作包需求</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-600">
            想建议下一套工作包的主题？表单只记录邮箱和感兴趣的主题，不会即时发送下载文件。使用上方免费资源无需填写。
          </p>
          <div className="max-w-2xl [&_form]:mx-0"><LeadCaptureForm source="free-ai-pack-page" /></div>
        </div>
      </section>

    </main>
  );
}

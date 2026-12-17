import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { originalSkillProducts } from "@/lib/original-skill-products";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI新手从这里开始 - Agent站",
  description:
    "不知道 AI 怎么用？Agent站把 AI 办公、内容引流、客服成交和 AI 一人公司整理成 4 条入门路线，适合 AI 新手和小团队。",
  alternates: {
    canonical: `${siteConfig.url}/start-here`,
  },
  openGraph: {
    title: "AI新手从这里开始 - Agent站",
    description: "按你的目标选择 AI 入门路线：办公提效、内容引流、客服成交、AI 一人公司。",
    url: `${siteConfig.url}/start-here`,
    siteName: siteConfig.name,
    type: "website",
  },
};

const paths = [
  {
    label: "办公提效",
    title: "我想用 AI 写周报、邮件、会议纪要",
    desc: "适合上班族、行政、运营和小团队。先用一件日常工作练习起稿与核对，再决定是否需要现成工具。",
    steps: [
      { title: "先看办公教程", href: "/guides/ai-office-daily-workflow" },
      { title: "浏览免费 AI 资源", href: "/free-ai-pack" },
      { title: "了解办公 Skill", href: "/products/original-skills/ai-office-assistant-skill" },
    ],
  },
  {
    label: "内容引流",
    title: "我想用 AI 做小红书、短视频、文章",
    desc: "适合内容创作者、小店主和个人品牌。从选题与脚本开始，发布后再看真实反馈。",
    steps: [
      { title: "看内容选题教程", href: "/guides/xiaohongshu-ai-content-plan" },
      { title: "学短视频脚本", href: "/guides/short-video-ai-script-workflow" },
      { title: "了解内容 Skill", href: "/products/original-skills/social-content-factory-skill" },
    ],
  },
  {
    label: "客服成交",
    title: "我想用 AI 回复客户、整理话术",
    desc: "适合电商、课程、咨询和本地服务。先整理常见问题与售后边界，再让 AI 协助草拟回复。",
    steps: [
      { title: "看客服教程", href: "/guides/ai-customer-service-knowledge-base" },
      { title: "看小团队工作流", href: "/guides/ai-workflow-for-small-business" },
      { title: "了解客服 Skill", href: "/products/original-skills/customer-service-reply-skill" },
    ],
  },
  {
    label: "AI 一人公司",
    title: "我想用 AI 做副业、网站或小型服务",
    desc: "适合自由职业者、个人站长和小老板。先找到真实问题，做出可展示的成果，再考虑产品化。",
    steps: [
      { title: "看 7 天起步教程", href: "/guides/ai-one-person-company-start-guide" },
      { title: "看实际输出示例", href: "/examples" },
      { title: "了解网站经营 Skill", href: "/products/agentzhan-website-operator-skill" },
    ],
  },
];

const trustBlocks = [
  ["先免费", "先看教程和免费资源，不用一开始就付款。"],
  ["再动手", "用一个实际任务练习，保留输入、输出和修改记录。"],
  ["再选择", "确定真的有帮助后，再比较 Skill、安装服务或咨询。"],
];

export default function StartHerePage() {
  return (
    <main className="bg-white text-neutral-950">
      <header className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-semibold text-emerald-700">Agent站 / 新手入口</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">
            不知道 AI 怎么用？
            <br />
            先选一件想完成的事。
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
            办公、内容、客服或个人业务。从眼前的任务出发，先读一篇教程，再试一个小成果。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#routes"
              className="inline-flex min-h-11 items-center gap-2 rounded bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              选择一条路线 <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link href="/free-ai-pack" className="text-sm font-semibold underline decoration-neutral-300 underline-offset-4 hover:decoration-emerald-700">
              先看免费 AI 资源
            </Link>
          </div>
        </div>
      </header>

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 md:grid-cols-3 md:gap-10">
          {trustBlocks.map(([title, desc]) => (
            <div key={title} className="border-l-2 border-emerald-600 pl-4">
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="mt-1 text-sm leading-6 text-neutral-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="routes" className="scroll-mt-20 border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-semibold text-emerald-700">01 / 按目标选择</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">你现在最想解决什么？</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600">
            不必一次学完所有工具。选最接近你今天需求的一条路，按顺序试做。
          </p>

          <div className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
            {paths.map((path, index) => (
              <section key={path.label} className="grid gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:py-10">
                <div>
                  <p className="font-mono text-xs font-semibold text-emerald-700">{String(index + 1).padStart(2, "0")} / {path.label}</p>
                  <h3 className="mt-3 max-w-lg text-xl font-semibold leading-snug sm:text-2xl">{path.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-600">{path.desc}</p>
                </div>
                <ol className="divide-y divide-neutral-200 border-t border-neutral-200">
                  {path.steps.map((step, stepIndex) => (
                    <li key={step.href}>
                      <Link
                        href={step.href}
                        className="group flex min-h-14 items-center gap-4 py-3 text-sm font-medium transition hover:text-emerald-700"
                      >
                        <span className="font-mono text-xs text-neutral-400">0{stepIndex + 1}</span>
                        <span className="flex-1">{step.title}</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-semibold text-emerald-700">02 / 现成资源</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">需要重复使用的工作方法？</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-600">
                现成 Skill 包包含 Prompt、示例和检查清单。先看产品内容和交付说明，再决定是否适合自己。
              </p>
            </div>
            <Link href="/products/agentzhan-original-skills" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-emerald-700">
              查看全部 Skill <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
            {originalSkillProducts.map((product) => (
              <Link
                key={product.slug}
                href={product.path}
                className="group grid gap-2 py-6 transition hover:bg-neutral-50 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-start sm:gap-6 sm:px-3"
              >
                <span className="text-sm font-medium text-emerald-700">{product.category}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold group-hover:text-emerald-700">{product.shortTitle}</span>
                  <span className="mt-1 block text-sm leading-6 text-neutral-600">{product.outcome}</span>
                </span>
                <span className="flex items-center gap-2 text-sm font-semibold">
                  {product.priceLabel} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

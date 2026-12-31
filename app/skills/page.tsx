import type { Metadata } from "next";
import Link from "next/link";

import { PluginIcon } from "@/components/plugin-icon";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/section-header";
import { allSkills, skillBranches } from "@/lib/skills";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Skill 与 Agent 插件库｜办公、开发、营销工具",
  description:
    "按工作任务浏览 AI Skill 与 Agent 插件：Notion、Gmail、Google Drive、GitHub 等连接工具的用途、使用步骤与官方入口。先了解如何选择，再决定是否安装或配置。",
  alternates: {
    canonical: `${siteConfig.url}/skills`,
  },
  openGraph: {
    title: "AI Skill 与 Agent 插件库 - Agent站",
    description: "按工作任务了解 AI 插件的用途、配置步骤与官方入口，也可浏览独立 AI Agent 产品目录。",
    url: `${siteConfig.url}/skills`,
    siteName: siteConfig.name,
    type: "website",
  },
};

const connectedToolCount = new Set(allSkills.flatMap((skill) => skill.tools)).size;

const stats = [
  { label: "插件分类", value: `${skillBranches.length}` },
  { label: "插件介绍", value: `${allSkills.length}` },
  { label: "连接工具", value: `${connectedToolCount}+` },
];

export default function SkillsPage() {
  return (
    <main className="bg-[#fafafa]">
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950">
        <div className="absolute inset-0 bg-grid opacity-[0.06]" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-violet-100 backdrop-blur">
              Agent插件 · 外挂程式 · 自动化能力
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              AI Skill 与 Agent 插件库
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
              从你想完成的任务出发，了解可以连接邮箱、文档、代码仓库、数据库等工具的插件与工作流程。每项介绍列出用途、配置步骤及官方入口；实际可安装范围取决于你的平台、账号与权限。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#skill-list"
                className="inline-flex h-11 items-center rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-6 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(124,58,237,0.35)] transition hover:-translate-y-0.5"
              >
                查看全部插件
              </Link>
              <Link
                href="#skill-categories"
                className="inline-flex h-11 items-center rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                查看插件分类
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm leading-6 text-slate-200">
              <span className="w-full text-slate-300 sm:w-auto">还不确定要找哪一种工具？</span>
              <Link href="/guides/chatgpt-plugins-install-and-use" className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white">
                了解插件选择与配置
              </Link>
              <Link href="/zh-hk/agents" className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white">
                浏览独立 AI Agent 产品目录 →
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-3">
            <Link
              href="/products/agentzhan-original-skills"
              className="group grid gap-6 overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-br from-white via-rose-50 to-violet-50 p-6 shadow-[0_18px_56px_rgba(225,29,72,0.10)] transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-[0_24px_72px_rgba(225,29,72,0.14)]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="premium">Agent站原创</Badge>
                  <Badge variant="violet">可复制 Skill</Badge>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950">
                  自制 AI Skill 包
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  网站经营、小说连载、小红书内容、客服知识库、Prompt 产品化和线索跟进，按场景购买。
                </p>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">首批价格</div>
                <div className="mt-2 text-4xl font-black text-slate-950">¥69 起</div>
                <div className="mt-1 text-xs text-slate-500">单个 Skill 包</div>
                <div className="mt-4 text-sm font-semibold text-violet-700 transition group-hover:translate-x-0.5">
                  查看原创 Skill →
                </div>
              </div>
            </Link>

            <Link
              href="/products/ai-skill-install-service"
              className="group grid gap-6 overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-white via-violet-50 to-blue-50 p-6 shadow-[0_18px_56px_rgba(124,58,237,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-[0_24px_72px_rgba(79,70,229,0.16)]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="premium">Skill 售卖</Badge>
                  <Badge variant="violet">插件代安装</Badge>
                  <Badge variant="blue">工作流配置</Badge>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950">
                  AI Skill 插件代安装服务
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  帮用户确认需求、连接插件、测试流程并交付使用说明。适合 Notion、Gmail、Drive、GitHub、Vercel、Supabase 等工具。
                </p>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">服务价</div>
                <div className="mt-2 text-4xl font-black text-slate-950">¥68 起</div>
                <div className="mt-1 text-xs text-slate-500">先微信确认需求</div>
                <div className="mt-4 text-sm font-semibold text-violet-700 transition group-hover:translate-x-0.5">
                  查看服务 →
                </div>
              </div>
            </Link>

            <Link
              href="/products/codex-deepseek-mac-installer"
              className="group grid gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-[0_24px_72px_rgba(79,70,229,0.12)]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="premium">付费工具包</Badge>
                  <Badge variant="violet">Mac 专用</Badge>
                  <Badge variant="blue">Codex × DeepSeek</Badge>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950">
                  Mac Codex 接入 DeepSeek 自助安装包
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  为 Mac Codex 增加 DeepSeek Flash / Pro 两个独立入口，保留原本 GPT 设置。也可微信评估其他模型接入。
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="text-xs font-semibold text-slate-500">首批试用价</div>
                <div className="mt-2 text-4xl font-black text-slate-950">¥98</div>
                <div className="mt-1 text-xs text-slate-500">一次性工具包</div>
                <div className="mt-4 text-sm font-semibold text-violet-700 transition group-hover:translate-x-0.5">
                  查看详情 →
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section id="skill-categories" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeader
          eyebrow="插件分类"
          title="先选一个插件方向，再连接到真实工具"
          description="这些插件方向对应最常见的 AI 落地场景：办公自动化、开发部署、营销增长和企业流程。"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skillBranches.map((branch) => (
            <a
              key={branch.slug}
              href={`#${branch.slug}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_16px_48px_rgba(124,58,237,0.10)]"
            >
              <div className={`h-24 bg-gradient-to-br ${branch.color} p-5`}>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-lg font-bold text-white backdrop-blur">
                  {branch.title.slice(0, 2)}
                </div>
              </div>
              <div className="p-5">
                <h2 className="text-base font-semibold text-slate-950">{branch.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{branch.description}</p>
                <div className="mt-4 text-sm font-semibold text-violet-600 transition group-hover:translate-x-0.5">
                  查看插件介绍 &rarr;
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="skill-list" className="border-y border-slate-200 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="插件介绍"
            title="每个插件都说明能连接什么、能做什么"
            description="插件的价值不是一段提示词，而是把 AI 接到真实工具里，替用户完成可交付的任务。"
          />

          <div className="space-y-10">
            {skillBranches.map((branch) => (
              <div key={branch.slug} id={branch.slug} className="scroll-mt-24">
                <div className="mb-5 flex items-center gap-3">
                  <div className={`h-10 w-1.5 rounded-full bg-gradient-to-b ${branch.color}`} />
                  <div>
                    <h2 className="text-xl font-bold text-slate-950">{branch.title}</h2>
                    <p className="mt-1 text-sm text-slate-500">{branch.description}</p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {branch.skills.map((skill) => (
                    <article
                      key={skill.slug}
                      className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_16px_48px_rgba(15,23,42,0.08)]"
                    >
                      <div className="flex gap-4">
                        <PluginIcon slug={skill.slug} />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="violet">{branch.title}</Badge>
                            <Badge variant={skill.difficulty === "入门" ? "success" : skill.difficulty === "进阶" ? "blue" : "premium"}>
                              {skill.difficulty}
                            </Badge>
                            <Badge variant="muted">
                              节省：{skill.timeSaved}
                            </Badge>
                          </div>

                          <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-950">{skill.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-slate-600">{skill.outcome}</p>

                          <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                            <div>
                              <span className="font-semibold text-slate-900">适合：</span>
                              {skill.audience}
                            </div>
                            <div>
                              <span className="font-semibold text-slate-900">节省：</span>
                              {skill.timeSaved}
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-slate-400">连接工具</span>
                            {skill.tools.map((tool) => (
                              <span key={tool} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                                {tool}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                            <span className="text-sm text-slate-500">{skill.relatedPack}</span>
                            <div className="flex flex-wrap gap-2">
                              <a
                                href={skill.installUrl}
                                target={skill.installUrl.startsWith("http") ? "_blank" : undefined}
                                rel={skill.installUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                                className="inline-flex h-10 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
                              >
                                {skill.installLabel}
                              </a>
                              <Link
                                href={skill.href}
                                className="inline-flex h-10 items-center rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition group-hover:bg-violet-700"
                              >
                                中文介绍
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

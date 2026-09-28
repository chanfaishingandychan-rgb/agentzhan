import type { Metadata } from "next";

import { AgentSubmissionPage } from "@/components/agent-submission-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "提交 AI 产品",
  description: "免费提交 AI Agent、工具或自动化产品，经审核后在 Agentzhan 产品目录公开。",
  alternates: {
    canonical: `${siteConfig.url}/zh-cn/agents/submit`,
    languages: {
      en: `${siteConfig.url}/agents/submit`,
      "zh-HK": `${siteConfig.url}/zh-hk/agents/submit`,
      "zh-CN": `${siteConfig.url}/zh-cn/agents/submit`,
    },
  },
  openGraph: {
    title: "免费提交 AI 产品到 Agent站",
    description: "免费提交 AI Agent、工具或自动化产品，经审核后在 Agentzhan 产品目录公开。",
    url: `${siteConfig.url}/zh-cn/agents/submit`,
    siteName: siteConfig.name,
    locale: "zh_CN",
    type: "website",
  },
};

export default function Page() {
  return <AgentSubmissionPage locale="zh-cn" />;
}

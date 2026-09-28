import type { Metadata } from "next";

import { AgentSubmissionPage } from "@/components/agent-submission-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "提交 AI 產品",
  description: "免費提交 AI Agent、工具或自動化產品，經審核後在 Agentzhan 產品目錄公開。",
  alternates: {
    canonical: `${siteConfig.url}/zh-hk/agents/submit`,
    languages: {
      en: `${siteConfig.url}/agents/submit`,
      "zh-HK": `${siteConfig.url}/zh-hk/agents/submit`,
      "zh-CN": `${siteConfig.url}/zh-cn/agents/submit`,
    },
  },
  openGraph: {
    title: "免費提交 AI 產品到 Agent站",
    description: "免費提交 AI Agent、工具或自動化產品，經審核後在 Agentzhan 產品目錄公開。",
    url: `${siteConfig.url}/zh-hk/agents/submit`,
    siteName: siteConfig.name,
    locale: "zh_HK",
    type: "website",
  },
};

export default function Page() {
  return <AgentSubmissionPage locale="zh-hk" />;
}

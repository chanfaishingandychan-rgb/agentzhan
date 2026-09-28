import type { Metadata } from "next";

import { AgentSubmissionPage } from "@/components/agent-submission-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Submit an AI product",
  description: "Submit an AI agent, tool or automation to the Agentzhan directory for review.",
  alternates: {
    canonical: `${siteConfig.url}/agents/submit`,
    languages: {
      en: `${siteConfig.url}/agents/submit`,
      "zh-HK": `${siteConfig.url}/zh-hk/agents/submit`,
      "zh-CN": `${siteConfig.url}/zh-cn/agents/submit`,
    },
  },
  openGraph: {
    title: "Submit an AI product to Agentzhan",
    description: "Submit an AI agent, tool or automation to the Agentzhan directory for review.",
    url: `${siteConfig.url}/agents/submit`,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return <AgentSubmissionPage locale="en" />;
}

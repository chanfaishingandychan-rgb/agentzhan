import type { Metadata } from "next";

import { AgentProductPage } from "@/components/agent-product-page";
import { getAgentProductBySlug } from "@/lib/agent-marketplace";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getAgentProductBySlug(slug);
  if (!product) return { title: "找不到产品" };

  return {
    title: `${product.name} — AI Agent 产品资料`,
    description: product.tagline,
    alternates: {
      canonical: `${siteConfig.url}/zh-cn/agents/${slug}`,
      languages: {
        en: `${siteConfig.url}/agents/${slug}`,
        "zh-HK": `${siteConfig.url}/zh-hk/agents/${slug}`,
        "zh-CN": `${siteConfig.url}/zh-cn/agents/${slug}`,
      },
    },
    openGraph: {
      title: product.name,
      description: product.tagline,
      url: `${siteConfig.url}/zh-cn/agents/${slug}`,
      type: "website",
      locale: "zh_CN",
    },
  };
}

export default async function AgentDetailZhCnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <AgentProductPage slug={slug} locale="zh-cn" />;
}

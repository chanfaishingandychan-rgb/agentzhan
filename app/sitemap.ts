import type { MetadataRoute } from "next";

import { getAllCollections } from "@/lib/collections";
import { getAgentMarketplaceSnapshot } from "@/lib/agent-marketplace";
import { exampleCases } from "@/lib/examples";
import { getAllGuides } from "@/lib/guides";
import { industries } from "@/lib/industries";
import { learnTasks } from "@/lib/learn";
import { getLatestAiNewsForSite } from "@/lib/news";
import { getAllNovels } from "@/lib/novels";
import { originalSkillProducts } from "@/lib/original-skill-products";
import { getAllPrompts } from "@/lib/prompts";
import { allSkills } from "@/lib/skills";
import { categories, siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const promptEntries = getAllPrompts().map((prompt) => ({
    url: `${siteConfig.url}/prompt/${prompt.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const categoryEntries = categories.map((category) => ({
    url: `${siteConfig.url}/category/${category.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const industryEntries = industries.map((industry) => ({
    url: `${siteConfig.url}/industry/${industry.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.78,
  }));

  const collectionEntries = getAllCollections().map((collection) => ({
    url: `${siteConfig.url}/collections/${collection.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const guideEntries = getAllGuides().map((guide) => ({
    url: `${siteConfig.url}/guides/${guide.slug}`,
    lastModified: guide.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.83,
  }));

  const skillEntries = allSkills.map((skill) => ({
    url: `${siteConfig.url}/skills/${skill.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const newsEntries = await getLatestAiNewsForSitemap();
  const learnEntries = learnTasks.map((task) => ({
    url: `${siteConfig.url}/learn/${task.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.82,
  }));
  const novelEntries = getAllNovels().flatMap((novel) => [
    {
      url: `${siteConfig.url}/novels/${novel.slug}`,
      lastModified: novel.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.78,
    },
  ]);
  const originalSkillProductEntries = originalSkillProducts.map((product) => ({
    url: `${siteConfig.url}${product.path}`,
    changeFrequency: "monthly" as const,
    priority: 0.86,
  }));
  const exampleEntries = exampleCases.map((example) => ({
    url: `${siteConfig.url}/examples/${example.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.82,
  }));
  const agentSnapshot = await getAgentMarketplaceSnapshot("all");
  const agentProductEntries = agentSnapshot.source === "supabase"
    ? agentSnapshot.products.flatMap((product) => [
        {
          url: `${siteConfig.url}/agents/${product.slug}`,
          lastModified: product.publishedAt,
          changeFrequency: "weekly" as const,
          priority: 0.82,
        },
        {
          url: `${siteConfig.url}/zh-hk/agents/${product.slug}`,
          lastModified: product.publishedAt,
          changeFrequency: "weekly" as const,
          priority: 0.76,
        },
        {
          url: `${siteConfig.url}/zh-cn/agents/${product.slug}`,
          lastModified: product.publishedAt,
          changeFrequency: "weekly" as const,
          priority: 0.76,
        },
      ])
    : [];

  return [
    {
      url: siteConfig.url,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/services/report-workshop`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/start-here`,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${siteConfig.url}/agents`,
      changeFrequency: "daily",
      priority: 0.94,
    },
    {
      url: `${siteConfig.url}/zh-hk/agents`,
      changeFrequency: "daily",
      priority: 0.86,
    },
    {
      url: `${siteConfig.url}/zh-cn/agents`,
      changeFrequency: "daily",
      priority: 0.86,
    },
    {
      url: `${siteConfig.url}/agents/submit`,
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${siteConfig.url}/zh-hk/agents/submit`,
      changeFrequency: "monthly",
      priority: 0.74,
    },
    {
      url: `${siteConfig.url}/zh-cn/agents/submit`,
      changeFrequency: "monthly",
      priority: 0.74,
    },
    ...agentProductEntries,
    {
      url: `${siteConfig.url}/examples`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...exampleEntries,
    {
      url: `${siteConfig.url}/skills`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/news`,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/learn`,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    {
      url: `${siteConfig.url}/guides`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/free-ai-pack`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/collections`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/consulting`,
      changeFrequency: "monthly",
      priority: 0.82,
    },
    {
      url: `${siteConfig.url}/services/chatgpt-setup`,
      changeFrequency: "monthly",
      priority: 0.86,
    },
    {
      url: `${siteConfig.url}/community`,
      changeFrequency: "daily",
      priority: 0.82,
    },
    {
      url: `${siteConfig.url}/novels`,
      changeFrequency: "weekly",
      priority: 0.84,
    },
    {
      url: `${siteConfig.url}/products/codex-deepseek-mac-installer`,
      changeFrequency: "monthly",
      priority: 0.86,
    },
    {
      url: `${siteConfig.url}/products/ai-office-prompt-pack`,
      changeFrequency: "monthly",
      priority: 0.86,
    },
    {
      url: `${siteConfig.url}/products/ai-skill-install-service`,
      changeFrequency: "monthly",
      priority: 0.86,
    },
    {
      url: `${siteConfig.url}/products/agentzhan-original-skills`,
      changeFrequency: "monthly",
      priority: 0.86,
    },
    {
      url: `${siteConfig.url}/products/agentzhan-website-operator-skill`,
      changeFrequency: "monthly",
      priority: 0.86,
    },
    ...originalSkillProductEntries,
    ...skillEntries,
    ...guideEntries,
    ...learnEntries,
    ...novelEntries,
    ...newsEntries,
    ...collectionEntries,
    ...industryEntries,
    ...categoryEntries,
    ...promptEntries,
  ];
}

async function getLatestAiNewsForSitemap() {
  try {
    const news = await getLatestAiNewsForSite(20);
    return news.map((item) => ({
      url: `${siteConfig.url}/news/${item.slug}`,
      lastModified: item.publishedAt,
      changeFrequency: "daily" as const,
      priority: 0.7,
    }));
  } catch {
    return [];
  }
}

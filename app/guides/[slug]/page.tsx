import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CopyButton } from "@/components/copy-button";
import { LeadCaptureForm } from "@/components/lead-capture-form";
import { TrackedLink } from "@/components/tracked-link";
import { getAllGuides, getGuideBySlug, getRelatedGuides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: {
      canonical: `${siteConfig.url}/guides/${guide.slug}`,
    },
    openGraph: {
      title: `${guide.title} - Agent站 AI教程`,
      description: guide.description,
      url: `${siteConfig.url}/guides/${guide.slug}`,
      siteName: siteConfig.name,
      type: "article",
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedGuides = getRelatedGuides(guide.slug, 3);
  const productCta = guide.productCta ?? {
    eyebrow: "先免费试做",
    title: "浏览公开的 AI 资源",
    description: "从教程和提示词中挑一个适合自己的任务，实际试做并核对结果。",
    href: "/free-ai-pack",
    priceLabel: "查看免费资源 →",
  };
  const ctaContent = (
    <>
      <div className="text-sm font-semibold text-emerald-700">{productCta.eyebrow}</div>
      <div className="mt-2 text-lg font-semibold">{productCta.title}</div>
      <p className="mt-2 text-sm leading-6 text-neutral-600">{productCta.description}</p>
      <div className="mt-4 text-sm font-semibold text-neutral-950">{productCta.priceLabel}</div>
    </>
  );
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt ?? guide.updatedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    mainEntityOfPage: `${siteConfig.url}/guides/${guide.slug}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="bg-white text-neutral-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
            <Link href="/" className="transition hover:text-emerald-700">首页</Link>
            <span>/</span>
            <Link href="/guides" className="transition hover:text-emerald-700">AI教程</Link>
            <span>/</span>
            <span className="text-neutral-700">{guide.shortTitle}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="font-semibold text-emerald-700">
              {guide.category}
            </span>
            <span className="text-neutral-500">
              {guide.readingTime}
            </span>
            <span className="text-neutral-500">
              {guide.audience}
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-neutral-600 sm:text-lg">{guide.description}</p>
          <div className="mt-8 max-w-3xl border-l-2 border-emerald-600 pl-5">
            <div className="text-sm font-semibold text-emerald-800">读完可以做到</div>
            <p className="mt-1 text-base leading-8 text-neutral-700">{guide.outcome}</p>
          </div>
        </div>
      </section>

      <article className="mx-auto grid max-w-5xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14 lg:px-8 lg:py-14">
        <div className="min-w-0">
          <details className="mb-8 border-y border-neutral-200 py-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold">本文目录</summary>
            <ol className="mt-3 space-y-2">
              {guide.steps.map((section, index) => (
                <li key={section.title}>
                  <a href={`#step-${index + 1}`} className="block py-1 text-sm leading-6 text-neutral-600 hover:text-emerald-700">
                    {String(index + 1).padStart(2, "0")} {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </details>
          <section className="border-b border-neutral-200 pb-10">
            <div className="space-y-5 text-[1.03rem] leading-9 text-neutral-800">
              {guide.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="divide-y divide-neutral-200">
            {guide.steps.map((section, index) => (
              <section id={`step-${index + 1}`} key={section.title} className="scroll-mt-24 py-9 sm:py-11">
                <div className="flex items-start gap-4">
                  <span className="pt-1 font-mono text-sm text-emerald-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-semibold leading-snug sm:text-2xl">{section.title}</h2>
                </div>
                <div className="mt-5 space-y-4 text-base leading-8 text-neutral-700">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.resource && (
                  <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-1">
                    <Link
                      href={section.resource.href}
                      className="inline-flex min-h-11 items-center text-sm font-semibold text-emerald-900 underline underline-offset-4 hover:text-emerald-700 focus-visible:outline-emerald-800"
                    >
                      {section.resource.title}
                    </Link>
                  </div>
                )}
              </section>
            ))}
          </section>

          <section className="mt-2 border-y border-neutral-200 bg-neutral-50 py-8 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold sm:text-2xl">可直接复制的 Prompt</h2>
              <CopyButton text={guide.prompt} />
            </div>
            <pre className="mt-5 whitespace-pre-wrap break-words rounded border border-neutral-200 bg-white p-5 text-sm leading-7 text-neutral-700">
              {guide.prompt}
            </pre>
          </section>

          <section className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold sm:text-2xl">操作检查清单</h2>
              <ul className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
                {guide.checklist.map((item) => (
                  <li key={item} className="py-3 text-sm leading-7 text-neutral-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold sm:text-2xl">常见问题</h2>
              <div className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
                {guide.faqs.map((item) => (
                  <div key={item.question} className="py-4">
                    <h3 className="font-semibold">{item.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-12 rounded bg-neutral-950 p-6 text-white sm:p-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-sm font-semibold text-emerald-400">登记需求</div>
              <h2 className="mt-2 text-2xl font-semibold">你希望下一份工作包解决什么？</h2>
              <p className="mt-3 text-sm leading-7 text-neutral-300">
                可登记你感兴趣的主题；目前不会即时寄送文件。你也可以直接浏览站内已公开的免费教程和提示词。
              </p>
            </div>
            <LeadCaptureForm source={`guide-${guide.slug}`} />
          </section>
        </div>

        <aside className="h-fit space-y-7 lg:sticky lg:top-24">
          <nav aria-label="本文目录" className="border-t border-neutral-900 pt-4">
            <h2 className="text-sm font-semibold">本文目录</h2>
            <ol className="mt-3 space-y-2">
              {guide.steps.map((section, index) => (
                <li key={section.title}>
                  <a href={`#step-${index + 1}`} className="block text-sm leading-6 text-neutral-600 hover:text-emerald-700">
                    {String(index + 1).padStart(2, "0")} {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <section className="border-t border-neutral-200 pt-4">
            <h2 className="text-sm font-semibold">站内相关资源</h2>
            <div className="mt-3 divide-y divide-neutral-200">
              {guide.related.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-3 text-sm font-medium text-neutral-700 transition hover:text-emerald-700"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </section>

          <section className="border-t border-neutral-200 pt-4">
            <h2 className="text-sm font-semibold">继续阅读</h2>
            <div className="mt-3 divide-y divide-neutral-200">
              {relatedGuides.map((item) => (
                <Link
                  key={item.slug}
                  href={`/guides/${item.slug}`}
                  className="block py-3 text-sm text-neutral-600 transition hover:text-emerald-700"
                >
                  {item.shortTitle}
                </Link>
              ))}
            </div>
          </section>

          {guide.productCta ? (
            <TrackedLink
              href={productCta.href}
              eventName="guide-product-cta"
              className="block rounded border border-neutral-200 p-5 transition hover:border-emerald-600"
            >
              {ctaContent}
            </TrackedLink>
          ) : (
            <Link
              href={productCta.href}
              className="block rounded border border-neutral-200 p-5 transition hover:border-emerald-600"
            >
              {ctaContent}
            </Link>
          )}

          <TrackedLink
            href="/consulting"
            eventName="guide-consulting-cta"
            className="block rounded bg-neutral-950 p-5 text-white transition hover:bg-neutral-800"
          >
            <div className="text-sm font-semibold text-emerald-400">需要落地到你的业务？</div>
            <div className="mt-2 text-lg font-semibold">找 Agent站 做 AI 咨询</div>
            <div className="mt-4 text-sm font-semibold text-white">查看服务 →</div>
          </TrackedLink>
        </aside>
      </article>
    </main>
  );
}

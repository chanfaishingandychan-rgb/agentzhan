"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

const packOptions = [
  { value: "free-prompt-pack", label: "AI 提效 Prompt" },
  { value: "xiaohongshu-content-pack", label: "小红书内容" },
  { value: "ecommerce-sales-pack", label: "电商成交话术" },
  { value: "office-productivity-pack", label: "AI 办公模板" },
  { value: "enterprise-ai-workflow", label: "企业 AI 工作流" },
];

export function LeadCaptureForm({ source = "homepage-free-pack" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [interestedPack, setInterestedPack] = useState("free-prompt-pack");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) {
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          interestedPack,
          source,
        }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || "提交失败，请稍后再试。");
      }

      setSubmitted(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "提交失败，请稍后再试。");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="mt-8 rounded border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-800">
        需求已登记。工作包不会即时寄送；你可以先使用站内已公开的免费教程和提示词。
      </div>
    );
  }

  return (
    <form className="mx-auto mt-8 max-w-2xl rounded border border-slate-200 bg-white p-3" onSubmit={handleSubmit}>
      <div className="grid gap-3 sm:grid-cols-[1fr,1fr,auto]">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="输入邮箱，登记工作包需求"
          aria-label="邮箱地址"
          className="h-12 w-full rounded border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-100"
        />
        <select
          value={interestedPack}
          onChange={(event) => setInterestedPack(event.target.value)}
          aria-label="最感兴趣的主题"
          className="h-12 w-full rounded border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-100"
        >
          {packOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "提交中" : "登记需求"}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
      <p className="px-2 pt-3 text-left text-xs leading-5 text-slate-500">提交后只记录你的需求和邮箱，不会即时寄送工作包。</p>
      {errorMessage ? <p className="px-2 pt-3 text-left text-xs font-medium text-red-600">{errorMessage}</p> : null}
    </form>
  );
}

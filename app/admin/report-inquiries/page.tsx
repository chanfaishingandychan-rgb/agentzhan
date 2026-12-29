import type { Metadata } from "next";
import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "報表詢價管理", robots: { index: false, follow: false } };

export default async function ReportInquiriesPage() {
  const client = createServiceClient();
  const result = client ? await client.from("agent_audit_logs").select("entity_id,created_at,after_data").eq("entity_type", "report_workshop_inquiry").order("created_at", { ascending: false }).limit(200) : null;
  return <main className="mx-auto max-w-5xl px-5 py-10"><Link href="/admin" className="text-sm font-semibold text-emerald-800">返回營運中心</Link><h1 className="mt-4 text-3xl font-semibold">報表工作室詢價</h1><p className="mt-2 text-sm text-slate-600">私人管理頁面；測試資料以 example.invalid 結尾，請勿聯絡或計入成績。</p>
    {!result || result.error ? <p className="mt-6 text-red-700">暫時未能讀取資料。</p> : <div className="mt-6 space-y-3">{result.data.length === 0 && <p>暫無詢價。</p>}{result.data.map(row => {
      const data = row.after_data as Record<string, string | boolean> | null;
      const email = String(data?.email ?? "");
      return <article key={row.entity_id} className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold">{row.entity_id} {email.endsWith("@example.invalid") && "（測試）"}</h2><p className="mt-1 text-xs text-slate-500">{new Date(row.created_at).toLocaleString("zh-HK", { timeZone:"Asia/Hong_Kong" })}</p><p className="mt-3 break-all text-sm">{email}</p><p className="mt-2 text-sm">{String(data?.reportType ?? "")} · {String(data?.frequency ?? "")} · {String(data?.format ?? "")}</p><p className="mt-3 whitespace-pre-wrap break-words text-sm">{String(data?.requirements ?? "")}</p></article>;
    })}</div>}
  </main>;
}

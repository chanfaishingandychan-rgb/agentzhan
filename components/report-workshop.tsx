"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, Download, Boxes, CalendarClock, FileSpreadsheet } from "lucide-react";

const reports = [
  { id: "sales", title: "營業分析", icon: BarChart3, heading: "每週營業額及客流", intro: "每日銷售走勢、客流與平均消費，一眼看出旺日。", metric: "HK$170,000", metricLabel: "本週營業額", secondary: "1,240 人", secondaryLabel: "總客流", column: "營業額（HK$）", labels: ["週一","週二","週三","週四","週五","週六","週日"], values: [18200,19800,21000,23000,27600,32400,28000], extraHeading: "客流", extra: [140,150,155,172,200,230,193], insight: "週六營業額最高，較週一高 78%；可預早安排周末人手。" },
  { id: "inventory", title: "庫存成本", icon: Boxes, heading: "每月食材成本及庫存", intro: "分類成本、期末存貨、異常耗用，方便核對採購。", metric: "HK$52,400", metricLabel: "本月食材成本", secondary: "30.8%", secondaryLabel: "食材成本率", column: "成本（HK$）", labels: ["肉類","海鮮","蔬菜","主食","調味","其他"], values: [18500,10800,7200,8400,4800,2700], extraHeading: "期末存貨（HK$）", extra: [3100,1800,900,1350,620,430], insight: "肉類佔成本約 35%，優先核對用量與入貨單價。" },
  { id: "staff", title: "排班工時", icon: CalendarClock, heading: "每週工時及人手分布", intro: "每日在崗工時、人手需求與超時，協助制定下一週排班。", metric: "416 小時", metricLabel: "本週在崗工時", secondary: "14 小時", secondaryLabel: "超時工時", column: "在崗工時", labels: ["週一","週二","週三","週四","週五","週六","週日"], values: [48,48,52,52,64,76,76], extraHeading: "超時工時", extra: [0,0,1,1,2,5,5], insight: "週六及週日佔全週工時近 37%；可集中安排兼職支援。" },
] as const;

const money = new Intl.NumberFormat("zh-HK");
const field = "w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100";
const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900 focus-visible:outline-emerald-800 disabled:opacity-60";

export function ReportWorkshop() {
  const [active, setActive] = useState<(typeof reports)[number]["id"]>("sales");
  const [reportType, setReportType] = useState("sales");
  const [receipt, setReceipt] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const report = reports.find((item) => item.id === active)!;
  const max = Math.max(...report.values);

  function download() {
    const csv = [ [ "日期／分類", report.column, report.extraHeading ].join(","), ...report.labels.map((label, index) => [label, report.values[index], report.extra[index]].join(",")) ].join("\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "report-demo-" + report.id + ".csv"; link.click(); URL.revokeObjectURL(url);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/report-inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok || !result.reference) throw new Error(result.error || "暫時未能提交，請稍後再試。");
      setReceipt(result.reference);
    } catch (err) {
      setError(err instanceof Error ? err.message : "暫時未能提交，請稍後再試。");
    } finally { setBusy(false); }
  }

  return (
    <main lang="zh-HK" className="bg-[#f5f6f2] text-slate-950">
      <section className="border-b border-slate-200 bg-[#102e2a] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <Link href="/" className="text-sm text-emerald-200 underline underline-offset-4">返回 Agent站</Link>
            <div className="mt-6 text-xs font-semibold tracking-[.16em] text-emerald-200">REPORT STUDIO · 香港</div>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">把每日數字，變成<br className="hidden sm:block" />清晰的營運報表。</h1>
            <p className="mt-5 max-w-lg text-base leading-8 text-emerald-50/90">為餐飲、零售及小型企業整理 Excel 或 CSV 資料，按你的業務需要製作每日、每週或每月報表。先看示範，再決定是否委託。</p>
            <div className="mt-7 flex flex-wrap gap-3"><a href="#examples" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#102e2a] hover:bg-emerald-50">查看實際示範</a><a href="#inquiry" className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 px-5 py-3 text-sm font-semibold hover:bg-white/10">客製報表詢價 <ArrowRight className="h-4 w-4" /></a></div>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 sm:p-7">
            <div className="text-sm text-emerald-100">示範 · 每週營運概覽</div><div className="mt-3 text-4xl font-semibold">HK$170,000</div><div className="mt-1 text-xs text-emerald-100">虛構數據 · 非客戶業績</div>
            <div className="mt-7 flex h-36 items-end gap-2 border-b border-white/30 pb-2" aria-hidden="true">{reports[0].values.map((value,i) => <div key={i} className="flex-1 rounded-t-md bg-emerald-300" style={{height: (value / 32400 * 100) + "%"}} />)}</div><div className="mt-2 flex justify-between text-[10px] text-emerald-100">{reports[0].labels.map(label => <span key={label}>{label}</span>)}</div>
          </div>
        </div>
      </section>

      <section id="examples" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12 sm:px-8">
        <p className="text-sm font-semibold text-emerald-800">01 / 報表作品示範</p><h2 className="mt-2 text-3xl font-semibold">先看成品，再選擇所需分析</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">以下僅為虛構示範數據；可切換報表並下載 CSV。</p>
        <div className="mt-6 grid gap-2 sm:grid-cols-3" role="group" aria-label="報表種類">{reports.map(item => <button key={item.id} type="button" aria-pressed={active === item.id} onClick={() => setActive(item.id)} className={"flex items-center gap-3 rounded-lg border p-4 text-left font-semibold transition " + (active === item.id ? "border-emerald-800 bg-emerald-800 text-white" : "border-slate-200 bg-white text-slate-800 hover:border-emerald-600")}><item.icon className="h-5 w-5" />{item.title}</button>)}</div>
        <article className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <header className="flex flex-wrap items-start justify-between gap-4"><div><h3 className="text-xl font-semibold">{report.heading}</h3><p className="mt-2 text-sm text-slate-600">{report.intro}</p></div><button onClick={download} type="button" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:border-emerald-700"><Download className="h-4 w-4" />下載示範 CSV</button></header>
          <div className="mt-6 grid gap-3 grid-cols-2"><div className="rounded-xl bg-[#edf5f0] p-4"><p className="text-xs text-emerald-800">{report.metricLabel}</p><p className="mt-2 text-xl font-semibold text-[#103f32] sm:text-3xl">{report.metric}</p></div><div className="rounded-xl bg-slate-100 p-4"><p className="text-xs text-slate-600">{report.secondaryLabel}</p><p className="mt-2 text-xl font-semibold sm:text-3xl">{report.secondary}</p></div></div>
          <div className="mt-8 grid gap-8 lg:grid-cols-2"><div><p className="mb-4 text-sm font-semibold">{report.column}</p><div className="space-y-3">{report.labels.map((label, index) => <div key={label} className="grid grid-cols-[3rem_1fr_4.3rem] items-center gap-2 text-xs"><span>{label}</span><div className="h-5 rounded bg-emerald-50"><div className="h-full rounded bg-emerald-700" style={{width: (report.values[index] / max * 100) + "%"}} /></div><span className="text-right tabular-nums">{money.format(report.values[index])}</span></div>)}</div></div>
          <div className="overflow-x-auto"><table className="w-full text-left text-xs"><thead><tr className="border-b border-slate-300 text-slate-600"><th className="py-2">日期／分類</th><th className="py-2 text-right">{report.column}</th><th className="py-2 text-right">{report.extraHeading}</th></tr></thead><tbody>{report.labels.map((label,index) => <tr key={label} className="border-b border-slate-100"><td className="py-2">{label}</td><td className="py-2 text-right tabular-nums">{money.format(report.values[index])}</td><td className="py-2 text-right tabular-nums">{money.format(report.extra[index])}</td></tr>)}</tbody></table></div></div>
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900"><strong>示範洞察：</strong>{report.insight}</div>
          <a href="#inquiry" onClick={() => setReportType(active)} className={button + " mt-6"}>我想訂製同類報表 <ArrowRight className="h-4 w-4" /></a>
        </article>
      </section>

      <section className="border-y border-slate-200 bg-white"><div className="mx-auto max-w-6xl px-5 py-10 sm:px-8"><p className="text-sm font-semibold text-emerald-800">02 / 服務流程</p><h2 className="mt-2 text-2xl font-semibold">由需求到交付，只需三步</h2><div className="mt-6 grid gap-4 sm:grid-cols-3">{[["01","告訴我們需求","選擇報表類型、週期和目前資料格式。"],["02","確認報價與交付","根據資料和工作量確認內容及收費，未確認不收費。"],["03","交付客製報表","可議定一次性、每日、每週或每月服務。"]].map(([num,title,description]) => <div className="rounded-xl border border-slate-200 p-5" key={num}><span className="text-sm font-semibold text-emerald-700">{num}</span><h3 className="mt-3 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></div>)}</div></div></section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <p className="text-sm font-semibold text-emerald-800">詢價前先了解</p>
          <h2 className="mt-2 text-2xl font-semibold">常見問題</h2>
          <div className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
            <details className="group py-4">
              <summary className="cursor-pointer text-sm font-semibold text-slate-950">現在要上傳 Excel 或客戶資料嗎？</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">不用。這個詢價表單沒有檔案上傳，只需概括描述報表需求；請勿填寫客戶、員工或公司機密資料。</p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer text-sm font-semibold text-slate-950">提交詢價後會即時收費嗎？</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">不會。提交表單只是說明需求，不等於下單。服務內容與報價需另行確認。</p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer text-sm font-semibold text-slate-950">多久能收到報表？</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">交付時間取決於資料狀態、報表範圍及更新頻率；詢價階段不承諾固定時限，需在確認需求時議定。</p>
            </details>
          </div>
          <Link href="/guides/ai-office-daily-workflow" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
            想先自行整理？看免費 AI 辦公教程 <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="inquiry" className="mx-auto grid max-w-6xl scroll-mt-20 gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[.7fr_1.3fr]">
        <div><FileSpreadsheet className="h-9 w-9 text-emerald-800" /><p className="mt-4 text-sm font-semibold text-emerald-800">03 / 客製化詢價</p><h2 className="mt-2 text-3xl font-semibold">你想做甚麼報表？</h2><p className="mt-3 text-sm leading-7 text-slate-600">填寫基本需求，我們按實際工作量回覆報價。毋須上傳原始檔案，不需要付款，也請勿提交個人、客戶、員工或公司機密資料。</p></div>
        {receipt ? <div className="h-fit rounded-xl border border-emerald-200 bg-emerald-50 p-6" role="status"><CheckCircle2 className="h-7 w-7 text-emerald-700" /><h3 className="mt-2 font-semibold text-emerald-900">詢價已成功登記</h3><p className="mt-2 text-sm text-emerald-900">參考編號：{receipt}。我們會按需求使用你提供的電郵跟進。</p></div> :
        <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">報表類型<select name="reportType" value={reportType} onChange={e=>setReportType(e.target.value)} className={field+" mt-2"}><option value="sales">營業分析</option><option value="inventory">庫存成本</option><option value="staff">排班工時</option><option value="other">其他客製報表</option></select></label><label className="text-sm font-semibold">報表週期<select name="frequency" className={field+" mt-2"}><option value="one-off">一次性</option><option value="daily">每日</option><option value="weekly">每週</option><option value="monthly">每月</option></select></label><label className="text-sm font-semibold sm:col-span-2">現有資料格式<select name="format" className={field+" mt-2"}><option value="excel">Excel</option><option value="csv">CSV</option><option value="pdf">PDF</option><option value="other">其他／尚未整理</option></select></label></div>
          <label className="mt-4 block text-sm font-semibold">想分析甚麼？<textarea name="requirements" required minLength={5} maxLength={1000} rows={5} placeholder="例如：每天比較堂食與外賣營業額，再整理每週趨勢。" className={field+" mt-2"} /></label>
          <label className="mt-4 block text-sm font-semibold">聯絡電郵<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="name@example.com" className={field+" mt-2"} /></label>
          <label className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-600"><input type="checkbox" name="consent" value="yes" required className="mt-1" />我同意儲存以上資料，只用於此次報表詢價與聯絡；不加入推廣郵件名單。</label>
          <label className="absolute -left-[9999px]" aria-hidden="true">請留空<input name="website" tabIndex={-1} autoComplete="off" /></label>
          {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
          <button className={button+" mt-5 w-full sm:w-auto"} disabled={busy} type="submit">{busy ? "提交中…" : "提交客製詢價"} <ArrowRight className="h-4 w-4" /></button>
        </form>}
      </section>
    </main>
  );
}

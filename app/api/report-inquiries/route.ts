import { createHash, randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

const reportTypes = new Set(["sales", "inventory", "staff", "other"]);
const frequencies = new Set(["one-off", "daily", "weekly", "monthly"]);
const formats = new Set(["excel", "csv", "pdf", "other"]);
const entity = "report_workshop_inquiry";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin && origin !== "https://agentzhan.com" && origin !== "https://www.agentzhan.com") {
    return NextResponse.json({ error: "來源無效。" }, { status: 403 });
  }
  let payload: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 6000) return NextResponse.json({ error: "內容太長。" }, { status: 413 });
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
    payload = value;
  } catch { return NextResponse.json({ error: "請求格式錯誤。" }, { status: 400 }); }
  const get = (key: string) => typeof payload[key] === "string" ? payload[key].trim() : "";
  const email = get("email").toLowerCase();
  const requirements = get("requirements");
  const reportType = get("reportType"), frequency = get("frequency"), format = get("format");
  if (get("website") || get("consent") !== "yes" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || requirements.length < 5 || requirements.length > 1000 || !reportTypes.has(reportType) || !frequencies.has(frequency) || !formats.has(format)) {
    return NextResponse.json({ error: "請檢查必填項目和聯絡電郵。" }, { status: 400 });
  }
  const client = createServiceClient();
  if (!client) return NextResponse.json({ error: "服務暫時未能接受詢價，請稍後再試。" }, { status: 503 });
  const actorId = createHash("sha256").update(email).digest("hex");
  const { count, error: countError } = await client.from("agent_audit_logs").select("id", { count: "exact", head: true }).eq("entity_type", entity).eq("actor_id", actorId).gte("created_at", new Date(Date.now() - 3600_000).toISOString());
  if (countError) return NextResponse.json({ error: "服務暫時未能接受詢價，請稍後再試。" }, { status: 503 });
  if ((count ?? 0) >= 3) return NextResponse.json({ error: "提交次數過多，請稍後再試。" }, { status: 429 });
  const reference = "RW-" + randomUUID().slice(0, 8).toUpperCase();
  const { data, error } = await client.from("agent_audit_logs").insert({
    actor_type: "user", actor_id: actorId, action: "report.inquiry_submitted", entity_type: entity, entity_id: reference,
    after_data: { email, requirements, reportType, frequency, format, consent: true, source: "agentzhan-report-workshop" },
  }).select("id").single();
  if (error || !data) return NextResponse.json({ error: "未能儲存詢價，請稍後再試。" }, { status: 503 });
  return NextResponse.json({ ok: true, reference }, { status: 201, headers: { "Cache-Control": "no-store" } });
}

import type { Metadata } from "next";
import { ReportWorkshop } from "@/components/report-workshop";

export const metadata: Metadata = {
  title: "香港客製報表服務｜營業額、庫存成本及工時分析",
  description: "查看三份互動報表示範。按需要客製 Excel、CSV 報表，一次性、每日、每週或每月交付，先了解需求再報價。",
  alternates: { canonical: "/services/report-workshop" },
};

export default function ReportWorkshopPage() {
  return <ReportWorkshop />;
}

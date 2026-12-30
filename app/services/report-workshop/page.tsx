import type { Metadata } from "next";
import { ReportWorkshop } from "@/components/report-workshop";

const title = "香港餐廳 Excel 報表服務｜營業額、盤點成本及排班工時";
const description = "專為香港餐廳店長、廚房主管及小商戶整理每日營業額、庫存成本和排班工時。免費查看三份虛構數據示範及下載 CSV；客製 Excel 報表可按日、週、月或一次性交付，先確認需求再報價。";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["香港餐廳Excel報表", "餐飲每日營業報表", "餐廳盤點成本", "排班工時報表", "客製Excel報表"],
  alternates: { canonical: "/services/report-workshop" },
  openGraph: {
    title,
    description,
    url: "/services/report-workshop",
    siteName: "Agent站",
    locale: "zh_HK",
    type: "website",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.svg"],
  },
};

export default function ReportWorkshopPage() {
  return <ReportWorkshop />;
}
